import React, { useState } from 'react';
import { SignedMessage } from '../types';
import { copyToClipboard } from '../utils/cardano';

interface SignatureResultProps {
  signature: SignedMessage;
  onClear?: () => void;
}

const SignatureResult: React.FC<SignatureResultProps> = ({ signature, onClear }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (text: string, fieldName: string) => {
    const success = await copyToClipboard(text);
    if (success) {
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Signature Result</h2>
        {onClear && (
          <button onClick={onClear} style={styles.clearButton}>
            Clear
          </button>
        )}
      </div>

      <div style={styles.field}>
        <div style={styles.fieldHeader}>
          <label style={styles.label}>Original Message:</label>
          <button
            onClick={() => handleCopy(signature.message, 'message')}
            style={styles.copyButton}
          >
            {copiedField === 'message' ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <div style={styles.messageBox}>
          {signature.message}
        </div>
      </div>

      <div style={styles.field}>
        <div style={styles.fieldHeader}>
          <label style={styles.label}>Signature:</label>
          <button
            onClick={() => handleCopy(signature.signature, 'signature')}
            style={styles.copyButton}
          >
            {copiedField === 'signature' ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <div style={styles.codeBox}>
          {signature.signature}
        </div>
      </div>

      <div style={styles.field}>
        <div style={styles.fieldHeader}>
          <label style={styles.label}>Public Key:</label>
          <button
            onClick={() => handleCopy(signature.key, 'key')}
            style={styles.copyButton}
          >
            {copiedField === 'key' ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <div style={styles.codeBox}>
          {signature.key}
        </div>
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Signed At:</label>
        <div style={styles.timestamp}>
          {formatTimestamp(signature.timestamp)}
        </div>
      </div>

      <div style={styles.jsonSection}>
        <div style={styles.fieldHeader}>
          <label style={styles.label}>JSON Format:</label>
          <button
            onClick={() => handleCopy(JSON.stringify(signature, null, 2), 'json')}
            style={styles.copyButton}
          >
            {copiedField === 'json' ? 'Copied!' : 'Copy JSON'}
          </button>
        </div>
        <pre style={styles.jsonBox}>
          {JSON.stringify(signature, null, 2)}
        </pre>
      </div>

      <div style={styles.info}>
        <p style={styles.infoText}>
          ✅ Message successfully signed with your Cardano wallet
        </p>
        <p style={styles.infoText}>
          🔐 This signature can be used to verify your identity and message authenticity
        </p>
      </div>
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
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  title: {
    margin: 0,
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
  },
  clearButton: {
    padding: '8px 16px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
  },
  field: {
    marginBottom: '20px',
  },
  fieldHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  label: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
  },
  copyButton: {
    padding: '4px 12px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    transition: 'background-color 0.2s',
  },
  messageBox: {
    padding: '12px',
    backgroundColor: '#f8f9fa',
    border: '1px solid #e9ecef',
    borderRadius: '6px',
    fontSize: '14px',
    lineHeight: '1.5',
    whiteSpace: 'pre-wrap' as const,
  },
  codeBox: {
    padding: '12px',
    backgroundColor: '#f1f2f6',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '12px',
    fontFamily: 'monospace',
    wordBreak: 'break-all' as const,
    lineHeight: '1.4',
  },
  timestamp: {
    padding: '8px 12px',
    backgroundColor: '#e8f5e8',
    border: '1px solid #c3e6c3',
    borderRadius: '6px',
    fontSize: '14px',
    color: '#2d5a2d',
  },
  jsonSection: {
    marginBottom: '20px',
  },
  jsonBox: {
    padding: '12px',
    backgroundColor: '#2c3e50',
    color: '#ecf0f1',
    border: 'none',
    borderRadius: '6px',
    fontSize: '12px',
    fontFamily: 'monospace',
    overflow: 'auto',
    maxHeight: '200px',
  },
  info: {
    padding: '16px',
    backgroundColor: '#d4edda',
    border: '1px solid #c3e6cb',
    borderRadius: '8px',
  },
  infoText: {
    margin: '4px 0',
    fontSize: '14px',
    color: '#155724',
  },
};

export default SignatureResult;
