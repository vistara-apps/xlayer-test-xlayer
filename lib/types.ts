export interface Token {
  address: string;
  symbol: string;
  name: string;
  decimals: number;
  logoURI?: string;
}

export interface Pool {
  id: string;
  token0: Token;
  token1: Token;
  tvl: string;
  apr: string;
  volume24h: string;
}

export interface SwapQuote {
  inputAmount: string;
  outputAmount: string;
  priceImpact: string;
  minimumReceived: string;
  route: string[];
}

export interface UserPosition {
  poolId: string;
  token0Amount: string;
  token1Amount: string;
  shareOfPool: string;
  value: string;
}
