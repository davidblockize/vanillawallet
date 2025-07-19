# Rainbow Kit Integration for Vanilla JavaScript

This project now includes a Rainbow Kit-like integration for vanilla JavaScript, providing a modern wallet connection experience similar to the popular React Rainbow Kit library.

## 🚀 Features

- **Multi-Wallet Support**: Connect to various wallets through WalletConnect
- **Chain Switching**: Switch between different blockchain networks
- **Account Management**: View account info, copy addresses, and disconnect
- **Modern UI**: Beautiful, responsive design with animations
- **Event System**: Listen to connection, disconnection, and chain change events
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Mobile Responsive**: Optimized for both desktop and mobile devices

## 📁 Files Added

1. **`js/rainbow-kit-vanilla.js`** - Core Rainbow Kit functionality
2. **`css/rainbow-kit.css`** - Styling for Rainbow Kit components
3. **`js/rainbow-kit-example.js`** - Example implementation
4. **`RAINBOW_KIT_INTEGRATION.md`** - This documentation

## 🔧 Installation

### 1. Include the Files

Add these files to your HTML:

```html
<!-- Add to your HTML head -->
<link rel="stylesheet" href="css/rainbow-kit.css">

<!-- Add before closing body tag -->
<script src="js/rainbow-kit-vanilla.js"></script>
<script src="js/rainbow-kit-example.js"></script>
```

### 2. Update Your HTML

Make sure your connect buttons have the `connect-wallet-btn` class:

```html
<button class="connect-wallet-btn rainbow-connect-btn">
    <svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19.6399 11.7607V14.2008C19.6399 15.3054 18.7445 16.2008 17.6399 16.2008H3.39982C2.29527 16.2008 1.39985 15.3054 1.39982 14.2008L1.39948 3.80085C1.39944 2.69625 2.29488 1.80078 3.39948 1.80078H17.6399C18.7445 1.80078 19.6399 2.69621 19.6399 3.80078V6.1717M20.5999 11.7607H17.4799C16.0219 11.7607 14.8399 10.5787 14.8399 9.12066C14.8399 7.66263 16.0219 6.48067 17.4799 6.48067H20.5999V11.7607Z" stroke="white" stroke-width="2" stroke-linejoin="round"></path>
    </svg>
    <span>Connect wallet</span>
</button>
```

## 🎯 Basic Usage

### Initialize Rainbow Kit

```javascript
const rainbowKit = new RainbowKitVanilla({
    projectId: 'your-walletconnect-project-id',
    chains: [
        { id: 1, name: 'Ethereum', network: 'ethereum', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 } },
        { id: 137, name: 'Polygon', network: 'polygon', nativeCurrency: { name: 'MATIC', symbol: 'MATIC', decimals: 18 } },
        // Add more chains as needed
    ]
});
```

### Event Listeners

```javascript
// Listen for connection events
rainbowKit.on('connect', (account) => {
    console.log('Connected:', account);
});

rainbowKit.on('disconnect', () => {
    console.log('Disconnected');
});

rainbowKit.on('accountChanged', (account) => {
    console.log('Account changed:', account);
});

rainbowKit.on('chainChanged', (chain) => {
    console.log('Chain changed:', chain);
});

rainbowKit.on('error', (error) => {
    console.error('Error:', error);
});
```

### Connect/Disconnect

```javascript
// Connect wallet
await rainbowKit.connect();

// Disconnect wallet
await rainbowKit.disconnect();

// Switch chain
await rainbowKit.switchChain(137); // Switch to Polygon
```

### Get State Information

```javascript
// Check connection status
const isConnected = rainbowKit.isConnected();
const isConnecting = rainbowKit.isConnecting();

// Get account info
const account = rainbowKit.getAccount();
const chain = rainbowKit.getChain();

// Get error
const error = rainbowKit.getError();
```

## 🎨 Customization

### Custom Configuration

```javascript
const rainbowKit = new RainbowKitVanilla({
    projectId: 'your-project-id',
    chains: [
        // Your custom chains
    ],
    walletConnectOptions: {
        // Additional WalletConnect options
    }
});
```

### Custom Styling

You can customize the appearance by modifying `css/rainbow-kit.css`:

```css
/* Custom connect button style */
.rainbow-connect-btn {
    background: linear-gradient(135deg, #your-color 0%, #your-color 100%);
    border-radius: 20px; /* Custom border radius */
}

/* Custom account menu style */
.rainbow-account-menu {
    background: #your-background-color;
    border-radius: 16px; /* Custom border radius */
}
```

### Custom UI Components

You can create custom UI components using the Rainbow Kit API:

```javascript
// Custom connect button
function createCustomConnectButton() {
    const button = document.createElement('button');
    button.textContent = 'Custom Connect';
    button.onclick = () => rainbowKit.connect();
    return button;
}

// Custom account display
function showCustomAccountInfo(account) {
    const container = document.createElement('div');
    container.innerHTML = `
        <div>Address: ${rainbowKit.formatAddress(account.address)}</div>
        <div>Chain: ${rainbowKit.getChain()?.name}</div>
    `;
    return container;
}
```

## 🔗 Integration with Existing Code

### Replace Existing Wallet Logic

If you want to replace the existing wallet logic, update your `index.html`:

```javascript
// Replace the existing connectWallet function
async function connectWallet() {
    try {
        await rainbowKit.connect();
    } catch (error) {
        console.error('Connection failed:', error);
    }
}

// Replace the existing disconnectWallet function
async function disconnectWallet() {
    try {
        await rainbowKit.disconnect();
    } catch (error) {
        console.error('Disconnect failed:', error);
    }
}
```

### Keep Existing Logic

If you want to keep the existing logic and add Rainbow Kit as an option:

```javascript
// Add Rainbow Kit as an alternative
const useRainbowKit = true; // Toggle this to switch between implementations

async function connectWallet() {
    if (useRainbowKit) {
        await rainbowKit.connect();
    } else {
        // Your existing wallet logic
        const wallet = initWallet();
        await wallet.connect();
    }
}
```

## 📱 Mobile Support

The Rainbow Kit integration is fully responsive and works on mobile devices:

- Touch-friendly buttons and menus
- Mobile-optimized modals
- Responsive design that adapts to screen size
- Support for mobile wallets through WalletConnect

## 🛠️ Advanced Features

### Custom Chain Support

Add custom chains to your configuration:

```javascript
const customChains = [
    { id: 1, name: 'Ethereum', network: 'ethereum', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 } },
    { id: 137, name: 'Polygon', network: 'polygon', nativeCurrency: { name: 'MATIC', symbol: 'MATIC', decimals: 18 } },
    { id: 56, name: 'BNB Smart Chain', network: 'bsc', nativeCurrency: { name: 'BNB', symbol: 'BNB', decimals: 18 } },
    { id: 42161, name: 'Arbitrum One', network: 'arbitrum', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 } },
    { id: 10, name: 'Optimism', network: 'optimism', nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 } },
    // Add your custom chains here
];
```

### Error Handling

Implement custom error handling:

```javascript
rainbowKit.on('error', (error) => {
    // Custom error handling
    if (error.message.includes('User rejected')) {
        showUserMessage('Connection was cancelled by user');
    } else if (error.message.includes('Network error')) {
        showUserMessage('Network error. Please try again.');
    } else {
        showUserMessage('An unexpected error occurred');
    }
});
```

### Analytics Integration

Add analytics to track wallet connections:

```javascript
rainbowKit.on('connect', (account) => {
    // Track connection
    analytics.track('wallet_connected', {
        address: account.address,
        connector: account.connector,
        chain: rainbowKit.getChain()?.name
    });
});

rainbowKit.on('chainChanged', (chain) => {
    // Track chain switches
    analytics.track('chain_switched', {
        chain: chain.name,
        chainId: chain.id
    });
});
```

## 🐛 Troubleshooting

### Common Issues

1. **WalletConnect Service Not Found**
   - Make sure `wallet-connect-service.js` is loaded before `rainbow-kit-vanilla.js`

2. **Connection Fails**
   - Check your WalletConnect project ID
   - Ensure the wallet is installed and unlocked
   - Check network connectivity

3. **UI Not Updating**
   - Make sure CSS file is loaded
   - Check for JavaScript errors in console
   - Verify button classes are correct

### Debug Mode

Enable debug logging:

```javascript
const rainbowKit = new RainbowKitVanilla({
    projectId: 'your-project-id',
    debug: true // Enable debug logging
});
```

## 📄 License

This Rainbow Kit integration is provided as-is for educational and development purposes. It's designed to work with the existing WalletConnect service in your project.

## 🤝 Contributing

To improve this integration:

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For issues or questions:

1. Check the troubleshooting section
2. Review the console for error messages
3. Ensure all files are properly loaded
4. Verify WalletConnect configuration

---

**Note**: This integration provides Rainbow Kit-like functionality for vanilla JavaScript projects. It's not the official Rainbow Kit library but offers similar features and API design. 