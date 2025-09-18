"use client"
import Image from "next/image";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { TradingViewChart } from "./tradingview-chart";

export function TradingChart() {
  const chartImage = PlaceHolderImages.find(
    (img) => img.id === "trading-chart-placeholder"
  );

  return (
    <Card className="h-full w-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <Tabs defaultValue="tradingview" className="text-sm">
          <TabsList>
            <TabsTrigger value="chart">Chart</TabsTrigger>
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
         <Tabs defaultValue="tradingview" className="h-full">
            <TabsContent value="chart" className="h-full relative">
                 {chartImage && (
                  <Image
                    src={chartImage.imageUrl}
                    alt={chartImage.description}
                    fill
                    className="object-cover rounded-md"
                    data-ai-hint={chartImage.imageHint}
                  />
                )}
                <div className="absolute top-4 left-4 p-2 bg-background/50 rounded-lg backdrop-blur-sm text-xs">
                  This is a placeholder for an interactive chart.
                </div>
            </TabsContent>
            <TabsContent value="tradingview" className="h-full">
                <TradingViewChart />
            </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
