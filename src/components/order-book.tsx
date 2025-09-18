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

const asks = [
  { price: 68422.5, amount: 0.5, total: 34211.25 },
  { price: 68422.0, amount: 1.2, total: 82106.4 },
  { price: 68421.5, amount: 2.0, total: 136843.0 },
  { price: 68421.0, amount: 0.8, total: 54736.8 },
  { price: 68420.5, amount: 1.5, total: 102630.75 },
  { price: 68422.5, amount: 0.5, total: 34211.25 },
  { price: 68422.0, amount: 1.2, total: 82106.4 },
  { price: 68421.5, amount: 2.0, total: 136843.0 },
  { price: 68421.0, amount: 0.8, total: 54736.8 },
  { price: 68420.5, amount: 1.5, total: 102630.75 },
];

const bids = [
  { price: 68419.5, amount: 1.8, total: 123155.1 },
  { price: 68419.0, amount: 0.9, total: 61577.1 },
  { price: 68418.5, amount: 2.5, total: 171046.25 },
  { price: 68418.0, amount: 0.7, total: 47892.6 },
  { price: 68417.5, amount: 1.1, total: 75259.25 },
  { price: 68419.5, amount: 1.8, total: 123155.1 },
  { price: 68419.0, amount: 0.9, total: 61577.1 },
  { price: 68418.5, amount: 2.5, total: 171046.25 },
  { price: 68418.0, amount: 0.7, total: 47892.6 },
  { price: 68417.5, amount: 1.1, total: 75259.25 },
];

export function OrderBook() {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Order Book</CardTitle>
      </CardHeader>
      <CardContent className="p-0 overflow-hidden">
        <Table className="text-xs">
          <TableHeader>
            <TableRow>
              <TableHead className="w-[1/3]">Price (USD)</TableHead>
              <TableHead className="w-[1/3] text-right">
                Amount (BTC)
              </TableHead>
              <TableHead className="w-[1/3] text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {[...asks].reverse().map((ask, index) => (
              <TableRow key={index}>
                <TableCell className="text-red-400 p-1.5 relative">
                  {ask.price.toFixed(2)}
                  <div className="absolute top-0 right-0 h-full bg-red-500/10" style={{ width: `${(ask.amount / 5) * 100}%`, zIndex: -1 }} />
                </TableCell>
                <TableCell className="text-right p-1.5">{ask.amount.toFixed(4)}</TableCell>
                <TableCell className="text-right p-1.5">{ask.total.toFixed(2)}</TableCell>
              </TableRow>
            ))}
            <TableRow>
              <TableCell colSpan={3} className="p-2 text-center text-lg font-bold text-green-400">
                $68,420.69
              </TableCell>
            </TableRow>
            {bids.map((bid, index) => (
              <TableRow key={index}>
                <TableCell className="text-green-400 p-1.5 relative">
                  {bid.price.toFixed(2)}
                   <div className="absolute top-0 right-0 h-full bg-green-500/10" style={{ width: `${(bid.amount / 5) * 100}%`, zIndex: -1 }} />
                </TableCell>
                <TableCell className="text-right p-1.5">{bid.amount.toFixed(4)}</TableCell>
                <TableCell className="text-right p-1.5">{bid.total.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
