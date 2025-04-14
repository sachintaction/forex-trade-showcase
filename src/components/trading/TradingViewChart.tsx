
import React, { useEffect, useRef } from 'react';
import { Loader2 } from 'lucide-react';

// Define props interface
interface TradingViewChartProps {
  symbol: string;
  interval?: string;
}

const TradingViewChart = ({ symbol, interval = '15' }: TradingViewChartProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptRef = useRef<HTMLScriptElement | null>(null);
  const widgetRef = useRef<any>(null);

  useEffect(() => {
    // Only load the script once
    if (!document.getElementById('tradingview-widget-script')) {
      const script = document.createElement('script');
      script.id = 'tradingview-widget-script';
      script.src = 'https://s3.tradingview.com/tv.js';
      script.async = true;
      document.head.appendChild(script);
      
      scriptRef.current = script;
      
      // Wait for script to load
      script.onload = () => {
        if (containerRef.current && symbol) {
          createWidget();
        }
      };
    } else if (window.TradingView) {
      // Script already loaded, create widget
      createWidget();
    }

    // Cleanup function
    return () => {
      if (widgetRef.current) {
        // Clean up any resources if needed
      }
    };
  }, []);

  // Effect to update the widget when symbol changes
  useEffect(() => {
    if (window.TradingView && containerRef.current && symbol) {
      // Clear previous widget if it exists
      if (containerRef.current.innerHTML) {
        containerRef.current.innerHTML = '';
      }
      
      createWidget();
    }
  }, [symbol, interval]);

  const createWidget = () => {
    if (!containerRef.current || !window.TradingView) return;
    
    const formattedSymbol = formatSymbol(symbol);
    
    // Create the widget
    widgetRef.current = new window.TradingView.widget({
      container_id: containerRef.current.id,
      width: '100%',
      height: '100%',
      symbol: formattedSymbol,
      interval: interval,
      timezone: 'Etc/UTC',
      theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
      style: '1',
      locale: 'en',
      toolbar_bg: '#f1f3f6',
      enable_publishing: false,
      allow_symbol_change: true,
      save_image: false,
      studies: ['RSI@tv-basicstudies', 'MAExp@tv-basicstudies', 'MACD@tv-basicstudies'],
      show_popup_button: true,
      hide_side_toolbar: false,
      withdateranges: true,
      hide_volume: false,
    });
  };

  // Helper to format symbol for TradingView
  const formatSymbol = (rawSymbol: string) => {
    // Format according to TradingView's requirements
    // For forex: "FX:EURUSD"
    // For stocks: "NASDAQ:AAPL"
    
    if (rawSymbol.includes('/')) {
      // Convert forex pair format
      const formattedSymbol = rawSymbol.replace('/', '');
      return `FX:${formattedSymbol}`;
    }
    
    return rawSymbol;
  };

  return (
    <div className="relative w-full h-full">
      <div 
        id="tradingview_chart" 
        ref={containerRef} 
        className="w-full h-full"
      />
      {(!window.TradingView || !containerRef.current?.innerHTML) && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      )}
    </div>
  );
};

// Add TradingView type to Window
declare global {
  interface Window {
    TradingView: any;
  }
}

export default TradingViewChart;
