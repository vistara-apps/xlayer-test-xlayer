# X Layer DeFi - Professional Trading Platform

A production-ready DeFi application built on X Layer (OKX L2) with institutional-grade features.

## Features

- **Token Swapping**: Swap tokens with minimal slippage and negligible gas fees
- **Liquidity Pools**: Provide liquidity and earn trading fees + rewards
- **Real-time Stats**: Track TVL, volume, and pool performance
- **Multi-Wallet Support**: Connect with OKX Wallet, MetaMask, and WalletConnect
- **Professional UI**: Wall Street-inspired design with gold accents
- **Theme Support**: Multiple blockchain-themed color schemes

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: X Layer (Chain ID: 196)
- **Wallet Integration**: Wagmi v2 + Viem
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout

## X Layer Network Details

- **Chain ID**: 196
- **RPC URL**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Block Explorer**: https://www.okx.com/explorer/xlayer
- **Performance**: 5,000 TPS with negligible gas fees
- **Technology**: Built on Polygon CDK

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file (optional):
```bash
cp .env.local.example .env.local
```

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main DeFi interface
│   ├── providers.tsx      # Wagmi + React Query setup
│   └── theme-preview/     # Theme customization page
├── components/            # React components
│   ├── Header.tsx         # Navigation and wallet connection
│   ├── StatsOverview.tsx  # Platform statistics
│   ├── SwapInterface.tsx  # Token swap UI
│   ├── LiquidityPools.tsx # Pool management
│   └── ThemeProvider.tsx  # Theme switching
├── lib/                   # Utilities and configuration
│   ├── chains.ts          # X Layer chain definition
│   ├── constants.ts       # Tokens and pools
│   ├── types.ts           # TypeScript interfaces
│   └── utils.ts           # Helper functions
└── public/                # Static assets
```

## Key Features

### Swap Interface
- Real-time price quotes
- Slippage protection
- Price impact calculation
- Multi-token support

### Liquidity Pools
- High APR opportunities
- Detailed pool analytics
- Easy liquidity provision
- Reward tracking

### Professional Design
- Gold accent theme (Wall Street aesthetic)
- Responsive mobile-first layout
- Glass morphism effects
- Smooth animations

## Theme Customization

Visit `/theme-preview` to explore different blockchain themes:
- **Default**: Professional Finance (Navy + Gold)
- **Celo**: Black + Yellow
- **Solana**: Purple Gradient
- **Base**: Base Blue
- **Coinbase**: Coinbase Blue

## Deployment

Build for production:
```bash
npm run build
npm start
```

Deploy to Vercel:
```bash
vercel deploy
```

## Security

- Always verify transaction details before signing
- Use hardware wallets for large amounts
- Check contract addresses on block explorer
- Enable slippage protection

## Support

For issues or questions:
- X Layer Docs: https://www.okx.com/xlayer
- GitHub Issues: [Create an issue]
- Community: Join X Layer Discord

## License

MIT License - feel free to use for your own projects!
