"use client";

import React, { useEffect, useRef, memo } from 'react';

declare global {
  interface Window {
    TradingView: any;
  }
}

interface TradingViewChartProps {
  symbol: string;
}

const symbolMapping: { [key: string]: string } = {
  "BTC-PERP": "BINANCE:BTCUSDT",
  "ETH-PERP": "BINANCE:ETHUSDT",
  "SOL-PERP": "BINANCE:SOLUSDT",
};

function TradingViewChartComponent({ symbol: propSymbol }: TradingViewChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<any>(null);
  const scriptAppended = useRef(false);

  const symbol = symbolMapping[propSymbol] || "BINANCE:BTCUSDT";

  const createWidget = () => {
    if (typeof window.TradingView !== 'undefined' && chartContainerRef.current) {
       if (widgetRef.current) {
        widgetRef.current.remove();
        widgetRef.current = null;
      }
      const widget = new window.TradingView.widget({
        autosize: true,
        symbol: symbol,
        interval: '60',
        timezone: 'Etc/UTC',
        theme: 'dark',
        style: '1',
        locale: 'en',
        enable_publishing: false,
        hide_side_toolbar: true,
        allow_symbol_change: false,
        container_id: 'tradingview_chart_container',
        withdateranges: false,
        hide_top_toolbar: true,
      });
      widgetRef.current = widget;
    }
  };

  useEffect(() => {
    if (scriptAppended.current) {
      createWidget();
      return;
    }

    if (!chartContainerRef.current) return;

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.type = 'text/javascript';
    script.async = true;
    script.onload = () => {
      createWidget();
      scriptAppended.current = true;
    };

    chartContainerRef.current.appendChild(script);

    return () => {
        if (widgetRef.current) {
            widgetRef.current.remove();
            widgetRef.current = null;
        }
    }

  }, [symbol]);

  return (
    <div ref={chartContainerRef} id="tradingview_chart_container" className="w-full h-full" />
  );
}

export const TradingViewChart = memo(TradingViewChartComponent);
