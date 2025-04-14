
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Building,
  MoreVertical,
  PlusCircle,
  Search,
  Filter,
  Download,
  Eye,
  Edit,
  Trash2,
  ExternalLink,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

// Mock broker data
const mockBrokers = [
  {
    id: "BRK-12345",
    name: "Alpha Forex Partners",
    licenseNumber: "FCA-789456",
    country: "United Kingdom",
    status: "active",
    clientsCount: 287,
    tradingVolume: "$4.6M",
    commissionRate: "2.5%",
    joinedDate: "2022-05-15"
  },
  {
    id: "BRK-12346",
    name: "Global Trade Solutions",
    licenseNumber: "ASIC-456123",
    country: "Australia",
    status: "active",
    clientsCount: 142,
    tradingVolume: "$2.3M",
    commissionRate: "2.2%",
    joinedDate: "2023-01-10"
  },
  {
    id: "BRK-12347",
    name: "Eastern Markets Ltd",
    licenseNumber: "FSA-234567",
    country: "Japan",
    status: "pending",
    clientsCount: 76,
    tradingVolume: "$980K",
    commissionRate: "2.8%",
    joinedDate: "2023-08-22"
  },
  {
    id: "BRK-12348",
    name: "Occidental Trading",
    licenseNumber: "CFTC-891234",
    country: "United States",
    status: "suspended",
    clientsCount: 98,
    tradingVolume: "$1.7M",
    commissionRate: "2.1%",
    joinedDate: "2021-11-05"
  },
  {
    id: "BRK-12349",
    name: "Nordic Forex Group",
    licenseNumber: "FIN-345678",
    country: "Finland",
    status: "active",
    clientsCount: 124,
    tradingVolume: "$2.1M",
    commissionRate: "2.4%",
    joinedDate: "2022-09-18"
  },
  {
    id: "BRK-12350",
    name: "Middle East Trade Co.",
    licenseNumber: "DFSA-678912",
    country: "UAE",
    status: "pending",
    clientsCount: 56,
    tradingVolume: "$760K",
    commissionRate: "3.0%",
    joinedDate: "2023-11-30"
  }
];

type BrokerStatus = "active" | "pending" | "suspended";

interface BrokerManagementPageProps {
  onBrokerSelect: (brokerId: string) => void;
}

const BrokerManagementPage = ({ onBrokerSelect }: BrokerManagementPageProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [isNewBrokerDialogOpen, setIsNewBrokerDialogOpen] = useState(false);
  const [newBroker, setNewBroker] = useState({
    name: "",
    licenseNumber: "",
    country: "",
    commissionRate: ""
  });

  // Filter brokers based on search term and filters
  const filteredBrokers = mockBrokers.filter(broker => {
    const matchesSearch = 
      broker.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      broker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      broker.licenseNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || broker.status === statusFilter;
    const matchesCountry = countryFilter === "all" || broker.country === countryFilter;
    
    return matchesSearch && matchesStatus && matchesCountry;
  });

  const handleAddBroker = () => {
    // Normally would send this to an API endpoint
    const newBrokerId = `BRK-${Math.floor(10000 + Math.random() * 90000)}`;

    toast.success(`Broker "${newBroker.name}" added successfully!`);
    setIsNewBrokerDialogOpen(false);
    setNewBroker({
      name: "",
      licenseNumber: "",
      country: "",
      commissionRate: ""
    });
  };

  const handleActivateBroker = (brokerId: string) => {
    toast.success(`Broker ${brokerId} activated successfully`);
  };

  const handleSuspendBroker = (brokerId: string) => {
    toast.error(`Broker ${brokerId} suspended`);
  };

  const handleDeleteBroker = (brokerId: string) => {
    toast.success(`Broker ${brokerId} deleted successfully`);
  };

  const getStatusBadge = (status: BrokerStatus) => {
    switch(status) {
      case "active":
        return <Badge className="bg-green-500 hover:bg-green-600">Active</Badge>;
      case "pending":
        return <Badge className="bg-yellow-500 hover:bg-yellow-600">Pending</Badge>;
      case "suspended":
        return <Badge className="bg-red-500 hover:bg-red-600">Suspended</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  };

  // Get unique countries from brokers for the filter
  const uniqueCountries = Array.from(new Set(mockBrokers.map(broker => broker.country)));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Broker Management</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage all forex brokers in your CRM system</p>
        </div>
        
        <div className="flex gap-2">
          <Dialog open={isNewBrokerDialogOpen} onOpenChange={setIsNewBrokerDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Broker
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Broker</DialogTitle>
                <DialogDescription>
                  Enter the details for the new broker account.
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">Name</Label>
                  <Input 
                    id="name" 
                    value={newBroker.name}
                    onChange={(e) => setNewBroker({...newBroker, name: e.target.value})}
                    className="col-span-3" 
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="licenseNumber" className="text-right">License #</Label>
                  <Input 
                    id="licenseNumber" 
                    value={newBroker.licenseNumber}
                    onChange={(e) => setNewBroker({...newBroker, licenseNumber: e.target.value})}
                    className="col-span-3" 
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="country" className="text-right">Country</Label>
                  <Input 
                    id="country" 
                    value={newBroker.country}
                    onChange={(e) => setNewBroker({...newBroker, country: e.target.value})}
                    className="col-span-3" 
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="commissionRate" className="text-right">Commission Rate</Label>
                  <Input 
                    id="commissionRate" 
                    value={newBroker.commissionRate}
                    onChange={(e) => setNewBroker({...newBroker, commissionRate: e.target.value})}
                    className="col-span-3" 
                    placeholder="2.5%"
                  />
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsNewBrokerDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleAddBroker}>Add Broker</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          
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
            placeholder="Search brokers..."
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
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={countryFilter} onValueChange={setCountryFilter}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by country" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Countries</SelectItem>
            {uniqueCountries.map(country => (
              <SelectItem key={country} value={country}>{country}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Brokers table */}
      <Table>
        <TableCaption>List of all forex brokers in the system.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Broker ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>License Number</TableHead>
            <TableHead>Country</TableHead>
            <TableHead>Clients</TableHead>
            <TableHead>Volume</TableHead>
            <TableHead>Commission</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Joined</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filteredBrokers.map((broker) => (
            <TableRow key={broker.id} onClick={() => onBrokerSelect(broker.id)} className="cursor-pointer">
              <TableCell className="font-medium">{broker.id}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                    <Building className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium">{broker.name}</div>
                  </div>
                </div>
              </TableCell>
              <TableCell>{broker.licenseNumber}</TableCell>
              <TableCell>{broker.country}</TableCell>
              <TableCell>{broker.clientsCount}</TableCell>
              <TableCell>{broker.tradingVolume}</TableCell>
              <TableCell>{broker.commissionRate}</TableCell>
              <TableCell>{getStatusBadge(broker.status as BrokerStatus)}</TableCell>
              <TableCell>{formatDate(broker.joinedDate)}</TableCell>
              <TableCell onClick={(e) => e.stopPropagation()}>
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
                    <DropdownMenuItem className="flex cursor-pointer items-center" onClick={() => onBrokerSelect(broker.id)}>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex cursor-pointer items-center">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit Details
                    </DropdownMenuItem>
                    {broker.status !== "active" && (
                      <DropdownMenuItem 
                        className="flex cursor-pointer items-center text-green-600" 
                        onClick={(e) => {
                          e.stopPropagation();
                          handleActivateBroker(broker.id);
                        }}
                      >
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Activate
                      </DropdownMenuItem>
                    )}
                    {broker.status !== "suspended" && (
                      <DropdownMenuItem
                        className="flex cursor-pointer items-center text-amber-600"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSuspendBroker(broker.id);
                        }}
                      >
                        <XCircle className="mr-2 h-4 w-4" />
                        Suspend
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      className="flex cursor-pointer items-center text-red-600"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteBroker(broker.id);
                      }}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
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

export default BrokerManagementPage;
