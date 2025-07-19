/**
 * Rainbow Kit Integration Example
 * Shows how to use the RainbowKitVanilla class in your project
 */

// Initialize Rainbow Kit
const rainbowKit = new RainbowKitVanilla({
    projectId: '8d25d0acbe9473a58a17dff9f274e604',
    chains: [
        { id: 1, name: 'Ethereum', network: 'ethereum', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 } },
        { id: 137, name: 'Polygon', network: 'polygon', nativeCurrency: { name: 'MATIC', symbol: 'MATIC', decimals: 18 } },
        { id: 56, name: 'BNB Smart Chain', network: 'bsc', nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 } },
        { id: 42161, name: 'Arbitrum One', network: 'arbitrum', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 } },
        { id: 10, name: 'Optimism', network: 'optimism', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 } }
    ]
});

// Event listeners
rainbowKit.on('connect', (account) => {
    console.log('Connected:', account);
    showAccountInfo(account);
});

rainbowKit.on('disconnect', () => {
    console.log('Disconnected');
    hideAccountInfo();
});

rainbowKit.on('accountChanged', (account) => {
    console.log('Account changed:', account);
    showAccountInfo(account);
});

rainbowKit.on('chainChanged', (chain) => {
    console.log('Chain changed:', chain);
    updateChainIndicator(chain);
});

rainbowKit.on('error', (error) => {
    console.error('Rainbow Kit error:', error);
    showError(error.message);
});

// UI Functions
function showAccountInfo(account) {
    const accountInfo = document.getElementById('account-info');
    if (accountInfo) {
        accountInfo.innerHTML = `
            <div class="rainbow-account-info">
                <div class="rainbow-account-address">${rainbowKit.formatAddress(account.address)}</div>
                <div class="rainbow-account-chain">${rainbowKit.getChain()?.name || 'Unknown Chain'}</div>
            </div>
            <div class="rainbow-account-menu-item" onclick="switchChain()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
                Switch Chain
            </div>
            <div class="rainbow-account-menu-item" onclick="copyAddress()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                Copy Address
            </div>
            <div class="rainbow-account-menu-item danger" onclick="disconnect()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                    <polyline points="16,17 21,12 16,7"/>
                    <line x1="21" y1="12" x2="9" y2="12"/>
                </svg>
                Disconnect
            </div>
        `;
        accountInfo.style.display = 'block';
    }
}

function hideAccountInfo() {
    const accountInfo = document.getElementById('account-info');
    if (accountInfo) {
        accountInfo.style.display = 'none';
    }
}

function updateChainIndicator(chain) {
    const chainIndicator = document.querySelector('.chain-indicator');
    if (chainIndicator && chain) {
        chainIndicator.textContent = chain.name;
        chainIndicator.style.display = 'block';
    }
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'rainbow-error';
    errorDiv.textContent = message;
    
    // Remove existing errors
    const existingErrors = document.querySelectorAll('.rainbow-error');
    existingErrors.forEach(error => error.remove());
    
    // Add new error
    document.body.appendChild(errorDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// Action Functions
async function connectWallet() {
    try {
        await rainbowKit.connect();
    } catch (error) {
        console.error('Connection failed:', error);
        showError('Failed to connect wallet');
    }
}

async function disconnect() {
    try {
        await rainbowKit.disconnect();
    } catch (error) {
        console.error('Disconnect failed:', error);
        showError('Failed to disconnect');
    }
}

async function switchChain() {
    const chains = rainbowKit.getSupportedChains();
    const currentChain = rainbowKit.getChain();
    
    // Create chain selection modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: white;
        border-radius: 12px;
        padding: 24px;
        max-width: 400px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
    `;
    
    content.innerHTML = `
        <h3 style="margin: 0 0 16px 0; color: #374151;">Select Network</h3>
        <div style="display: flex; flex-direction: column; gap: 8px;">
            ${chains.map(chain => `
                <button 
                    class="rainbow-chain-option ${chain.id === currentChain?.id ? 'active' : ''}"
                    onclick="selectChain(${chain.id}); this.closest('.chain-modal').remove();"
                    style="justify-content: space-between;"
                >
                    <span>${chain.name}</span>
                    ${chain.id === currentChain?.id ? '<span>✓</span>' : ''}
                </button>
            `).join('')}
        </div>
        <button 
            onclick="this.closest('.chain-modal').remove();"
            style="margin-top: 16px; padding: 8px 16px; background: #f3f4f6; border: none; border-radius: 6px; cursor: pointer;"
        >
            Cancel
        </button>
    `;
    
    modal.className = 'chain-modal';
    modal.appendChild(content);
    document.body.appendChild(modal);
    
    // Close on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

async function selectChain(chainId) {
    try {
        await rainbowKit.switchChain(chainId);
    } catch (error) {
        console.error('Chain switch failed:', error);
        showError('Failed to switch chain');
    }
}

function copyAddress() {
    const account = rainbowKit.getAccount();
    if (account && account.address) {
        navigator.clipboard.writeText(account.address).then(() => {
            showError('Address copied to clipboard!');
        }).catch(() => {
            showError('Failed to copy address');
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('Rainbow Kit: DOM loaded, initializing...');
    
    // Add Rainbow Kit styles
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'css/rainbow-kit.css';
    document.head.appendChild(link);
    
    // Create account info container if it doesn't exist
    if (!document.getElementById('account-info')) {
        const accountInfo = document.createElement('div');
        accountInfo.id = 'account-info';
        accountInfo.className = 'rainbow-account-menu';
        accountInfo.style.display = 'none';
        
        // Insert after header
        const header = document.querySelector('.header');
        if (header) {
            header.parentNode.insertBefore(accountInfo, header.nextSibling);
        }
    }
    
    // Update connect buttons to use Rainbow Kit
    const connectButtons = document.querySelectorAll('.connect-wallet-btn');
    console.log('Rainbow Kit: Found', connectButtons.length, 'connect buttons');
    connectButtons.forEach(btn => {
        btn.classList.add('rainbow-connect-btn');
        console.log('Rainbow Kit: Added rainbow-connect-btn class to button');
    });
    
    console.log('Rainbow Kit integration initialized successfully');
    console.log('Rainbow Kit instance:', window.rainbowKit);
});

// Export for global use
window.rainbowKit = rainbowKit;
window.connectWallet = connectWallet;
window.disconnect = disconnect;
window.switchChain = switchChain;
window.copyAddress = copyAddress; 