import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react";

const Funds = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Funds</h1>
        <p className="text-muted-foreground">Manage your deposits and withdrawals</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowDownToLine className="h-5 w-5" />
              Deposit
            </CardTitle>
            <CardDescription>Add funds to your account</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full">Make a Deposit</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowUpFromLine className="h-5 w-5" />
              Withdraw
            </CardTitle>
            <CardDescription>Withdraw funds from your account</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">Request Withdrawal</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Funds;
