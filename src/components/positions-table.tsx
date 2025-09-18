import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "./ui/badge";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "./ui/button";

const positions = [
  {
    symbol: "BTC-PERP",
    size: 0.5,
    entryPrice: 67500.0,
    markPrice: 68420.69,
    pnl: 460.35,
    margin: 1350.0,
    liqPrice: 60123.45,
  },
  {
    symbol: "ETH-PERP",
    size: -10,
    entryPrice: 3800.0,
    markPrice: 3750.5,
    pnl: -495.0,
    margin: 3800.0,
    liqPrice: 4105.12,
  },
];

export function PositionsTable() {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Positions</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Symbol</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Entry Price</TableHead>
                <TableHead>Mark Price</TableHead>
                <TableHead>Liq. Price</TableHead>
                <TableHead>Margin</TableHead>
                <TableHead>PNL</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {positions.map((pos) => (
                <TableRow key={pos.symbol}>
                  <TableCell>
                    <div className="font-medium">{pos.symbol}</div>
                    <Badge variant={pos.size > 0 ? "default" : "destructive"}>
                      {pos.size > 0 ? "Long" : "Short"}
                    </Badge>
                  </TableCell>
                  <TableCell>{Math.abs(pos.size)}</TableCell>
                  <TableCell>${pos.entryPrice.toFixed(2)}</TableCell>
                  <TableCell>${pos.markPrice.toFixed(2)}</TableCell>
                  <TableCell>${pos.liqPrice.toFixed(2)}</TableCell>
                  <TableCell>${pos.margin.toFixed(2)}</TableCell>
                  <TableCell
                    className={
                      pos.pnl >= 0 ? "text-green-400" : "text-red-400"
                    }
                  >
                    ${pos.pnl.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="destructive" size="sm">
                      Close
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
