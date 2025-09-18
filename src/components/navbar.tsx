import { BarChart, Settings, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="flex items-center h-16 px-4 border-b shrink-0 bg-card">
      <div className="flex items-center gap-2">
        <BarChart className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold font-headline tracking-tighter">
          Perpetual Edge
        </h1>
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
