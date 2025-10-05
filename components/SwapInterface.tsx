'use client';

import { useState } from 'react';
import { ArrowDownUp, Settings2, Info } from 'lucide-react';
import { POPULAR_TOKENS } from '@/lib/constants';
import { useAccount } from 'wagmi';

export function SwapInterface() {
  const { isConnected } = useAccount();
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [fromToken, setFromToken] = useState(POPULAR_TOKENS[0]);
  const [toToken, setToToken] = useState(POPULAR_TOKENS[1]);
  const [slippage, setSlippage] = useState('0.5');

  const handleSwap = () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }
    // Swap logic would go here
    console.log('Swapping', fromAmount, fromToken.symbol, 'for', toToken.symbol);
  };

  const switchTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setFromAmount(toAmount);
    setToAmount(fromAmount);
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-fg">Swap Tokens</h2>
        <button className="p-2 hover:bg-bg/50 rounded-lg transition-all duration-200">
          <Settings2 className="w-5 h-5 text-muted hover:text-accent transition-colors" />
        </button>
      </div>

      {/* From Token */}
      <div className="mb-2">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm text-muted">From</label>
          <span className="text-xs text-muted">Balance: 0.00</span>
        </div>
        <div className="bg-bg/50 border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <input
              type="number"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              placeholder="0.0"
              className="bg-transparent text-2xl font-semibold text-fg outline-none w-full"
            />
            <select
              value={fromToken.symbol}
              onChange={(e) => {
                const token = POPULAR_TOKENS.find(t => t.symbol === e.target.value);
                if (token) setFromToken(token);
              }}
              className="bg-accent/10 text-accent px-4 py-2 rounded-lg font-semibold cursor-pointer hover:bg-accent/20 transition-all duration-200"
            >
              {POPULAR_TOKENS.map((token) => (
                <option key={token.symbol} value={token.symbol}>
                  {token.symbol}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Switch Button */}
      <div className="flex justify-center -my-2 relative z-10">
        <button
          onClick={switchTokens}
          className="p-2 bg-bg border-2 border-accent rounded-lg hover:bg-accent/10 transition-all duration-200"
        >
          <ArrowDownUp className="w-5 h-5 text-accent" />
        </button>
      </div>

      {/* To Token */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm text-muted">To</label>
          <span className="text-xs text-muted">Balance: 0.00</span>
        </div>
        <div className="bg-bg/50 border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <input
              type="number"
              value={toAmount}
              onChange={(e) => setToAmount(e.target.value)}
              placeholder="0.0"
              className="bg-transparent text-2xl font-semibold text-fg outline-none w-full"
            />
            <select
              value={toToken.symbol}
              onChange={(e) => {
                const token = POPULAR_TOKENS.find(t => t.symbol === e.target.value);
                if (token) setToToken(token);
              }}
              className="bg-accent/10 text-accent px-4 py-2 rounded-lg font-semibold cursor-pointer hover:bg-accent/20 transition-all duration-200"
            >
              {POPULAR_TOKENS.map((token) => (
                <option key={token.symbol} value={token.symbol}>
                  {token.symbol}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Swap Details */}
      {fromAmount && toAmount && (
        <div className="bg-bg/30 border border-border rounded-lg p-4 mb-4 space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Rate</span>
            <span className="text-fg font-medium">1 {fromToken.symbol} = 1.05 {toToken.symbol}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Price Impact</span>
            <span className="text-green-500 font-medium">&lt;0.01%</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Slippage Tolerance</span>
            <span className="text-fg font-medium">{slippage}%</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Network Fee</span>
            <span className="text-fg font-medium">~$0.02</span>
          </div>
        </div>
      )}

      {/* Swap Button */}
      <button
        onClick={handleSwap}
        disabled={!isConnected || !fromAmount || !toAmount}
        className="btn-primary w-full"
      >
        {!isConnected ? 'Connect Wallet to Swap' : 'Swap Tokens'}
      </button>

      {/* Info Banner */}
      <div className="mt-4 flex items-start gap-2 p-3 bg-accent/5 border border-accent/20 rounded-lg">
        <Info className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
        <p className="text-xs text-muted">
          Trades are executed on X Layer with negligible gas fees. Always verify transaction details before confirming.
        </p>
      </div>
    </div>
  );
}
