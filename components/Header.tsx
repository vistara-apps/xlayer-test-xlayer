'use client';

import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { formatAddress } from '@/lib/utils';
import { Wallet, LogOut, TrendingUp } from 'lucide-react';

export function Header() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  return (
    <header className="glass-card mb-8">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-hover rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-bg" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-fg">X Layer DeFi</h1>
              <p className="text-xs text-muted">Professional Trading Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-bg/50 rounded-lg border border-border">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-muted">X Layer Mainnet</span>
            </div>

            {isConnected ? (
              <div className="flex items-center gap-2">
                <div className="px-4 py-2 bg-bg/50 rounded-lg border border-accent/30">
                  <span className="text-sm font-mono text-accent">{formatAddress(address!)}</span>
                </div>
                <button
                  onClick={() => disconnect()}
                  className="p-2 hover:bg-bg/50 rounded-lg border border-border hover:border-accent/30 transition-all duration-200"
                  aria-label="Disconnect wallet"
                >
                  <LogOut className="w-5 h-5 text-muted hover:text-accent transition-colors" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => connect({ connector: connectors[0] })}
                className="btn-primary flex items-center gap-2"
              >
                <Wallet className="w-5 h-5" />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
