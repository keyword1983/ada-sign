import { SignClient } from '@walletconnect/sign-client';
import { WALLETCONNECT_PROJECT_ID, WALLETCONNECT_METADATA } from './constants';

let signClient: any = null;

export const initWalletConnect = async () => {
  try {
    signClient = await SignClient.init({
      projectId: WALLETCONNECT_PROJECT_ID,
      metadata: WALLETCONNECT_METADATA,
    });

    console.log('WalletConnect SignClient initialized');
    return signClient;
  } catch (error) {
    console.error('Failed to initialize WalletConnect:', error);
    throw error;
  }
};

export const getWalletConnect = () => {
  return signClient;
};

export const createSession = async () => {
  if (!signClient) {
    throw new Error('WalletConnect not initialized');
  }

  try {
    const { uri, approval } = await signClient.connect({
      requiredNamespaces: {
        cardano: {
          methods: ['cardano_signData', 'cardano_signTx'],
          chains: ['cardano:1'], // mainnet
          events: ['accountsChanged', 'chainChanged'],
        },
      },
    });

    return { uri, approval };
  } catch (error) {
    console.error('Failed to create session:', error);
    throw error;
  }
};

export const approveSession = async (proposal: any, accounts: string[]) => {
  console.log('Approve session called with:', { proposal, accounts });
  // WalletConnect v2 implementation placeholder
  return { topic: 'mock-topic' };
};

export const rejectSession = async (proposal: any, reason: string) => {
  console.log('Reject session called with:', { proposal, reason });
  // WalletConnect v2 implementation placeholder
};

export const respondToRequest = async (requestId: number, response: any) => {
  console.log('Respond to request called with:', { requestId, response });
  // WalletConnect v2 implementation placeholder
};

export const disconnectSession = async (topic: string) => {
  console.log('Disconnect session called with:', { topic });
  // WalletConnect v2 implementation placeholder
};
