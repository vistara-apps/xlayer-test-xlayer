import { Token } from './types';

export const NATIVE_TOKEN: Token = {
  address: '0x0000000000000000000000000000000000000000',
  symbol: 'OKB',
  name: 'OKB',
  decimals: 18,
};

export const POPULAR_TOKENS: Token[] = [
  NATIVE_TOKEN,
  {
    address: '0x74b7f16337b8972027f6196a17a631ac6de26d22',
    symbol: 'USDT',
    name: 'Tether USD',
    decimals: 6,
  },
  {
    address: '0x74b7f16337b8972027f6196a17a631ac6de26d23',
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
  },
  {
    address: '0x74b7f16337b8972027f6196a17a631ac6de26d24',
    symbol: 'WETH',
    name: 'Wrapped Ether',
    decimals: 18,
  },
];

export const FEATURED_POOLS = [
  {
    id: '1',
    token0: NATIVE_TOKEN,
    token1: POPULAR_TOKENS[1],
    tvl: '$2,450,000',
    apr: '24.5%',
    volume24h: '$850,000',
  },
  {
    id: '2',
    token0: POPULAR_TOKENS[1],
    token1: POPULAR_TOKENS[2],
    tvl: '$1,850,000',
    apr: '18.2%',
    volume24h: '$620,000',
  },
  {
    id: '3',
    token0: NATIVE_TOKEN,
    token1: POPULAR_TOKENS[3],
    tvl: '$3,200,000',
    apr: '32.8%',
    volume24h: '$1,100,000',
  },
];
