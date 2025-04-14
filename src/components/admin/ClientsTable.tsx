
import { useState } from 'react';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronUp, 
  ArrowUpDown, 
  MoreHorizontal,
  Download,
  Mail,
  AlertCircle
} from 'lucide-react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

// Mock clients data
const CLIENTS_DATA = [
  { 
    id: '1001', 
    name: 'John Smith', 
    email: 'john.smith@example.com', 
    country: 'United States', 
    balance: 25420.50, 
    openTrades: 3,
    status: 'Active',
    joinDate: '2023-01-15'
  },
  { 
    id: '1002', 
    name: 'Maria Garcia', 
    email: 'maria.garcia@example.com', 
    country: 'Spain', 
    balance: 8750.25, 
    openTrades: 1,
    status: 'Active',
    joinDate: '2023-02-22'
  },
  { 
    id: '1003', 
    name: 'Hiroshi Tanaka', 
    email: 'h.tanaka@example.com', 
    country: 'Japan', 
    balance: 52105.80, 
    openTrades: 5,
    status: 'Active',
    joinDate: '2023-01-05'
  },
  { 
    id: '1004', 
    name: 'Emma Johnson', 
    email: 'emma.j@example.com', 
    country: 'United Kingdom', 
    balance: 3680.00, 
    openTrades: 0,
    status: 'Pending',
    joinDate: '2023-03-18'
  },
  { 
    id: '1005', 
    name: 'Mohamed Al-Farsi', 
    email: 'm.alfarsi@example.com', 
    country: 'UAE', 
    balance: 128950.40, 
    openTrades: 7,
    status: 'Active',
    joinDate: '2022-11-30'
  },
  { 
    id: '1006', 
    name: 'Sarah Chen', 
    email: 's.chen@example.com', 
    country: 'Singapore', 
    balance: 42680.15, 
    openTrades: 2,
    status: 'Active',
    joinDate: '2023-02-08'
  },
  { 
    id: '1007', 
    name: 'Robert Miller', 
    email: 'r.miller@example.com', 
    country: 'Australia', 
    balance: 0, 
    openTrades: 0,
    status: 'Blocked',
    joinDate: '2023-01-20'
  },
  { 
    id: '1008', 
    name: 'Anna Kowalski', 
    email: 'a.kowalski@example.com', 
    country: 'Poland', 
    balance: 15720.60, 
    openTrades: 1,
    status: 'Active',
    joinDate: '2023-03-02'
  },
];

interface ClientsTableProps {
  onClientSelect: (clientId: string) => void;
}

const ClientsTable = ({ onClientSelect }: ClientsTableProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<string>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Filter clients based on search term and status
  const filteredClients = CLIENTS_DATA.filter(client => {
    const matchesSearch = 
      client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.id.includes(searchTerm);
    
    const matchesStatus = 
      statusFilter === 'all' || 
      client.status.toLowerCase() === statusFilter.toLowerCase();
    
    return matchesSearch && matchesStatus;
  });

  // Sort clients
  const sortedClients = [...filteredClients].sort((a, b) => {
    let fieldA: any = a[sortField as keyof typeof a];
    let fieldB: any = b[sortField as keyof typeof b];
    
    if (typeof fieldA === 'string') {
      fieldA = fieldA.toLowerCase();
      fieldB = fieldB.toLowerCase();
    }
    
    if (fieldA < fieldB) return sortDirection === 'asc' ? -1 : 1;
    if (fieldA > fieldB) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const handleAction = (action: string, clientId: string, clientName: string) => {
    switch(action) {
      case 'view':
        onClientSelect(clientId);
        break;
      case 'email':
        toast.info(`Email dialog for ${clientName} would open here`);
        break;
      case 'block':
        toast.success(`${clientName} has been blocked`);
        break;
      case 'delete':
        toast.error(`${clientName} would be deleted here`);
        break;
      default:
        break;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Client Management</h2>
        <button 
          onClick={() => toast.info("Export function would go here")}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Download className="h-4 w-4" />
          <span>Export</span>
        </button>
      </div>
      
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative flex-grow md:max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search clients by name, email or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 dark:text-white"
          />
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-600 dark:text-white"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Clients Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead 
                  onClick={() => handleSort('name')} 
                  className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50"
                >
                  <div className="flex items-center space-x-1">
                    <span>Name</span>
                    {sortField === 'name' ? (
                      sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ArrowUpDown className="h-4 w-4 opacity-50" />
                    )}
                  </div>
                </TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Country</TableHead>
                <TableHead 
                  onClick={() => handleSort('balance')} 
                  className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 text-right"
                >
                  <div className="flex items-center justify-end space-x-1">
                    <span>Balance</span>
                    {sortField === 'balance' ? (
                      sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ArrowUpDown className="h-4 w-4 opacity-50" />
                    )}
                  </div>
                </TableHead>
                <TableHead className="text-center">Open Trades</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead 
                  onClick={() => handleSort('joinDate')} 
                  className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50"
                >
                  <div className="flex items-center space-x-1">
                    <span>Join Date</span>
                    {sortField === 'joinDate' ? (
                      sortDirection === 'asc' ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ArrowUpDown className="h-4 w-4 opacity-50" />
                    )}
                  </div>
                </TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedClients.length > 0 ? (
                sortedClients.map((client) => (
                  <TableRow 
                    key={client.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 cursor-pointer"
                    onClick={() => onClientSelect(client.id)}
                  >
                    <TableCell>
                      <div className="font-medium">{client.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">ID: {client.id}</div>
                    </TableCell>
                    <TableCell>{client.email}</TableCell>
                    <TableCell>{client.country}</TableCell>
                    <TableCell className="text-right font-medium">
                      ${client.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell className="text-center">{client.openTrades}</TableCell>
                    <TableCell className="text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        client.status === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                        client.status === 'Pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                        'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {client.status}
                      </span>
                    </TableCell>
                    <TableCell>{new Date(client.joinDate).toLocaleDateString()}</TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <button className="h-8 w-8 flex items-center justify-center rounded-md hover:bg-gray-100 dark:hover:bg-gray-700">
                            <MoreHorizontal className="h-4 w-4" />
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            handleAction('view', client.id, client.name);
                          }}>
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => {
                            e.stopPropagation();
                            handleAction('email', client.id, client.name);
                          }}>
                            <Mail className="mr-2 h-4 w-4" />
                            Send Email
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem 
                            className="text-red-600 dark:text-red-400 focus:text-red-700 dark:focus:text-red-300"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAction('block', client.id, client.name);
                            }}
                          >
                            <AlertCircle className="mr-2 h-4 w-4" />
                            {client.status === 'Blocked' ? 'Unblock Client' : 'Block Client'}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-6 text-gray-500 dark:text-gray-400">
                    No clients found matching your filters
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default ClientsTable;
