import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Platforms = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Platforms</h1>
        <p className="text-muted-foreground">Choose your trading platform</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>MetaTrader 4</CardTitle>
            <CardDescription>Industry-standard trading platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Advanced charting, automated trading, and expert advisors.
            </p>
            <div className="flex gap-2">
              <Button>Download</Button>
              <Button variant="outline">Web Platform</Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>MetaTrader 5</CardTitle>
            <CardDescription>Next-generation trading platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Enhanced features, more timeframes, and advanced tools.
            </p>
            <div className="flex gap-2">
              <Button>Download</Button>
              <Button variant="outline">Web Platform</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Platforms;
