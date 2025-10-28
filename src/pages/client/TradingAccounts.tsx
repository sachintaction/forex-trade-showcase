import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Settings } from "lucide-react";

const TradingAccounts = () => {
  const [activeTab, setActiveTab] = useState("demo");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Trading Accounts</h1>
          <p className="text-muted-foreground">Manage all your accounts in one place.</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="live">LIVE</TabsTrigger>
            <TabsTrigger value="demo">DEMO</TabsTrigger>
          </TabsList>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add a trading account
          </Button>
        </div>

        <TabsContent value="demo" className="space-y-4 mt-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="bg-foreground text-background px-3 py-1 rounded text-sm font-bold">
                    Demo
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Demo</p>
                    <p className="text-sm text-muted-foreground">45137546</p>
                  </div>
                </div>
                <Button variant="link" className="text-primary">
                  Launch
                </Button>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Madhulika</h3>
                <p className="text-sm text-muted-foreground">NY DEMO</p>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-bold">$</span>
                    </div>
                    <span className="text-sm text-muted-foreground">Balance</span>
                  </div>
                  <p className="text-2xl font-bold">USD 54,528.81</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground block mb-2">Leverage</span>
                  <p className="text-2xl font-bold">1:200</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <Button className="flex-1">Deposit</Button>
                <Button variant="ghost" size="icon">
                  <Settings className="h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="live" className="space-y-4 mt-6">
          <div className="text-center py-12">
            <p className="text-muted-foreground">No live accounts yet.</p>
            <Button className="mt-4">
              <Plus className="mr-2 h-4 w-4" />
              Create live account
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TradingAccounts;
