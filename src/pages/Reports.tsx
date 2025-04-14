
import { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BarChart, LineChart, Download, Calendar, FileText, Filter, Search } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Sample transaction data
const transactionData = [
  { id: 1, date: '2023-04-12', type: 'Deposit', method: 'Bank Transfer', amount: 10000.00, status: 'Completed' },
  { id: 2, date: '2023-04-14', type: 'Withdrawal', method: 'Bank Transfer', amount: 2500.00, status: 'Completed' },
  { id: 3, date: '2023-04-17', type: 'Deposit', method: 'Credit Card', amount: 5000.00, status: 'Completed' },
  { id: 4, date: '2023-04-21', type: 'Withdrawal', method: 'Bank Transfer', amount: 3000.00, status: 'Pending' },
  { id: 5, date: '2023-04-25', type: 'Deposit', method: 'Credit Card', amount: 7500.00, status: 'Completed' },
];

// Sample trading performance data
const performanceData = [
  { id: 1, period: 'Jan 2023', trades: 45, winRate: 62, profit: 2450.75, drawdown: 8.2 },
  { id: 2, period: 'Feb 2023', trades: 52, winRate: 57, profit: 1820.50, drawdown: 10.5 },
  { id: 3, period: 'Mar 2023', trades: 38, winRate: 65, profit: 3250.25, drawdown: 7.8 },
  { id: 4, period: 'Apr 2023', trades: 41, winRate: 59, profit: 2780.00, drawdown: 9.3 },
];

const Reports = () => {
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  
  return (
    <DashboardLayout title="Reports">
      <div className="mb-6">
        <Card>
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <CardTitle>Report Filters</CardTitle>
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                <Download className="h-4 w-4" /> Export
              </Button>
            </div>
            <CardDescription>Filter and customize your reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="from-date">From Date</Label>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 absolute ml-2 text-gray-500" />
                  <Input 
                    id="from-date" 
                    type="date" 
                    className="pl-8"
                    value={dateRange.from}
                    onChange={(e) => setDateRange({...dateRange, from: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="to-date">To Date</Label>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 absolute ml-2 text-gray-500" />
                  <Input 
                    id="to-date" 
                    type="date" 
                    className="pl-8"
                    value={dateRange.to}
                    onChange={(e) => setDateRange({...dateRange, to: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type</Label>
                <select id="report-type" className="w-full h-10 pl-3 pr-10 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forex-primary focus:border-transparent">
                  <option>All Reports</option>
                  <option>Transaction History</option>
                  <option>Trading Performance</option>
                  <option>Account Summary</option>
                </select>
              </div>
              <div className="space-y-2 flex items-end">
                <Button className="w-full">Generate Report</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Tabs defaultValue="transactions" className="space-y-4">
        <TabsList>
          <TabsTrigger value="transactions">Transaction History</TabsTrigger>
          <TabsTrigger value="performance">Trading Performance</TabsTrigger>
          <TabsTrigger value="account">Account Summary</TabsTrigger>
        </TabsList>
        
        <TabsContent value="transactions" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle>Transaction History</CardTitle>
                <div className="flex space-x-2">
                  <div className="relative">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input 
                      placeholder="Search transactions..." 
                      className="pl-10 h-9 w-[200px]"
                    />
                  </div>
                  <Button variant="outline" size="sm" className="flex items-center gap-1">
                    <Filter className="h-4 w-4" /> Filter
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transactionData.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell>{transaction.type}</TableCell>
                      <TableCell>{transaction.method}</TableCell>
                      <TableCell className="text-right">
                        ${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          transaction.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {transaction.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Trading Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80 w-full bg-gray-50 flex items-center justify-center mb-6 rounded border">
                <div className="text-center">
                  <LineChart className="h-10 w-10 mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-500">Trading performance chart will be displayed here</p>
                </div>
              </div>
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Period</TableHead>
                    <TableHead className="text-right">Trades</TableHead>
                    <TableHead className="text-right">Win Rate</TableHead>
                    <TableHead className="text-right">Profit/Loss</TableHead>
                    <TableHead className="text-right">Max Drawdown</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {performanceData.map((period) => (
                    <TableRow key={period.id}>
                      <TableCell>{period.period}</TableCell>
                      <TableCell className="text-right">{period.trades}</TableCell>
                      <TableCell className="text-right">{period.winRate}%</TableCell>
                      <TableCell className="text-right">
                        <span className={period.profit >= 0 ? 'text-green-600' : 'text-red-600'}>
                          ${period.profit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">{period.drawdown}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="account" className="space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle>Account Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium mb-4">Account Information</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 border-b pb-2">
                      <span className="text-gray-500">Account Number</span>
                      <span className="font-medium">MT4-10053247</span>
                    </div>
                    <div className="grid grid-cols-2 border-b pb-2">
                      <span className="text-gray-500">Account Type</span>
                      <span className="font-medium">Standard</span>
                    </div>
                    <div className="grid grid-cols-2 border-b pb-2">
                      <span className="text-gray-500">Base Currency</span>
                      <span className="font-medium">USD</span>
                    </div>
                    <div className="grid grid-cols-2 border-b pb-2">
                      <span className="text-gray-500">Leverage</span>
                      <span className="font-medium">1:100</span>
                    </div>
                    <div className="grid grid-cols-2 border-b pb-2">
                      <span className="text-gray-500">Open Date</span>
                      <span className="font-medium">2023-01-15</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-4">Balance Summary</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 border-b pb-2">
                      <span className="text-gray-500">Balance</span>
                      <span className="font-medium">$25,423.75</span>
                    </div>
                    <div className="grid grid-cols-2 border-b pb-2">
                      <span className="text-gray-500">Equity</span>
                      <span className="font-medium">$27,892.50</span>
                    </div>
                    <div className="grid grid-cols-2 border-b pb-2">
                      <span className="text-gray-500">Margin</span>
                      <span className="font-medium">$4,250.00</span>
                    </div>
                    <div className="grid grid-cols-2 border-b pb-2">
                      <span className="text-gray-500">Free Margin</span>
                      <span className="font-medium">$23,642.50</span>
                    </div>
                    <div className="grid grid-cols-2 border-b pb-2">
                      <span className="text-gray-500">Margin Level</span>
                      <span className="font-medium">656.29%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default Reports;
