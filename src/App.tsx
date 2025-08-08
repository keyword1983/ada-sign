import React, { useState } from 'react';
import WalletConnect from './components/WalletConnect';
import MessageSigner from './components/MessageSigner';
import SignatureResult from './components/SignatureResult';
import { SignedMessage } from './types';

const App: React.FC = () => {
  const [currentSignature, setCurrentSignature] = useState<SignedMessage | null>(null);

  const handleSignatureComplete = (signature: SignedMessage) => {
    setCurrentSignature(signature);
  };

  const handleClearSignature = () => {
    setCurrentSignature(null);
  };

  return (
    <div style={styles.app}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>ADA Message Signing dApp</h1>
          <p style={styles.subtitle}>
            Sign messages with your Cardano wallet using WalletConnect v2
          </p>
        </header>

        <main style={styles.main}>
          <WalletConnect />
          <MessageSigner onSignatureComplete={handleSignatureComplete} />
          
          {currentSignature && (
            <SignatureResult 
              signature={currentSignature} 
              onClear={handleClearSignature}
            />
          )}
        </main>

        <footer style={styles.footer}>
          <p style={styles.footerText}>
            Built with React, TypeScript, and Cardano Web3 technologies
          </p>
          <div style={styles.features}>
            <span style={styles.feature}>🔐 Secure Message Signing</span>
            <span style={styles.feature}>🌐 WalletConnect v2 Support</span>
            <span style={styles.feature}>💎 Multi-Wallet Compatible</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
  },
  container: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center' as const,
    marginBottom: '40px',
    color: 'white',
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    margin: '0 0 16px 0',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
  },
  subtitle: {
    fontSize: '18px',
    margin: 0,
    opacity: 0.9,
  },
  main: {
    marginBottom: '40px',
  },
  footer: {
    textAlign: 'center' as const,
    color: 'white',
    opacity: 0.8,
  },
  footerText: {
    fontSize: '14px',
    margin: '0 0 16px 0',
  },
  features: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    flexWrap: 'wrap' as const,
  },
  feature: {
    fontSize: '14px',
    padding: '8px 16px',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '20px',
    backdropFilter: 'blur(10px)',
  },
};

export default App;
