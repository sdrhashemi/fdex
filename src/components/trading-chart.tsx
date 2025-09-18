"use client"
import { Card, CardContent } from "@/components/ui/card";
import { TradingViewChart } from "./tradingview-chart";

export function TradingChart() {

  return (
    <Card className="h-full w-full flex flex-col">
      <CardContent className="flex-1 p-0">
        <TradingViewChart />
      </CardContent>
    </Card>
  );
}
