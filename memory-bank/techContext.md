# Tech Context: ADA Message Signing dApp

## Technology Stack Overview

### Core Frontend Technologies
- **React 18.2.0**: Modern React with concurrent features and improved TypeScript support
- **TypeScript 5.0**: Latest TypeScript for enhanced type safety and developer experience
- **Webpack 5**: Module federation support, improved tree shaking, and better caching

### Build and Development Tools
- **webpack-dev-server 4.15.0**: Hot module replacement and live reloading
- **ts-loader 9.4.0**: TypeScript compilation within Webpack
- **html-webpack-plugin 5.5.0**: Dynamic HTML generation with asset injection
- **css-loader & style-loader**: CSS processing and injection

## Cardano Integration Stack

### Core Cardano Libraries
```json
{
  "@emurgo/cardano-serialization-lib-browser": "^12.0.0",
  "lucid-cardano": "^0.10.7",
  "@cardano-foundation/cardano-connect-with-wallet": "^0.2.5"
}
```

#### @emurgo/cardano-serialization-lib-browser
- **Purpose**: Low-level Cardano operations and cryptography
- **Usage**: Transaction building, address generation, signature verification
- **Key Features**: WASM-based, browser-optimized, full Cardano protocol support

#### lucid-cardano
- **Purpose**: High-level Cardano development framework
- **Usage**: Simplified wallet interactions, transaction construction
- **Key Features**: TypeScript-first, modern API design, extensive documentation

#### @cardano-foundation/cardano-connect-with-wallet
- **Purpose**: Standardized wallet connection utilities
- **Usage**: CIP-30 wallet detection and connection management
- **Key Features**: Multi-wallet support, consistent API across wallets

## WalletConnect Integration

### WalletConnect v2 Stack
```json
{
  "@walletconnect/sign-client": "^2.10.0",
  "@walletconnect/utils": "^2.10.0",
  "@walletconnect/qrcode-modal": "^1.8.0",
  "qrcode": "^1.5.3"
}
```

#### @walletconnect/sign-client
- **Purpose**: Core WalletConnect v2 client functionality
- **Usage**: Session management, signing requests, event handling
- **Configuration**: Project ID required from WalletConnect Cloud

#### @walletconnect/utils
- **Purpose**: Utility functions for WalletConnect operations
- **Usage**: Message formatting, session validation, error handling

#### QR Code Generation
- **Libraries**: `@walletconnect/qrcode-modal` + `qrcode`
- **Purpose**: Mobile wallet connection via QR scanning
- **Features**: Responsive modal, custom styling, deep link support

## Development Setup

### Prerequisites
- **Node.js**: Version 16+ (recommended 18+)
- **npm**: Version 8+ (comes with Node.js)
- **Modern Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

### Installation Process
```bash
# Clone repository
git clone <repository-url>
cd ada-sign-dapp

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts
```json
{
  "start": "webpack serve --mode development",
  "build": "webpack --mode production", 
  "dev": "webpack serve --mode development --open"
}
```

## Configuration Files

### TypeScript Configuration (tsconfig.json)
```json
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx"
  },
  "include": ["src"]
}
```

### Webpack Configuration (webpack.config.js)
- **Entry Point**: `src/index.tsx`
- **Output**: `dist/` directory
- **Dev Server**: Port 3000, hot reload enabled
- **Loaders**: TypeScript, CSS, file assets
- **Plugins**: HTML generation, environment variables

## Technical Constraints

### Browser Compatibility
- **Modern Browsers Only**: ES6+ features required
- **WebAssembly Support**: Required for Cardano serialization library
- **Local Storage**: Used for wallet connection preferences
- **HTTPS Requirement**: Production deployment must use HTTPS

### Cardano Network Support
```typescript
export const CARDANO_NETWORKS = {
  mainnet: {
    networkId: 1,
    protocolMagic: 764824073
  },
  testnet: {
    networkId: 0, 
    protocolMagic: 1097911063
  }
};
```

### Wallet Requirements
- **CIP-30 Compliance**: All supported wallets must implement CIP-30 standard
- **Browser Extension**: Desktop wallets require browser extension installation
- **Mobile Support**: WalletConnect enables mobile wallet integration

## Dependencies Analysis

### Production Dependencies
```json
{
  "react": "^18.2.0",                    // Core UI framework
  "react-dom": "^18.2.0",               // DOM rendering
  "@walletconnect/sign-client": "^2.10.0", // WalletConnect core
  "@walletconnect/utils": "^2.10.0",     // WalletConnect utilities
  "@walletconnect/qrcode-modal": "^1.8.0", // QR code display
  "qrcode": "^1.5.3",                   // QR code generation
  "@emurgo/cardano-serialization-lib-browser": "^12.0.0", // Cardano core
  "lucid-cardano": "^0.10.7",           // Cardano high-level API
  "@cardano-foundation/cardano-connect-with-wallet": "^0.2.5" // Wallet connection
}
```

### Development Dependencies
```json
{
  "@types/react": "^18.2.0",            // React TypeScript definitions
  "@types/react-dom": "^18.2.0",        // React DOM TypeScript definitions
  "typescript": "^5.0.0",               // TypeScript compiler
  "webpack": "^5.88.0",                 // Module bundler
  "webpack-cli": "^5.1.0",              // Webpack command line
  "webpack-dev-server": "^4.15.0",      // Development server
  "html-webpack-plugin": "^5.5.0",      // HTML generation
  "ts-loader": "^9.4.0",                // TypeScript loader
  "css-loader": "^6.8.0",               // CSS processing
  "style-loader": "^3.3.0"              // CSS injection
}
```

## Tool Usage Patterns

### Development Workflow
1. **Code Changes**: Edit TypeScript/React files
2. **Hot Reload**: Webpack dev server automatically reloads
3. **Type Checking**: TypeScript compiler validates types
4. **Build Process**: Webpack bundles for production

### Debugging Tools
- **Browser DevTools**: React Developer Tools extension recommended
- **TypeScript Errors**: Displayed in terminal and IDE
- **Console Logging**: Wallet API interactions and errors
- **Network Tab**: Monitor WalletConnect WebSocket connections

### Testing Strategy
- **Manual Testing**: Use demo.html for quick validation
- **Wallet Testing**: Test with multiple wallet extensions
- **Mobile Testing**: Use WalletConnect with mobile wallets
- **Cross-Browser**: Verify compatibility across browsers

## Performance Considerations

### Bundle Size Optimization
- **Tree Shaking**: Webpack 5 removes unused code
- **Code Splitting**: Potential for lazy loading components
- **WASM Loading**: Cardano serialization library loads asynchronously

### Runtime Performance
- **React 18 Features**: Concurrent rendering for better UX
- **Minimal Re-renders**: Optimized state management
- **Efficient Updates**: Local component state prevents unnecessary renders

## Security Implementation

### Cryptographic Operations
- **No Private Keys**: All signing delegated to wallets
- **Message Validation**: Input sanitization and validation
- **Signature Verification**: Built-in verification capabilities

### Network Security
- **HTTPS Only**: Production requires secure connections
- **WalletConnect Security**: End-to-end encrypted sessions
- **Local Storage**: Minimal data storage, no sensitive information

This technical foundation provides a robust, secure, and maintainable platform for Cardano message signing functionality.
