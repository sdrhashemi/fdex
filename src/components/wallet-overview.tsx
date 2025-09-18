import { Wallet } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function WalletOverview() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium font-headline">
          Wallet Balance
        </CardTitle>
        <Wallet className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">$12,345.67</div>
        <p className="text-xs text-muted-foreground">+2.1% from last month</p>
        <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
                <span className="text-muted-foreground">Available Margin</span>
                <span>$7,195.67</span>
            </div>
            <div className="flex justify-between">
                <span className="text-muted-foreground">Used Margin</span>
                <span>$5,150.00</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
