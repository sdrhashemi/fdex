"use client";

import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    TradingView: any;
  }
}

export function TradingViewChart() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const scriptAppended = useRef(false);

  useEffect(() => {
    if (scriptAppended.current || !chartContainerRef.current) return;

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.type = 'text/javascript';
    script.async = true;
    script.onload = () => {
      if (typeof window.TradingView !== 'undefined' && chartContainerRef.current) {
        new window.TradingView.widget({
          autosize: true,
          symbol: 'COINBASE:BTCUSD',
          interval: '60',
          timezone: 'Etc/UTC',
          theme: 'dark',
          style: '1',
          locale: 'en',
          enable_publishing: false,
          hide_side_toolbar: true,
          allow_symbol_change: true,
          container_id: 'tradingview_chart_container',
        });
      }
    };

    chartContainerRef.current.appendChild(script);
    scriptAppended.current = true;

  }, []);

  return (
    <div ref={chartContainerRef} id="tradingview_chart_container" className="w-full h-full" />
  );
}
