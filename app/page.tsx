import { Header } from '@/components/Header';
import { StatsOverview } from '@/components/StatsOverview';
import { SwapInterface } from '@/components/SwapInterface';
import { LiquidityPools } from '@/components/LiquidityPools';

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-6">
        <Header />
        <StatsOverview />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SwapInterface />
          <LiquidityPools />
        </div>

        <footer className="mt-12 text-center text-sm text-muted pb-6">
          <p>Built on X Layer • 5,000 TPS • Negligible Gas Fees</p>
          <p className="mt-2">Powered by Polygon CDK Technology</p>
        </footer>
      </div>
    </div>
  );
}
