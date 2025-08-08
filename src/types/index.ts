export interface WalletInfo {
  key: string;
  name: string;
  icon: string;
  version: string;
  api?: any;
}

export interface CardanoWallet {
  name: string;
  icon: string;
  apiVersion: string;
  enable(): Promise<any>;
  isEnabled(): Promise<boolean>;
}

export interface SignedMessage {
  signature: string;
  key: string;
  message: string;
  timestamp: number;
}

export interface WalletConnectSession {
  topic: string;
  peer: {
    publicKey: string;
    metadata: {
      name: string;
      description: string;
      url: string;
      icons: string[];
    };
  };
}

export interface MessageSigningRequest {
  message: string;
  address: string;
}

export interface MessageSigningResponse {
  signature: string;
  key: string;
}

declare global {
  interface Window {
    cardano?: {
      [key: string]: CardanoWallet;
    };
  }
}
