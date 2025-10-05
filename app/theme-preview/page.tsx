'use client';

import { useTheme } from '@/components/ThemeProvider';
import { Header } from '@/components/Header';

const themes = [
  { id: 'default', name: 'Professional Finance', description: 'Wall Street meets Crypto' },
  { id: 'celo', name: 'Celo', description: 'Black & Yellow' },
  { id: 'solana', name: 'Solana', description: 'Purple Gradient' },
  { id: 'base', name: 'Base', description: 'Base Blue' },
  { id: 'coinbase', name: 'Coinbase', description: 'Coinbase Blue' },
] as const;

export default function ThemePreview() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-6">
        <Header />
        
        <div className="glass-card p-8 mb-8">
          <h1 className="text-3xl font-bold text-fg mb-2">Theme Preview</h1>
          <p className="text-muted">Select a theme to see how the app looks</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {themes.map((t) => (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`glass-card p-6 text-left transition-all duration-200 ${
                theme === t.id ? 'border-accent shadow-lg shadow-accent/20' : 'hover:border-accent/50'
              }`}
            >
              <h3 className="text-xl font-bold text-fg mb-2">{t.name}</h3>
              <p className="text-sm text-muted mb-4">{t.description}</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-accent rounded"></div>
                <div className="w-8 h-8 bg-fg rounded"></div>
                <div className="w-8 h-8 bg-card rounded border border-border"></div>
              </div>
            </button>
          ))}
        </div>

        <div className="glass-card p-8">
          <h2 className="text-2xl font-bold text-fg mb-6">Component Preview</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-fg mb-3">Buttons</h3>
              <div className="flex flex-wrap gap-3">
                <button className="btn-primary">Primary Button</button>
                <button className="btn-secondary">Secondary Button</button>
                <button className="btn-primary" disabled>Disabled Button</button>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-fg mb-3">Input Fields</h3>
              <input type="text" placeholder="Enter text..." className="input-field max-w-md" />
            </div>

            <div>
              <h3 className="text-lg font-semibold text-fg mb-3">Cards</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="stat-card">
                  <p className="text-2xl font-bold text-fg mb-1">$12.5M</p>
                  <p className="text-sm text-muted">Total Value Locked</p>
                </div>
                <div className="pool-card">
                  <p className="text-lg font-semibold text-fg mb-1">OKB/USDT</p>
                  <p className="text-sm text-muted">Liquidity Pool</p>
                </div>
                <div className="glass-card p-4">
                  <p className="text-lg font-semibold text-fg mb-1">Glass Card</p>
                  <p className="text-sm text-muted">Standard card style</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-fg mb-3">Typography</h3>
              <div className="space-y-2">
                <p className="text-fg">Primary text color</p>
                <p className="text-muted">Muted text color</p>
                <p className="text-accent">Accent text color</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
