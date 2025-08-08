# Project Brief: ADA Message Signing dApp

## Project Overview

**Name**: ADA Message Signing dApp  
**Version**: 1.0.0  
**Type**: Decentralized Application (dApp)  
**Primary Purpose**: Secure message signing with Cardano wallets using WalletConnect v2 protocol

## Core Requirements

### Primary Functionality
- **Message Signing**: Allow users to sign arbitrary text messages with their Cardano wallets
- **Multi-Wallet Support**: Support for 6 major Cardano wallets (Nami, Eternl, Flint, Typhon, GeroWallet, NuFi)
- **WalletConnect v2 Integration**: Enable cold wallet connections via WalletConnect protocol
- **Signature Verification**: Built-in capabilities to verify message signatures
- **Export Functionality**: One-click copy for signatures and JSON export

### Technical Requirements
- **Frontend Framework**: React 18 with TypeScript
- **Build System**: Webpack 5 with development server
- **Cardano Integration**: CIP-30 standard compliance
- **Responsive Design**: Desktop and mobile compatibility
- **Security**: No private key handling, wallet-based signing only

### User Experience Goals
- **Simplicity**: Three-step process (Connect → Sign → Export)
- **Accessibility**: Clear visual feedback and error handling
- **Performance**: Fast wallet detection and connection
- **Reliability**: Robust error handling and fallback mechanisms

## Technology Stack

### Core Technologies
- **React 18.2.0**: Component-based UI framework
- **TypeScript 5.0**: Type-safe development
- **Webpack 5**: Module bundling and development server

### Cardano Libraries
- **@emurgo/cardano-serialization-lib-browser**: Core Cardano operations
- **lucid-cardano**: High-level Cardano library
- **@cardano-foundation/cardano-connect-with-wallet**: Wallet connection utilities

### WalletConnect Integration
- **@walletconnect/sign-client**: WalletConnect v2 client
- **@walletconnect/utils**: Utility functions
- **@walletconnect/qrcode-modal**: QR code display for mobile connections

## Project Scope

### In Scope
- Message signing with supported Cardano wallets
- WalletConnect v2 protocol implementation
- Responsive web interface
- Signature verification and export
- Demo version for testing

### Out of Scope
- Transaction signing or blockchain interactions
- Private key management or storage
- Multi-chain support beyond Cardano
- Advanced cryptographic operations beyond message signing

## Success Criteria

### Functional Success
- All 6 supported wallets can connect and sign messages
- WalletConnect sessions work with cold wallets
- Signatures are valid and verifiable
- Demo version works without installation

### Technical Success
- TypeScript compilation without errors
- Responsive design across devices
- Fast loading and wallet detection
- Secure implementation following best practices

## Project Structure

```
ada-sign-dapp/
├── src/
│   ├── components/          # React UI components
│   ├── hooks/              # Custom React hooks
│   ├── utils/              # Utility functions
│   ├── types/              # TypeScript definitions
│   └── App.tsx             # Main application
├── public/                 # Static assets
├── memory-bank/           # Project documentation
└── demo.html              # Standalone demo
```

## Key Constraints

### Technical Constraints
- Browser-based application only
- Dependency on wallet extensions
- CIP-30 standard compliance required
- WalletConnect project ID configuration needed

### Security Constraints
- No private key access or storage
- All signing operations delegated to wallets
- HTTPS required for production deployment
- Local storage limited to connection preferences

This project brief serves as the foundation for all development decisions and architectural choices in the ADA Message Signing dApp.
