
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Check, TrendingUp, Copy, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Trader = {
  id: number;
  name: string;
  handle: string;
  avatar: string;
  profit: number;
  subscribers: number;
  winRate: number;
  averageTrade: number;
  expertise: string[];
  verified: boolean;
  description: string;
};

interface TopTraderCardProps {
  trader: Trader;
  onViewProfile: () => void;
  onStartCopying: () => void;
}

const TopTraderCard = ({ trader, onViewProfile, onStartCopying }: TopTraderCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <CardContent className="p-0">
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <img 
                src={trader.avatar} 
                alt={trader.name} 
                className="h-12 w-12 rounded-full" 
              />
              <div>
                <div className="flex items-center gap-1">
                  <h3 className="font-semibold">{trader.name}</h3>
                  {trader.verified && (
                    <Check className="h-4 w-4 text-green-500" />
                  )}
                </div>
                <p className="text-sm text-gray-500">@{trader.handle}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-full text-sm">
              <TrendingUp className="h-4 w-4" />
              <span className="font-medium">+{trader.profit.toFixed(1)}%</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="text-center p-2 bg-gray-50 rounded-md">
              <div className="text-sm text-gray-500">Win Rate</div>
              <div className="font-bold">{trader.winRate}%</div>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-md">
              <div className="text-sm text-gray-500">Avg. Trade</div>
              <div className="font-bold">{trader.averageTrade}%</div>
            </div>
            <div className="text-center p-2 bg-gray-50 rounded-md">
              <div className="text-sm text-gray-500">Followers</div>
              <div className="font-bold">{trader.subscribers}</div>
            </div>
          </div>

          <div className="mb-4">
            <div className="text-sm text-gray-500 mb-1">Expertise</div>
            <div className="flex flex-wrap gap-2">
              {trader.expertise.map((tag, index) => (
                <Badge key={index} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <p className="text-sm text-gray-600 line-clamp-2 mb-4">
            {trader.description}
          </p>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={onViewProfile}>
              View Profile
            </Button>
            <Button className="flex-1 flex items-center gap-1" onClick={onStartCopying}>
              <Copy className="h-4 w-4" />
              Copy
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default TopTraderCard;
