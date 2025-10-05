'use client';

import { FEATURED_POOLS } from '@/lib/constants';
import { TrendingUp, Droplet } from 'lucide-react';

export function LiquidityPools() {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Droplet className="w-6 h-6 text-accent" />
          <h2 className="text-xl font-bold text-fg">Liquidity Pools</h2>
        </div>
        <button className="btn-secondary text-sm px-4 py-2">
          View All Pools
        </button>
      </div>

      <div className="space-y-3">
        {FEATURED_POOLS.map((pool) => (
          <div key={pool.id} className="pool-card">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 bg-accent/20 rounded-full border-2 border-bg flex items-center justify-center">
                    <span className="text-xs font-bold text-accent">{pool.token0.symbol.slice(0, 2)}</span>
                  </div>
                  <div className="w-8 h-8 bg-accent/20 rounded-full border-2 border-bg flex items-center justify-center">
                    <span className="text-xs font-bold text-accent">{pool.token1.symbol.slice(0, 2)}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-fg">{pool.token0.symbol}/{pool.token1.symbol}</h3>
                  <p className="text-xs text-muted">Liquidity Pool</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 rounded-lg">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm font-bold text-green-500">{pool.apr}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-muted mb-1">TVL</p>
                <p className="text-sm font-semibold text-fg">{pool.tvl}</p>
              </div>
              <div>
                <p className="text-xs text-muted mb-1">24h Volume</p>
                <p className="text-sm font-semibold text-fg">{pool.volume24h}</p>
              </div>
              <div>
                <p className="text-xs text-muted mb-1">APR</p>
                <p className="text-sm font-semibold text-accent">{pool.apr}</p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-border flex gap-2">
              <button className="btn-primary flex-1 text-sm py-2">
                Add Liquidity
              </button>
              <button className="btn-secondary flex-1 text-sm py-2">
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-accent/5 border border-accent/20 rounded-lg">
        <h4 className="font-semibold text-fg mb-2">Why Provide Liquidity?</h4>
        <ul className="space-y-1 text-sm text-muted">
          <li>• Earn trading fees from every swap</li>
          <li>• Receive additional rewards in platform tokens</li>
          <li>• Support the X Layer DeFi ecosystem</li>
          <li>• Benefit from low gas costs on X Layer</li>
        </ul>
      </div>
    </div>
  );
}
