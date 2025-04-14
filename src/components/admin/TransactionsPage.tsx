
import { useState } from 'react';
import { 
  Table, 
  TableBody, 
  TableCaption, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  ChevronDown,
  Download,
  Filter,
  MoreVertical,
  Search,
  Eye,
  ExternalLink,
  XCircle,
  CheckCircle
} from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

// Mock transaction data
const mockTransactions = [
  {
    id: "TX-78945",
    clientId: "CL-12345",
    clientName: "John Smith",
    type: "deposit",
    method: "Bank Transfer",
    amount: 5000,
    currency: "USD",
    status: "completed",
    date: "2025-04-09T10:30:00"
  },
  {
    id: "TX-78946",
    clientId: "CL-12346",
    clientName: "Sarah Johnson",
    type: "withdrawal",
    method: "Wire Transfer",
    amount: 2500,
    currency: "EUR",
    status: "pending",
    date: "2025-04-10T14:15:00"
  },
  {
    id: "TX-78947",
    clientId: "CL-12347",
    clientName: "Robert Chen",
    type: "deposit",
    method: "Credit Card",
    amount: 1000,
    currency: "USD",
    status: "completed",
    date: "2025-04-11T09:45:00"
  },
  {
    id: "TX-78948",
    clientId: "CL-12348",
    clientName: "Emma Wilson",
    type: "withdrawal",
    method: "Bank Transfer",
    amount: 7500,
    currency: "GBP",
    status: "rejected",
    date: "2025-04-12T16:20:00"
  },
  {
    id: "TX-78949",
    clientId: "CL-12349",
    clientName: "Michael Brown",
    type: "deposit",
    method: "Crypto",
    amount: 3000,
    currency: "USD",
    status: "completed",
    date: "2025-04-13T11:10:00"
  },
  {
    id: "TX-78950",
    clientId: "CL-12350",
    clientName: "Jennifer Lee",
    type: "withdrawal",
    method: "Wire Transfer",
    amount: 10000,
    currency: "USD",
    status: "pending",
    date: "2025-04-14T08:30:00"
  }
];

type TransactionStatus = "completed" | "pending" | "rejected";

const TransactionsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  // Filter transactions based on search term and filters
  const filteredTransactions = mockTransactions.filter(transaction => {
    const matchesSearch = 
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.clientId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || transaction.status === statusFilter;
    const matchesType = typeFilter === "all" || transaction.type === typeFilter;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleApproveTransaction = (transactionId: string) => {
    toast.success(`Transaction ${transactionId} approved successfully`);
  };

  const handleRejectTransaction = (transactionId: string) => {
    toast.error(`Transaction ${transactionId} rejected`);
  };

  const getStatusBadge = (status: TransactionStatus) => {
    switch(status) {
      case "completed":
        return <Badge className="bg-green-500 hover:bg-green-600">Completed</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500 hover:bg-yellow-600">Pending</Badge>;
      case "rejected":
        return <Badge className="bg-red-500 hover:bg-red-600">Rejected</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric", 
      minute: "numeric"
    });
  };

  const formatAmount = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currency,
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold">Transaction Management</h2>
        
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Advanced Filters
          </Button>
          <Button size="sm" variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Search and filters */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
          <Input
            type="search"
            placeholder="Search transactions..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="deposit">Deposits</SelectItem>
            <SelectItem value="withdrawal">Withdrawals</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Transactions table */}
      <Table>
        <TableCaption>A list of all transactions.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Transaction ID</TableHead>
            <TableHead>Client</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Method</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredTransactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell className="font-medium">{transaction.id}</TableCell>
              <TableCell>
                <div>
                  <div className="font-medium">{transaction.clientName}</div>
                  <div className="text-xs text-gray-500">{transaction.clientId}</div>
                </div>
              </TableCell>
              <TableCell className="capitalize">{transaction.type}</TableCell>
              <TableCell>{transaction.method}</TableCell>
              <TableCell>{formatAmount(transaction.amount, transaction.currency)}</TableCell>
              <TableCell>{getStatusBadge(transaction.status as TransactionStatus)}</TableCell>
              <TableCell>{formatDate(transaction.date)}</TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <span className="sr-only">Open menu</span>
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="flex cursor-pointer items-center">
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    {transaction.status === "pending" && (
                      <>
                        <DropdownMenuItem 
                          className="flex cursor-pointer items-center text-green-600" 
                          onClick={() => handleApproveTransaction(transaction.id)}
                        >
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Approve
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="flex cursor-pointer items-center text-red-600"
                          onClick={() => handleRejectTransaction(transaction.id)}
                        >
                          <XCircle className="mr-2 h-4 w-4" />
                          Reject
                        </DropdownMenuItem>
                      </>
                    )}
                    <DropdownMenuItem className="flex cursor-pointer items-center">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Client
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default TransactionsPage;
