import { ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";

interface MarketBarProps {
  selectedSymbol: string;
  onSymbolChange: (symbol: string) => void;
}

export function MarketBar({ selectedSymbol, onSymbolChange }: MarketBarProps) {
  const symbols = ["BTC-PERP", "ETH-PERP", "SOL-PERP"];

  return (
    <div className="flex items-center h-14 px-4 border-b shrink-0">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="flex items-center gap-2 text-lg">
            {selectedSymbol}
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {symbols.map((symbol) => (
            <DropdownMenuItem
              key={symbol}
              onSelect={() => onSymbolChange(symbol)}
            >
              {symbol}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Separator orientation="vertical" className="h-8 mx-4" />

      <div className="hidden md:flex items-center gap-6 text-sm">
        <div>
          <span className="text-muted-foreground">Mark Price </span>
          <span className="font-semibold text-green-400">$68,420.69</span>
        </div>
        <div>
          <span className="text-muted-foreground">24h Change </span>
          <span className="font-semibold text-red-400">-2.45%</span>
        </div>
        <div>
          <span className="text-muted-foreground">24h High </span>
          <span className="font-semibold">$69,999.00</span>
        </div>
        <div>
          <span className="text-muted-foreground">24h Low </span>
          <span className="font-semibold">$67,123.45</span>
        </div>
        <div>
          <span className="text-muted-foreground">Funding </span>
          <span className="font-semibold text-green-400">+0.01%</span>
        </div>
      </div>
    </div>
  );
}
