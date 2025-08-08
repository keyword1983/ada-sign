export const WALLETCONNECT_PROJECT_ID = '7832de0ce8e72d9b53789e0f81771108'; // 需要從 WalletConnect Cloud 獲取

export const SUPPORTED_WALLETS = [
  'nami',
  'eternl',
  'flint',
  'typhon',
  'gerowallet',
  'nufi'
];

export const WALLET_ICONS = {
  nami: 'https://wallet.nami.io/icon-512.png',
  eternl: 'https://eternl.io/Eternl.png',
  flint: 'https://flint-wallet.com/icons/icon-512x512.png',
  typhon: 'https://typhonwallet.io/assets/logo.png',
  gerowallet: 'https://gerowallet.io/assets/img/logo.svg',
  nufi: 'https://nu.fi/logo.png'
};

export const CARDANO_NETWORKS = {
  mainnet: {
    networkId: 1,
    protocolMagic: 764824073
  },
  testnet: {
    networkId: 0,
    protocolMagic: 1097911063
  }
};

export const MESSAGE_SIGNING_LABEL = 674;

export const WALLETCONNECT_METADATA = {
  name: 'ADA Message Signing dApp',
  description: 'A dApp for signing messages with Cardano wallets',
  url: 'https://ada-sign-dapp.com',
  icons: ['https://ada-sign-dapp.com/icon.png']
};
