import React, { useState } from 'react';
import { useCardano } from '../hooks/useCardano';
import { SignedMessage } from '../types';

interface MessageSignerProps {
  onSignatureComplete?: (signature: SignedMessage) => void;
}

const MessageSigner: React.FC<MessageSignerProps> = ({ onSignatureComplete }) => {
  const [message, setMessage] = useState('');
  const [isSigning, setIsSigning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { signMessage, connectedWallet, address } = useCardano();

  const handleSignMessage = async () => {
    if (!message.trim()) {
      setError('Please enter a message to sign');
      return;
    }

    if (!connectedWallet || !address) {
      setError('Please connect your wallet first');
      return;
    }

    setIsSigning(true);
    setError(null);

    try {
      const signature = await signMessage(message.trim());
      if (signature) {
        onSignatureComplete?.(signature);
        setMessage(''); // Clear the message after successful signing
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign message';
      setError(errorMessage);
    } finally {
      setIsSigning(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleSignMessage();
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Sign Message</h2>
      
      {error && (
        <div style={styles.error}>
          {error}
        </div>
      )}

      <div style={styles.inputGroup}>
        <label style={styles.label}>Message to Sign:</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter your message here..."
          style={styles.textarea}
          rows={4}
          disabled={isSigning || !connectedWallet}
        />
        <div style={styles.hint}>
          Press Ctrl+Enter to sign quickly
        </div>
      </div>

      <button
        onClick={handleSignMessage}
        disabled={!message.trim() || isSigning || !connectedWallet}
        style={{
          ...styles.signButton,
          ...((!message.trim() || isSigning || !connectedWallet) ? styles.signButtonDisabled : {})
        }}
      >
        {isSigning ? (
          <div style={styles.buttonContent}>
            <div style={styles.spinner}></div>
            Signing...
          </div>
        ) : (
          'Sign Message'
        )}
      </button>

      {!connectedWallet && (
        <div style={styles.warning}>
          Please connect your wallet to sign messages
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '20px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    marginBottom: '20px',
  },
  title: {
    margin: '0 0 20px 0',
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center' as const,
  },
  error: {
    padding: '12px',
    backgroundColor: '#fee',
    border: '1px solid #fcc',
    borderRadius: '8px',
    color: '#c33',
    marginBottom: '20px',
  },
  warning: {
    padding: '12px',
    backgroundColor: '#fff3cd',
    border: '1px solid #ffeaa7',
    borderRadius: '8px',
    color: '#856404',
    marginTop: '16px',
    textAlign: 'center' as const,
  },
  inputGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '16px',
    fontWeight: '500',
    color: '#333',
  },
  textarea: {
    width: '100%',
    padding: '12px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '16px',
    fontFamily: 'inherit',
    resize: 'vertical' as const,
    minHeight: '100px',
    boxSizing: 'border-box' as const,
  },
  hint: {
    fontSize: '12px',
    color: '#666',
    marginTop: '4px',
  },
  signButton: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  signButtonDisabled: {
    backgroundColor: '#bdc3c7',
    cursor: 'not-allowed',
  },
  buttonContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  },
  spinner: {
    width: '16px',
    height: '16px',
    border: '2px solid #ffffff40',
    borderTop: '2px solid #ffffff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
};

export default MessageSigner;
