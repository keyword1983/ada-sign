# System Patterns: ADA Message Signing dApp

## System Architecture

### High-Level Architecture
```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   React App     │    │  Cardano Wallets │    │ WalletConnect   │
│                 │    │                  │    │   Protocol      │
│ ┌─────────────┐ │    │ ┌──────────────┐ │    │ ┌─────────────┐ │
│ │WalletConnect│ │◄──►│ │   CIP-30     │ │    │ │   Mobile    │ │
│ │ Component   │ │    │ │  Interface   │ │    │ │   Wallets   │ │
│ └─────────────┘ │    │ └──────────────┘ │    │ └─────────────┘ │
│ ┌─────────────┐ │    │ ┌──────────────┐ │    └─────────────────┘
│ │MessageSigner│ │    │ │   Browser    │ │
│ │ Component   │ │    │ │  Extensions  │ │
│ └─────────────┘ │    │ └──────────────┘ │
│ ┌─────────────┐ │    └──────────────────┘
│ │SignatureRes.│ │
│ │ Component   │ │
│ └─────────────┘ │
└─────────────────┘
```

### Component Hierarchy
```
App
├── WalletConnect
│   ├── Wallet Detection Logic
│   ├── Connection Management
│   └── WalletConnect Session Handling
├── MessageSigner
│   ├── Message Input Interface
│   ├── Signing Logic
│   └── Error Handling
└── SignatureResult
    ├── Signature Display
    ├── Copy/Export Functions
    └── Verification Tools
```

## Key Technical Decisions

### Framework Choices
- **React 18**: Chosen for component-based architecture and excellent TypeScript support
- **TypeScript**: Ensures type safety for Cardano cryptographic operations
- **Webpack 5**: Modern bundling with development server and hot reload
- **No State Management Library**: Simple prop drilling sufficient for current scope

### Cardano Integration Strategy
- **CIP-30 Standard**: Primary interface for wallet communication
- **Multiple Library Approach**: 
  - `@emurgo/cardano-serialization-lib-browser` for low-level operations
  - `lucid-cardano` for high-level abstractions
  - `@cardano-foundation/cardano-connect-with-wallet` for standardized connections

### WalletConnect Implementation
- **Version 2 Protocol**: Latest WalletConnect standard for better security
- **Sign Client**: Handles session management and message signing requests
- **QR Code Integration**: Seamless mobile wallet connection

## Design Patterns in Use

### Component Patterns

#### 1. Container/Presentational Pattern
```typescript
// Container Component (App.tsx)
const App: React.FC = () => {
  const [currentSignature, setCurrentSignature] = useState<SignedMessage | null>(null);
  
  return (
    <div>
      <WalletConnect />
      <MessageSigner onSignatureComplete={handleSignatureComplete} />
      {currentSignature && <SignatureResult signature={currentSignature} />}
    </div>
  );
};

// Presentational Components handle specific UI concerns
```

#### 2. Custom Hook Pattern
```typescript
// useCardano.ts - Encapsulates wallet logic
const useCardano = () => {
  const [connectedWallet, setConnectedWallet] = useState<WalletInfo | null>(null);
  const [availableWallets, setAvailableWallets] = useState<WalletInfo[]>([]);
  
  return {
    connectedWallet,
    availableWallets,
    connectWallet,
    disconnectWallet,
    signMessage
  };
};
```

#### 3. Props Interface Pattern
```typescript
// Strict typing for component interfaces
interface SignatureResultProps {
  signature: SignedMessage;
  onClear: () => void;
}

interface MessageSignerProps {
  onSignatureComplete: (signature: SignedMessage) => void;
}
```

### State Management Patterns

#### 1. Lifting State Up
- Signature state managed in App component
- Passed down to child components as needed
- Callbacks used for child-to-parent communication

#### 2. Local Component State
- Each component manages its own UI state
- Form inputs, loading states, error messages
- Keeps global state minimal

### Error Handling Patterns

#### 1. Try-Catch with User Feedback
```typescript
const signMessage = async (message: string) => {
  try {
    setLoading(true);
    const signature = await wallet.signData(message);
    onSignatureComplete(signature);
  } catch (error) {
    setError(`Signing failed: ${error.message}`);
  } finally {
    setLoading(false);
  }
};
```

#### 2. Graceful Degradation
- Wallet detection failures don't break the app
- WalletConnect fallback when direct connection fails
- Clear error messages with suggested solutions

## Component Relationships

### Data Flow
```
User Action → Component Event → State Update → Re-render → UI Update
     ↓              ↓              ↓            ↓          ↓
Click Wallet → connectWallet() → setWallet() → render → Show Connected
Type Message → onChange() → setMessage() → render → Update Input
Click Sign → signMessage() → setSignature() → render → Show Result
```

### Communication Patterns
- **Parent-to-Child**: Props for data and configuration
- **Child-to-Parent**: Callback functions for events
- **Sibling Communication**: Through shared parent state
- **External APIs**: Direct calls from components to wallet APIs

## Critical Implementation Paths

### Wallet Connection Flow
1. **Detection Phase**
   ```typescript
   // Check for available wallets in window.cardano
   const detectWallets = () => {
     const wallets = Object.keys(window.cardano || {})
       .filter(key => SUPPORTED_WALLETS.includes(key))
       .map(key => ({
         key,
         name: key,
         api: window.cardano[key]
       }));
     return wallets;
   };
   ```

2. **Connection Phase**
   ```typescript
   // Enable wallet and store connection
   const connectWallet = async (walletKey: string) => {
     const wallet = window.cardano[walletKey];
     const api = await wallet.enable();
     setConnectedWallet({ key: walletKey, api });
   };
   ```

### Message Signing Flow
1. **Message Preparation**
   ```typescript
   // Convert message to hex for signing
   const messageHex = Buffer.from(message, 'utf8').toString('hex');
   ```

2. **Signature Request**
   ```typescript
   // Request signature from connected wallet
   const signature = await walletApi.signData(
     address,
     messageHex
   );
   ```

3. **Result Processing**
   ```typescript
   // Format signature for display and export
   const signedMessage: SignedMessage = {
     signature: signature.signature,
     key: signature.key,
     message: originalMessage,
     timestamp: Date.now()
   };
   ```

### WalletConnect Integration
1. **Session Initialization**
   ```typescript
   // Create WalletConnect client
   const client = await SignClient.init({
     projectId: WALLETCONNECT_PROJECT_ID,
     metadata: WALLETCONNECT_METADATA
   });
   ```

2. **Connection Request**
   ```typescript
   // Request connection with Cardano namespace
   const { uri, approval } = await client.connect({
     requiredNamespaces: {
       cardano: {
         methods: ['cardano_signData'],
         chains: ['cardano:mainnet'],
         events: []
       }
     }
   });
   ```

## Security Patterns

### Input Validation
- Message content sanitization
- Wallet API response validation
- Signature format verification

### Error Boundaries
- Component-level error catching
- Graceful failure modes
- User-friendly error messages

### State Protection
- No private key storage
- Minimal local storage usage
- Session-based wallet connections

This system architecture ensures maintainable, secure, and extensible code while following React and Cardano development best practices.
