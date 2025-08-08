import * as CardanoWasm from '@emurgo/cardano-serialization-lib-browser';
import { MESSAGE_SIGNING_LABEL } from './constants';

export const initCardanoWasm = async () => {
  try {
    // CardanoWasm is already loaded when imported
    return true;
  } catch (error) {
    console.error('Failed to initialize Cardano WASM:', error);
    return false;
  }
};

export const detectWallets = () => {
  if (!window.cardano) {
    return [];
  }

  const wallets = [];
  for (const [key, wallet] of Object.entries(window.cardano)) {
    if (wallet && typeof wallet.enable === 'function') {
      wallets.push({
        key,
        name: wallet.name || key,
        icon: wallet.icon || '',
        version: wallet.apiVersion || '1.0.0'
      });
    }
  }
  
  return wallets;
};

export const connectWallet = async (walletKey: string) => {
  if (!window.cardano || !window.cardano[walletKey]) {
    throw new Error(`Wallet ${walletKey} not found`);
  }

  try {
    const wallet = window.cardano[walletKey];
    const api = await wallet.enable();
    return api;
  } catch (error) {
    console.error(`Failed to connect to ${walletKey}:`, error);
    throw error;
  }
};

export const getWalletAddress = async (api: any) => {
  try {
    const addresses = await api.getUsedAddresses();
    if (addresses.length === 0) {
      const unusedAddresses = await api.getUnusedAddresses();
      return unusedAddresses[0];
    }
    return addresses[0];
  } catch (error) {
    console.error('Failed to get wallet address:', error);
    throw error;
  }
};

export const signMessage = async (api: any, message: string, address: string) => {
  try {
    // 將訊息轉換為 hex 格式
    const messageBytes = new TextEncoder().encode(message);
    const messageHex = Array.from(messageBytes)
      .map(byte => byte.toString(16).padStart(2, '0'))
      .join('');
    
    // 使用 CIP-8 標準進行訊息簽名
    const signature = await api.signData(address, messageHex);
    
    return {
      signature: signature.signature,
      key: signature.key,
      message: messageHex,
      originalMessage: message
    };
  } catch (error) {
    console.error('Failed to sign message:', error);
    throw error;
  }
};

export const verifySignature = async (signature: string, key: string, message: string, address: string) => {
  try {
    // 這裡需要實現簽名驗證邏輯
    // 由於 Cardano 簽名驗證較複雜，這裡提供基本框架
    console.log('Verifying signature:', { signature, key, message, address });
    
    // 實際實現需要使用 CardanoWasm 進行驗證
    // 這裡暫時返回 true 作為示例
    return true;
  } catch (error) {
    console.error('Failed to verify signature:', error);
    return false;
  }
};

export const formatAddress = (address: string) => {
  if (!address) return '';
  return `${address.slice(0, 8)}...${address.slice(-8)}`;
};

export const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
};
