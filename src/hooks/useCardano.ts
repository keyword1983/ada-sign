import { useState, useEffect, useCallback } from 'react';
import { detectWallets, connectWallet, getWalletAddress, signMessage } from '../utils/cardano';
import { WalletInfo, SignedMessage } from '../types';

export const useCardano = () => {
  const [wallets, setWallets] = useState<WalletInfo[]>([]);
  const [connectedWallet, setConnectedWallet] = useState<string | null>(null);
  const [walletApi, setWalletApi] = useState<any>(null);
  const [address, setAddress] = useState<string>('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 檢測可用錢包
  const checkWallets = useCallback(() => {
    const detectedWallets = detectWallets();
    setWallets(detectedWallets);
  }, []);

  // 連接錢包
  const connect = useCallback(async (walletKey: string) => {
    setIsConnecting(true);
    setError(null);

    try {
      const api = await connectWallet(walletKey);
      const walletAddress = await getWalletAddress(api);
      
      setWalletApi(api);
      setConnectedWallet(walletKey);
      setAddress(walletAddress);
      
      // 儲存連接狀態到 localStorage
      localStorage.setItem('connectedWallet', walletKey);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to connect wallet';
      setError(errorMessage);
      console.error('Wallet connection error:', err);
    } finally {
      setIsConnecting(false);
    }
  }, []);

  // 斷開錢包連接
  const disconnect = useCallback(() => {
    setWalletApi(null);
    setConnectedWallet(null);
    setAddress('');
    setError(null);
    localStorage.removeItem('connectedWallet');
  }, []);

  // 簽名訊息
  const signMessageWithWallet = useCallback(async (message: string): Promise<SignedMessage | null> => {
    if (!walletApi || !address) {
      setError('Wallet not connected');
      return null;
    }

    try {
      setError(null);
      const result = await signMessage(walletApi, message, address);
      
      return {
        signature: result.signature,
        key: result.key,
        message: result.originalMessage,
        timestamp: Date.now()
      };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to sign message';
      setError(errorMessage);
      console.error('Message signing error:', err);
      return null;
    }
  }, [walletApi, address]);

  // 初始化時檢查錢包和恢復連接
  useEffect(() => {
    checkWallets();
    
    // 嘗試恢復之前的連接
    const savedWallet = localStorage.getItem('connectedWallet');
    if (savedWallet) {
      connect(savedWallet);
    }
  }, [connect, checkWallets]);

  // 監聽錢包變化
  useEffect(() => {
    const interval = setInterval(checkWallets, 1000);
    return () => clearInterval(interval);
  }, [checkWallets]);

  return {
    wallets,
    connectedWallet,
    address,
    isConnecting,
    error,
    connect,
    disconnect,
    signMessage: signMessageWithWallet,
    checkWallets
  };
};
