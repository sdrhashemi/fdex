import { BarChart, ChevronDown, Settings, Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";

interface HeaderProps {
  selectedSymbol: string;
  onSymbolChange: (symbol: string) => void;
}

export function Header({ selectedSymbol, onSymbolChange }: HeaderProps) {
  const symbols = ["BTC-PERP", "ETH-PERP", "SOL-PERP"];

  return (
    <header className="flex items-center h-16 px-4 border-b shrink-0">
      <div className="flex items-center gap-2">
        <BarChart className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold font-headline tracking-tighter">
          Perpetual Edge
        </h1>
      </div>

      <Separator orientation="vertical" className="h-8 mx-4" />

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

      <div className="hidden md:flex items-center gap-6 ml-6 text-sm">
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

      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" size="icon">
          <Wallet className="h-4 w-4" />
          <span className="sr-only">Wallet</span>
        </Button>
        <Button variant="outline" size="icon">
          <Settings className="h-4 w-4" />
          <span className="sr-only">Settings</span>
        </Button>
      </div>
    </header>
  );
}
