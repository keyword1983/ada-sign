import React, { useState, useEffect, useRef } from 'react';
import { useCardano } from '../hooks/useCardano';
import { formatAddress } from '../utils/cardano';
import { WALLET_ICONS } from '../utils/constants';
import { initWalletConnect, createSession } from '../utils/walletconnect';

const WalletConnect: React.FC = () => {
  const [showQRCode, setShowQRCode] = useState(false);
  const [qrCodeUri, setQrCodeUri] = useState('');
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');
  const [isInitializingWC, setIsInitializingWC] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { 
    wallets, 
    connectedWallet, 
    address, 
    isConnecting, 
    error, 
    connect, 
    disconnect 
  } = useCardano();

  const handleWalletConnect = async () => {
    setIsInitializingWC(true);
    try {
      await initWalletConnect();
      const { uri } = await createSession();
      
      if (uri) {
        setQrCodeUri(uri);
        // 使用第三方 QR code 服務生成 QR code
        const qrDataUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(uri)}`;
        setQrCodeDataUrl(qrDataUrl);
        setShowQRCode(true);
      }
    } catch (error) {
      console.error('Failed to initialize WalletConnect:', error);
    } finally {
      setIsInitializingWC(false);
    }
  };

  const closeQRCode = () => {
    setShowQRCode(false);
    setQrCodeUri('');
  };

  if (connectedWallet && address) {
    return (
      <div style={styles.connectedContainer}>
        <div style={styles.walletInfo}>
          <img 
            src={WALLET_ICONS[connectedWallet as keyof typeof WALLET_ICONS] || ''} 
            alt={connectedWallet}
            style={styles.walletIcon}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
          <div>
            <div style={styles.walletName}>{connectedWallet}</div>
            <div style={styles.address}>{formatAddress(address)}</div>
          </div>
        </div>
        <button 
          onClick={disconnect}
          style={styles.disconnectButton}
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Connect Your Cardano Wallet</h2>
      
      {error && (
        <div style={styles.error}>
          {error}
        </div>
      )}

      {wallets.length === 0 ? (
        <div style={styles.noWallets}>
          <p>No Cardano wallets detected.</p>
          <p>Please install a supported wallet extension:</p>
          <ul style={styles.walletList}>
            <li>Nami</li>
            <li>Eternl</li>
            <li>Flint</li>
            <li>Typhon</li>
            <li>GeroWallet</li>
            <li>NuFi</li>
          </ul>
        </div>
      ) : (
        <div style={styles.walletGrid}>
          {wallets.map((wallet) => (
            <button
              key={wallet.key}
              onClick={() => connect(wallet.key)}
              disabled={isConnecting}
              style={{
                ...styles.walletButton,
                ...(isConnecting ? styles.walletButtonDisabled : {})
              }}
            >
              <img 
                src={wallet.icon || WALLET_ICONS[wallet.key as keyof typeof WALLET_ICONS] || ''} 
                alt={wallet.name}
                style={styles.walletButtonIcon}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              <span>{wallet.name}</span>
              {isConnecting && <div style={styles.spinner}></div>}
            </button>
          ))}
        </div>
      )}

      {/* WalletConnect Section */}
      <div style={styles.walletConnectSection}>
        <div style={styles.divider}>
          <span style={styles.dividerText}>或使用 WalletConnect</span>
        </div>
        
        <button
          onClick={handleWalletConnect}
          disabled={isInitializingWC}
          style={{
            ...styles.walletConnectButton,
            ...(isInitializingWC ? styles.walletButtonDisabled : {})
          }}
        >
          <div style={styles.qrIcon}>📱</div>
          <span>連接冷錢包 (QR Code)</span>
          {isInitializingWC && <div style={styles.spinner}></div>}
        </button>
      </div>

      {/* QR Code Modal */}
      {showQRCode && (
        <div style={styles.modal}>
          <div style={styles.modalContent}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>掃描 QR Code 連接錢包</h3>
              <button onClick={closeQRCode} style={styles.closeButton}>×</button>
            </div>
            
            <div style={styles.qrCodeContainer}>
              {qrCodeDataUrl ? (
                <img 
                  src={qrCodeDataUrl} 
                  alt="WalletConnect QR Code" 
                  style={styles.qrCodeImage}
                />
              ) : (
                <div style={styles.qrCodePlaceholder}>
                  <div style={styles.qrPattern}>
                    {/* 簡單的 QR code 模擬 */}
                    <div style={styles.qrSquare}></div>
                    <div style={styles.qrSquare}></div>
                    <div style={styles.qrSquare}></div>
                    <div style={styles.qrSquare}></div>
                    <div style={styles.qrSquare}></div>
                    <div style={styles.qrSquare}></div>
                    <div style={styles.qrSquare}></div>
                    <div style={styles.qrSquare}></div>
                    <div style={styles.qrSquare}></div>
                  </div>
                  <p style={styles.qrText}>生成 QR Code 中...</p>
                </div>
              )}
            </div>
            
            <div style={styles.instructions}>
              <p><strong>使用步驟：</strong></p>
              <ol style={styles.stepsList}>
                <li>打開您的 Cardano 冷錢包應用</li>
                <li>選擇 "WalletConnect" 或 "掃描 QR Code"</li>
                <li>掃描上方的 QR Code</li>
                <li>在錢包中確認連接</li>
              </ol>
            </div>
            
            <div style={styles.uriSection}>
              <label style={styles.uriLabel}>連接 URI：</label>
              <div style={styles.uriContainer}>
                <input 
                  type="text" 
                  value={qrCodeUri} 
                  readOnly 
                  style={styles.uriInput}
                />
                <button 
                  onClick={() => navigator.clipboard?.writeText(qrCodeUri)}
                  style={styles.copyUriButton}
                >
                  複製
                </button>
              </div>
            </div>
          </div>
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
  connectedContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  noWallets: {
    textAlign: 'center' as const,
    color: '#666',
  },
  walletList: {
    textAlign: 'left' as const,
    display: 'inline-block',
  },
  walletGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
  },
  walletButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px',
    border: '2px solid #e0e0e0',
    borderRadius: '12px',
    backgroundColor: 'white',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontSize: '16px',
    fontWeight: '500',
  },
  walletButtonDisabled: {
    opacity: 0.6,
    cursor: 'not-allowed',
  },
  walletButtonIcon: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
  },
  walletInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  walletIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
  },
  walletName: {
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#333',
    textTransform: 'capitalize' as const,
  },
  address: {
    fontSize: '14px',
    color: '#666',
    fontFamily: 'monospace',
  },
  disconnectButton: {
    padding: '8px 16px',
    backgroundColor: '#ff4757',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
  },
  spinner: {
    width: '16px',
    height: '16px',
    border: '2px solid #f3f3f3',
    borderTop: '2px solid #3498db',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  walletConnectSection: {
    marginTop: '20px',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    margin: '20px 0',
    position: 'relative' as const,
  },
  dividerText: {
    padding: '0 15px',
    backgroundColor: 'white',
    color: '#666',
    fontSize: '14px',
    position: 'relative' as const,
    zIndex: 1,
  },
  walletConnectButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    width: '100%',
    padding: '16px',
    border: '2px solid #3498db',
    borderRadius: '12px',
    backgroundColor: '#3498db',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.2s',
    fontSize: '16px',
    fontWeight: '500',
  },
  qrIcon: {
    fontSize: '24px',
  },
  modal: {
    position: 'fixed' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    maxWidth: '500px',
    width: '90%',
    maxHeight: '80vh',
    overflow: 'auto',
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  modalTitle: {
    margin: 0,
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#666',
    padding: '0',
    width: '30px',
    height: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrCodeContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
  },
  qrCodePlaceholder: {
    width: '200px',
    height: '200px',
    border: '2px solid #ddd',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f9f9f9',
  },
  qrPattern: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '4px',
    marginBottom: '10px',
  },
  qrSquare: {
    width: '12px',
    height: '12px',
    backgroundColor: '#333',
  },
  qrText: {
    margin: 0,
    fontSize: '14px',
    color: '#666',
  },
  instructions: {
    marginBottom: '20px',
    padding: '16px',
    backgroundColor: '#f8f9fa',
    borderRadius: '8px',
  },
  stepsList: {
    margin: '8px 0 0 0',
    paddingLeft: '20px',
  },
  uriSection: {
    marginTop: '20px',
  },
  uriLabel: {
    display: 'block',
    marginBottom: '8px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
  },
  uriContainer: {
    display: 'flex',
    gap: '8px',
  },
  uriInput: {
    flex: 1,
    padding: '8px 12px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '12px',
    fontFamily: 'monospace',
    backgroundColor: '#f9f9f9',
  },
  copyUriButton: {
    padding: '8px 16px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: '500',
  },
  qrCodeImage: {
    width: '200px',
    height: '200px',
    borderRadius: '8px',
  },
};

export default WalletConnect;
