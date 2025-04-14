
import { useState } from 'react';
import { useForm } from "react-hook-form";
import DashboardLayout from '../components/layout/DashboardLayout';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowDown, ArrowUp, CreditCard, Banknote, Wallet, AlertCircle, CheckCircle, XCircle, Download } from 'lucide-react';
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Sample transaction history data
const transactionHistory = [
  { id: 1, type: 'deposit', method: 'Credit Card', amount: 5000, status: 'completed', date: '2023-04-05' },
  { id: 2, type: 'withdrawal', method: 'Bank Transfer', amount: 2000, status: 'completed', date: '2023-04-10' },
  { id: 3, type: 'deposit', method: 'Bank Transfer', amount: 3000, status: 'completed', date: '2023-04-15' },
  { id: 4, type: 'withdrawal', method: 'Bank Transfer', amount: 1000, status: 'pending', date: '2023-04-20' },
  { id: 5, type: 'deposit', method: 'Credit Card', amount: 2500, status: 'completed', date: '2023-04-25' },
];

// Payment methods
const paymentMethods = [
  { id: 'credit-card', name: 'Credit Card', icon: CreditCard, description: 'Instant deposits with Visa, MasterCard or Amex' },
  { id: 'bank-transfer', name: 'Bank Transfer', icon: Banknote, description: 'Transfer funds directly from your bank account' },
  { id: 'e-wallet', name: 'E-Wallet', icon: Wallet, description: 'Use PayPal, Skrill, or Neteller' },
];

const Payments = () => {
  const [activeTab, setActiveTab] = useState('deposit');
  const [selectedMethod, setSelectedMethod] = useState('');
  const [showConfirmationDialog, setShowConfirmationDialog] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data: any) => {
    // In a real app, this would process the payment
    console.log('Processing', activeTab, data);
    setShowConfirmationDialog(true);
  };

  const handleConfirmation = () => {
    setShowConfirmationDialog(false);
    reset();
    setSelectedMethod('');
    
    toast.success(
      activeTab === 'deposit' 
        ? 'Deposit request submitted successfully'
        : 'Withdrawal request submitted successfully'
    );
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <DashboardLayout title="Deposits & Withdrawals">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column for payment form */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="deposit" className="flex items-center gap-2">
                    <ArrowDown className="h-4 w-4" /> Deposit
                  </TabsTrigger>
                  <TabsTrigger value="withdrawal" className="flex items-center gap-2">
                    <ArrowUp className="h-4 w-4" /> Withdrawal
                  </TabsTrigger>
                </TabsList>
              
                <TabsContent value="deposit" className="space-y-4">
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Select Payment Method</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {paymentMethods.map((method) => (
                        <div 
                          key={method.id}
                          className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                            selectedMethod === method.id 
                              ? 'border-forex-primary bg-forex-primary/5' 
                              : 'border-gray-200 hover:border-forex-primary'
                          }`}
                          onClick={() => setSelectedMethod(method.id)}
                        >
                          <div className="flex flex-col items-center text-center gap-2">
                            <div className="w-12 h-12 bg-forex-primary/10 rounded-full flex items-center justify-center">
                              <method.icon className="h-6 w-6 text-forex-primary" />
                            </div>
                            <h4 className="font-medium">{method.name}</h4>
                            <p className="text-sm text-gray-500">{method.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {selectedMethod && (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-6">
                      <div className="space-y-2">
                        <Label htmlFor="amount">Amount (USD)</Label>
                        <Input 
                          id="amount" 
                          type="number" 
                          placeholder="Enter amount" 
                          {...register('amount', { 
                            required: 'Amount is required',
                            min: { value: 100, message: 'Minimum deposit is $100' },
                            max: { value: 50000, message: 'Maximum deposit is $50,000' }
                          })}
                        />
                        {errors.amount && (
                          <p className="text-sm font-medium text-destructive">{errors.amount.message as string}</p>
                        )}
                      </div>

                      {selectedMethod === 'credit-card' && (
                        <>
                          <div className="space-y-2">
                            <Label htmlFor="cardNumber">Card Number</Label>
                            <Input 
                              id="cardNumber" 
                              placeholder="1234 5678 9012 3456" 
                              {...register('cardNumber', { 
                                required: 'Card number is required',
                                pattern: { 
                                  value: /^\d{16}$/, 
                                  message: 'Please enter a valid 16-digit card number' 
                                }
                              })}
                            />
                            {errors.cardNumber && (
                              <p className="text-sm font-medium text-destructive">{errors.cardNumber.message as string}</p>
                            )}
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="expiryDate">Expiry Date</Label>
                              <Input 
                                id="expiryDate" 
                                placeholder="MM/YY" 
                                {...register('expiryDate', { 
                                  required: 'Expiry date is required',
                                  pattern: { 
                                    value: /^(0[1-9]|1[0-2])\/([0-9]{2})$/, 
                                    message: 'Please use MM/YY format' 
                                  }
                                })}
                              />
                              {errors.expiryDate && (
                                <p className="text-sm font-medium text-destructive">{errors.expiryDate.message as string}</p>
                              )}
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="cvv">CVV</Label>
                              <Input 
                                id="cvv" 
                                placeholder="123" 
                                {...register('cvv', { 
                                  required: 'CVV is required',
                                  pattern: { 
                                    value: /^[0-9]{3,4}$/, 
                                    message: 'Please enter a valid CVV' 
                                  }
                                })}
                              />
                              {errors.cvv && (
                                <p className="text-sm font-medium text-destructive">{errors.cvv.message as string}</p>
                              )}
                            </div>
                          </div>
                        </>
                      )}

                      {selectedMethod === 'bank-transfer' && (
                        <div className="p-4 border rounded-md bg-blue-50">
                          <h4 className="font-medium text-blue-700 mb-2">Bank Account Details</h4>
                          <p className="text-sm mb-2">Please make a transfer to the following account:</p>
                          <div className="space-y-1 text-sm">
                            <p><span className="font-medium">Bank Name:</span> International Trading Bank</p>
                            <p><span className="font-medium">Account Name:</span> ForexCRM Trading Ltd</p>
                            <p><span className="font-medium">Account Number:</span> 1234567890</p>
                            <p><span className="font-medium">SWIFT Code:</span> INTRCRMXXX</p>
                            <p><span className="font-medium">Reference:</span> Your account ID: MT4-10053247</p>
                          </div>
                        </div>
                      )}

                      {selectedMethod === 'e-wallet' && (
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="walletType">E-Wallet Type</Label>
                            <select 
                              id="walletType" 
                              className="w-full h-10 pl-3 pr-10 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forex-primary focus:border-transparent"
                              {...register('walletType', { required: 'Please select an e-wallet type' })}
                            >
                              <option value="">Select E-Wallet</option>
                              <option value="paypal">PayPal</option>
                              <option value="skrill">Skrill</option>
                              <option value="neteller">Neteller</option>
                            </select>
                            {errors.walletType && (
                              <p className="text-sm font-medium text-destructive">{errors.walletType.message as string}</p>
                            )}
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="walletEmail">E-Wallet Email</Label>
                            <Input 
                              id="walletEmail" 
                              type="email"
                              placeholder="your-email@example.com" 
                              {...register('walletEmail', { 
                                required: 'Email is required',
                                pattern: { 
                                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, 
                                  message: 'Please enter a valid email address' 
                                }
                              })}
                            />
                            {errors.walletEmail && (
                              <p className="text-sm font-medium text-destructive">{errors.walletEmail.message as string}</p>
                            )}
                          </div>
                        </div>
                      )}

                      <Button type="submit" className="w-full">Deposit Funds</Button>
                    </form>
                  )}
                </TabsContent>

                <TabsContent value="withdrawal" className="space-y-4">
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="withdrawAmount">Amount (USD)</Label>
                      <Input 
                        id="withdrawAmount" 
                        type="number" 
                        placeholder="Enter amount" 
                        {...register('withdrawAmount', { 
                          required: 'Amount is required',
                          min: { value: 100, message: 'Minimum withdrawal is $100' },
                          max: { value: 10000, message: 'Maximum withdrawal is $10,000' }
                        })}
                      />
                      {errors.withdrawAmount && (
                        <p className="text-sm font-medium text-destructive">{errors.withdrawAmount.message as string}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="withdrawMethod">Withdrawal Method</Label>
                      <select 
                        id="withdrawMethod" 
                        className="w-full h-10 pl-3 pr-10 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forex-primary focus:border-transparent"
                        {...register('withdrawMethod', { required: 'Please select a withdrawal method' })}
                      >
                        <option value="">Select Method</option>
                        <option value="bank">Bank Transfer</option>
                        <option value="credit-card">Credit Card</option>
                        <option value="e-wallet">E-Wallet</option>
                      </select>
                      {errors.withdrawMethod && (
                        <p className="text-sm font-medium text-destructive">{errors.withdrawMethod.message as string}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="accountDetails">Account Details</Label>
                      <Input 
                        id="accountDetails" 
                        placeholder="Enter bank account/card/wallet details" 
                        {...register('accountDetails', { 
                          required: 'Account details are required'
                        })}
                      />
                      {errors.accountDetails && (
                        <p className="text-sm font-medium text-destructive">{errors.accountDetails.message as string}</p>
                      )}
                    </div>

                    <div className="p-4 border rounded-md bg-yellow-50 text-sm">
                      <AlertCircle className="h-4 w-4 text-yellow-500 inline mr-2" />
                      <span className="text-yellow-700">
                        Withdrawals typically take 1-3 business days to process. Ensure all your trading positions are properly managed before withdrawal.
                      </span>
                    </div>

                    <Button type="submit" className="w-full">Request Withdrawal</Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Right column for account summary and transaction history */}
        <div className="md:col-span-1">
          <div className="space-y-6">
            {/* Account summary */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">Account Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-1">
                  <div className="text-sm text-gray-500">Available Balance</div>
                  <div className="text-right font-semibold">$25,423.75</div>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  <div className="text-sm text-gray-500">Pending Withdrawals</div>
                  <div className="text-right font-semibold">$1,000.00</div>
                </div>
                <div className="grid grid-cols-2 gap-1">
                  <div className="text-sm text-gray-500">Total Equity</div>
                  <div className="text-right font-semibold">$27,892.50</div>
                </div>
              </CardContent>
            </Card>

            {/* Recent transactions */}
            <Card>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                  <CardTitle className="text-lg">Recent Transactions</CardTitle>
                  <Button variant="outline" size="sm" className="text-xs h-8 flex items-center gap-1">
                    <Download className="h-3 w-3" /> Export
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="max-h-80 overflow-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactionHistory.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell className="text-xs">
                            <div className="flex items-center">
                              <span className={`p-1.5 rounded-full mr-2 ${
                                transaction.type === 'deposit' ? 'bg-green-100' : 'bg-blue-100'
                              }`}>
                                {transaction.type === 'deposit' ? 
                                  <ArrowDown className="h-3 w-3 text-green-600" /> : 
                                  <ArrowUp className="h-3 w-3 text-blue-600" />
                                }
                              </span>
                              {transaction.date}
                            </div>
                          </TableCell>
                          <TableCell className="text-xs font-medium">
                            {transaction.type === 'deposit' ? '+' : '-'}
                            ${transaction.amount}
                          </TableCell>
                          <TableCell className="text-xs">
                            <div className="flex items-center">
                              {getStatusIcon(transaction.status)}
                              <span className="ml-1 capitalize">{transaction.status}</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
              <CardFooter className="pt-2">
                <Button variant="link" size="sm" className="text-xs mx-auto">
                  View All Transactions
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmationDialog} onOpenChange={setShowConfirmationDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {activeTab === 'deposit' ? 'Confirm Deposit' : 'Confirm Withdrawal'}
            </DialogTitle>
            <DialogDescription>
              {activeTab === 'deposit' 
                ? 'Your deposit request will be processed immediately.' 
                : 'Your withdrawal request will be processed within 1-3 business days.'}
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <div className="bg-gray-50 p-4 rounded-md">
              <div className="grid grid-cols-2 gap-2">
                <div className="text-sm text-gray-500">Amount:</div>
                <div className="text-right font-medium">$1,000.00</div>
                <div className="text-sm text-gray-500">Method:</div>
                <div className="text-right font-medium capitalize">
                  {selectedMethod || 'Bank Transfer'}
                </div>
                <div className="text-sm text-gray-500">Fee:</div>
                <div className="text-right font-medium">$0.00</div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowConfirmationDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmation}>
              Confirm {activeTab === 'deposit' ? 'Deposit' : 'Withdrawal'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default Payments;
