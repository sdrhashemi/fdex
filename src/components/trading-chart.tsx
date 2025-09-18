"use client"
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { TradingViewChart } from "./tradingview-chart";

export function TradingChart() {

  return (
    <Card className="h-full w-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <Tabs defaultValue="tradingview" className="text-sm">
          <TabsList>
            <TabsTrigger value="tradingview">TradingView</TabsTrigger>
          </TabsList>
        </Tabs>
         <Tabs defaultValue="1H" className="text-sm">
          <TabsList className="grid w-full grid-cols-7 text-xs">
            <TabsTrigger value="15M">15M</TabsTrigger>
            <TabsTrigger value="1H">1H</TabsTrigger>
            <TabsTrigger value="4H">4H</TabsTrigger>
            <TabsTrigger value="1D">1D</TabsTrigger>
            <TabsTrigger value="1W">1W</TabsTrigger>
            <TabsTrigger value="1M">1M</TabsTrigger>
            <TabsTrigger value="...">...</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent className="flex-1">
        <TradingViewChart />
      </CardContent>
    </Card>
  );
}