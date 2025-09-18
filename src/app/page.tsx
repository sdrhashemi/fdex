"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { TradingChart } from "@/components/trading-chart";
import { OrderBook } from "@/components/order-book";
import { OrderForm } from "@/components/order-form";
import { PositionsTable } from "@/components/positions-table";
import { WalletOverview } from "@/components/wallet-overview";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MarketBar } from "@/components/market-bar";

export default function Home() {
  const [symbol, setSymbol] = useState("BTC-PERP");

  const handleSymbolChange = (newSymbol: string) => {
    setSymbol(newSymbol);
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <Navbar />
      <MarketBar selectedSymbol={symbol} onSymbolChange={handleSymbolChange} />
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 overflow-hidden">
        <div className="lg:col-span-9 flex flex-col gap-4 min-h-0">
          <div className="flex-[3] min-h-0">
            <TradingChart symbol={symbol} />
          </div>
          <div className="flex-[2] min-h-0">
            <PositionsTable />
          </div>
        </div>
        <div className="lg:col-span-3 flex flex-col gap-4 min-h-0">
          <ScrollArea className="h-full">
            <div className="flex flex-col gap-4 pr-4">
              <OrderBook />
              <OrderForm />
              <WalletOverview />
            </div>
          </ScrollArea>
        </div>
      </main>
    </div>
  );
}
