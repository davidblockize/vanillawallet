class TokenPriceService {
    constructor() {
        this.sources = [
            {
                name: 'CoinGecko',
                url: (symbol) => `https://api.coingecko.com/api/v3/simple/price?ids=${this.getCoinGeckoId(symbol)}&vs_currencies=usd`,
                parseResponse: (data, symbol) => {
                    const id = this.getCoinGeckoId(symbol);
                    return data[id]?.usd;
                },
                headers: {}
            },
            {
                name: 'Binance',
                url: (symbol) => `https://api.binance.com/api/v3/ticker/price?symbol=${symbol}USDT`,
                parseResponse: (data) => parseFloat(data.price),
                headers: {}
            },
            {
                name: 'Bybit',
                url: (symbol) => `https://api.bybit.com/v5/market/tickers?category=spot&symbol=${symbol}USDT`,
                parseResponse: (data) => parseFloat(data.result?.list?.[0]?.lastPrice),
                headers: {}
            },
            {
                name: 'KuCoin',
                url: (symbol) => `https://api.kucoin.com/api/v1/market/orderbook/level1?symbol=${symbol}-USDT`,
                parseResponse: (data) => parseFloat(data.data?.price),
                headers: {}
            },
            {
                name: 'CryptoCompare',
                url: (symbol) => `https://min-api.cryptocompare.com/data/price?fsym=${symbol}&tsyms=USD`,
                parseResponse: (data) => parseFloat(data.USD),
                headers: {}
            }
        ];
    }

    getCoinGeckoId(symbol) {
        const idMap = {
            'BTC': 'bitcoin',
            'ETH': 'ethereum',
            'BNB': 'binancecoin',
            'ADA': 'cardano',
            'SOL': 'solana',
            'MATIC': 'polygon',
            'POL': 'polygon',
            'AVAX': 'avalanche-2',
            'DOT': 'polkadot',
            'UNI': 'uniswap'
        };
        return idMap[symbol.toUpperCase()] || symbol.toLowerCase();
    }

    async fetchFromSource(source, symbol) {
        try {
            const options = {
                method: 'GET',
                headers: source.headers
            };

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 5000);

            const response = await fetch(source.url(symbol), {
                ...options,
                signal: controller.signal
            });
            
            clearTimeout(timeoutId);
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();
            const price = source.parseResponse(data, symbol);

            if (price && price > 0) {
                return {
                    success: true,
                    price: price,
                    source: source.name
                };
            } else {
                throw new Error('Invalid or zero price data');
            }
        } catch (error) {
            console.warn(`${source.name} failed for ${symbol}:`, error.message);
            return {
                success: false,
                error: error.message,
                source: source.name
            };
        }
    }

    async getTokenPrice(symbol, retryCount = 2) {
        const results = [];
        
        for (const source of this.sources) {
            console.log(`Trying ${source.name} for ${symbol}...`);
            const result = await this.fetchFromSource(source, symbol);
            results.push(result);
            
            if (result.success) {
                console.log(`✅ Got ${symbol} price from ${result.source}: $${result.price}`);
                return {
                    price: result.price,
                    source: result.source,
                    timestamp: new Date().toISOString(),
                    allResults: results
                };
            } else {
                console.warn(`❌ ${result.source} failed: ${result.error}`);
                continue;
            }
        }

        if (retryCount > 0) {
            console.log(`🔄 All sources failed for ${symbol}, retrying... attempts left: ${retryCount}`);
            await new Promise(resolve => setTimeout(resolve, 2000));
            return this.getTokenPrice(symbol, retryCount - 1);
        }

        const errorMessage = `Failed to get ${symbol} price from all sources: ${results.map(r => `${r.source}: ${r.error}`).join(', ')}`;
        console.error(errorMessage);
        throw new Error(errorMessage);
    }

    async getMultipleTokenPrices(symbols) {
        const promises = symbols.map(async symbol => {
            try {
                const result = await this.getTokenPrice(symbol);
                return { symbol, ...result };
            } catch (error) {
                return { symbol, error: error.message };
            }
        });

        const results = await Promise.all(promises);
        return results.reduce((acc, result) => {
            if (result.price) {
                acc[result.symbol] = result;
            } else {
                acc[result.symbol] = { error: result.error };
            }
            return acc;
        }, {});
    }
}

async function getPrice(symbol) {
    try {
        const result = await priceService.getTokenPrice(symbol);
        console.log(`${symbol} price: $${result.price} (from ${result.source})`);
        return result.price;
    } catch (error) {
        console.error(`Error getting ${symbol} price:`, error.message);
        return null;
    }
}

async function getMultiplePrices(symbols) {
    try {
        const results = await priceService.getMultipleTokenPrices(symbols);
        console.log('Multiple prices:', results);
        return results;
    } catch (error) {
        console.error('Error getting multiple prices:', error);
        return {};
    }
}
