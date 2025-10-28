import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Partners = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Partners</h1>
        <p className="text-muted-foreground">Partnership opportunities</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Become a Partner</CardTitle>
          <CardDescription>Join our partnership program and earn commissions</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            Contact us to learn more about partnership opportunities.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Partners;
