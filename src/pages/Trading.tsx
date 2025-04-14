
import { useState } from 'react';
import TradingDashboard from '../components/trading/TradingDashboard';
import { Toaster } from 'sonner';

const Trading = () => {
  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      <TradingDashboard />
    </div>
  );
};

export default Trading;
