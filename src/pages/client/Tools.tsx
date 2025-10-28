import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Tools = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Trading Tools</h1>
        <p className="text-muted-foreground">Enhance your trading experience</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Economic Calendar</CardTitle>
            <CardDescription>Stay updated with market events</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">View Calendar</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Trading Signals</CardTitle>
            <CardDescription>Get expert trading insights</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">View Signals</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Market Analysis</CardTitle>
            <CardDescription>Daily market reports</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full">Read Analysis</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Tools;
