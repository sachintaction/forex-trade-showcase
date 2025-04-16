
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Building,
  Users,
  Wallet,
  FileText,
  MessageSquare,
  Settings,
  BarChart,
  Globe,
  Phone,
  Mail,
  Edit,
  CheckCircle,
  XCircle,
  Trash2,
  PlusCircle,
  Download,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Eye
} from "lucide-react";
import { toast } from 'sonner';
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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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
  getBrokerById, 
  updateBrokerStatus, 
  updateBrokerDetails,
  deleteBroker, 
  addBrokerNote, 
  getBrokerClients,
  getBrokerTransactions,
  getBrokerDocuments,
  BrokerStatus,
  BrokerDetail
} from '@/services/brokerService';

interface BrokerDetailsProps {
  brokerId: string;
  onBack: () => void;
}

const BrokerDetails = ({ brokerId, onBack }: BrokerDetailsProps) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isAddNoteDialogOpen, setIsAddNoteDialogOpen] = useState(false);
  const [newNote, setNewNote] = useState("");
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editedBroker, setEditedBroker] = useState<Partial<BrokerDetail>>({});
  const [clients, setClients] = useState<any[]>([]);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);

  // Get broker data based on ID
  const [broker, setBroker] = useState<BrokerDetail | undefined>(getBrokerById(brokerId));

  useEffect(() => {
    // Update broker data when brokerId changes
    setBroker(getBrokerById(brokerId));
    
    // Load tab data
    if (activeTab === "clients") {
      setClients(getBrokerClients(brokerId));
    } else if (activeTab === "transactions") {
      setTransactions(getBrokerTransactions(brokerId));
    } else if (activeTab === "compliance") {
      setDocuments(getBrokerDocuments(brokerId));
    }
  }, [brokerId, activeTab]);

  // Initialize edit form when dialog is opened
  useEffect(() => {
    if (isEditDialogOpen && broker) {
      setEditedBroker({
        name: broker.name,
        licenseNumber: broker.licenseNumber,
        country: broker.country,
        address: broker.address,
        website: broker.website,
        phone: broker.phone,
        email: broker.email,
        primaryContact: broker.primaryContact,
        contactPosition: broker.contactPosition,
        contactEmail: broker.contactEmail,
        contactPhone: broker.contactPhone,
        complianceOfficer: broker.complianceOfficer,
        complianceEmail: broker.complianceEmail,
        regulator: broker.regulator,
        commissionRate: broker.commissionRate
      });
    }
  }, [isEditDialogOpen, broker]);

  if (!broker) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <h2 className="text-2xl font-bold">Broker not found</h2>
        <p className="text-gray-500 mt-2">The broker you're looking for doesn't exist or has been removed.</p>
        <Button className="mt-6" onClick={onBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Brokers
        </Button>
      </div>
    );
  }

  const handleSaveEdit = () => {
    if (updateBrokerDetails(brokerId, editedBroker)) {
      setBroker(getBrokerById(brokerId));
      setIsEditDialogOpen(false);
    }
  };

  const handleActivate = () => {
    if (updateBrokerStatus(brokerId, 'active')) {
      toast.success(`Broker ${broker.name} has been activated`);
      setBroker({...broker, status: 'active'});
    } else {
      toast.error("Failed to activate broker");
    }
  };

  const handleSuspend = () => {
    if (updateBrokerStatus(brokerId, 'suspended')) {
      toast.success(`Broker ${broker.name} has been suspended`);
      setBroker({...broker, status: 'suspended'});
    } else {
      toast.error("Failed to suspend broker");
    }
  };

  const handleDelete = () => {
    if (deleteBroker(brokerId)) {
      toast.error(`Broker ${broker.name} has been deleted`);
      onBack();
    } else {
      toast.error("Failed to delete broker");
    }
  };
  
  const handleAddNote = () => {
    if (newNote.trim() === "") {
      toast.error("Note content cannot be empty");
      return;
    }
    
    if (addBrokerNote(brokerId, newNote)) {
      toast.success("Note added successfully");
      setBroker(getBrokerById(brokerId));
      setIsAddNoteDialogOpen(false);
      setNewNote("");
    } else {
      toast.error("Failed to add note");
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

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "active":
      case "Verified":
      case "Completed":
        return <Badge className="bg-green-500 hover:bg-green-600">{status}</Badge>;
      case "pending":
      case "Pending Review":
      case "Pending":
        return <Badge className="bg-yellow-500 hover:bg-yellow-600">{status}</Badge>;
      case "suspended":
      case "Failed":
        return <Badge className="bg-red-500 hover:bg-red-600">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Brokers
          </Button>
          <div className="h-10 w-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
            <Building className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-2xl font-bold">{broker.name}</h2>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>{broker.id}</span>
              <span>•</span>
              <Badge className={`${
                broker.status === 'active' ? 'bg-green-500 hover:bg-green-600' : 
                broker.status === 'suspended' ? 'bg-red-500 hover:bg-red-600' : 
                'bg-yellow-500 hover:bg-yellow-600'
              }`}>
                {broker.status.charAt(0).toUpperCase() + broker.status.slice(1)}
              </Badge>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline">
                <Edit className="mr-2 h-4 w-4" />
                Edit Details
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Edit Broker Details</DialogTitle>
                <DialogDescription>
                  Update information for {broker.name}
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-medium">Basic Information</h3>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right">Name</Label>
                      <Input 
                        id="name" 
                        value={editedBroker.name || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, name: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="licenseNumber" className="text-right">License #</Label>
                      <Input 
                        id="licenseNumber" 
                        value={editedBroker.licenseNumber || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, licenseNumber: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="country" className="text-right">Country</Label>
                      <Input 
                        id="country" 
                        value={editedBroker.country || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, country: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="address" className="text-right">Address</Label>
                      <Input 
                        id="address" 
                        value={editedBroker.address || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, address: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="website" className="text-right">Website</Label>
                      <Input 
                        id="website" 
                        value={editedBroker.website || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, website: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="phone" className="text-right">Phone</Label>
                      <Input 
                        id="phone" 
                        value={editedBroker.phone || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, phone: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="email" className="text-right">Email</Label>
                      <Input 
                        id="email" 
                        value={editedBroker.email || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, email: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="commissionRate" className="text-right">Commission</Label>
                      <Input 
                        id="commissionRate" 
                        value={editedBroker.commissionRate || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, commissionRate: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="font-medium">Contact Information</h3>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="primaryContact" className="text-right">Primary Contact</Label>
                      <Input 
                        id="primaryContact" 
                        value={editedBroker.primaryContact || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, primaryContact: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="contactPosition" className="text-right">Position</Label>
                      <Input 
                        id="contactPosition" 
                        value={editedBroker.contactPosition || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, contactPosition: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="contactEmail" className="text-right">Contact Email</Label>
                      <Input 
                        id="contactEmail" 
                        value={editedBroker.contactEmail || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, contactEmail: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="contactPhone" className="text-right">Contact Phone</Label>
                      <Input 
                        id="contactPhone" 
                        value={editedBroker.contactPhone || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, contactPhone: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    
                    <h3 className="font-medium mt-6">Compliance Information</h3>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="complianceOfficer" className="text-right">Compliance Officer</Label>
                      <Input 
                        id="complianceOfficer" 
                        value={editedBroker.complianceOfficer || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, complianceOfficer: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="complianceEmail" className="text-right">Compliance Email</Label>
                      <Input 
                        id="complianceEmail" 
                        value={editedBroker.complianceEmail || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, complianceEmail: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="regulator" className="text-right">Regulator</Label>
                      <Input 
                        id="regulator" 
                        value={editedBroker.regulator || ''}
                        onChange={(e) => setEditedBroker({...editedBroker, regulator: e.target.value})}
                        className="col-span-3" 
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleSaveEdit}>Save Changes</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          
          {broker.status !== "active" && (
            <Button size="sm" variant="default" className="bg-green-600 hover:bg-green-700" onClick={handleActivate}>
              <CheckCircle className="mr-2 h-4 w-4" />
              Activate
            </Button>
          )}
          
          {broker.status !== "suspended" && (
            <Button size="sm" variant="default" className="bg-yellow-600 hover:bg-yellow-700" onClick={handleSuspend}>
              <XCircle className="mr-2 h-4 w-4" />
              Suspend
            </Button>
          )}
          
          <Button size="sm" variant="destructive" onClick={handleDelete}>
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-5 md:w-fit">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="clients">Clients</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        
        <div className="mt-6">
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Clients</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{broker.clientsCount}</div>
                  <p className="text-xs text-muted-foreground">
                    +18 from last month
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Trading Volume</CardTitle>
                  <BarChart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{broker.tradingVolume}</div>
                  <p className="text-xs text-muted-foreground">
                    +12.3% from last month
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Commission Rate</CardTitle>
                  <Wallet className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{broker.commissionRate}</div>
                  <p className="text-xs text-muted-foreground">
                    Standard tier rate
                  </p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Joined Date</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatDate(broker.joinedDate)}</div>
                  <p className="text-xs text-muted-foreground">
                    Active for {new Date().getFullYear() - new Date(broker.joinedDate).getFullYear()} years
                  </p>
                </CardContent>
              </Card>
            </div>
            
            {/* Broker Details */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Address</p>
                      <p>{broker.address || "Not provided"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Country</p>
                      <p>{broker.country}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Website</p>
                      <div className="flex items-center">
                        <Globe className="mr-1 h-3 w-3 text-muted-foreground" />
                        {broker.website ? (
                          <a href={broker.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                            {broker.website.replace('https://', '')}
                          </a>
                        ) : (
                          <span>Not provided</span>
                        )}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Phone</p>
                      <div className="flex items-center">
                        <Phone className="mr-1 h-3 w-3 text-muted-foreground" />
                        <span>{broker.phone || "Not provided"}</span>
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Email</p>
                      <div className="flex items-center">
                        <Mail className="mr-1 h-3 w-3 text-muted-foreground" />
                        {broker.email ? (
                          <a href={`mailto:${broker.email}`} className="text-primary hover:underline">
                            {broker.email}
                          </a>
                        ) : (
                          <span>Not provided</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h4 className="text-sm font-semibold mb-2">Primary Contact</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Name</p>
                        <p>{broker.primaryContact || "Not assigned"}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Position</p>
                        <p>{broker.contactPosition || "Not specified"}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Email</p>
                        {broker.contactEmail ? (
                          <a href={`mailto:${broker.contactEmail}`} className="text-primary hover:underline">
                            {broker.contactEmail}
                          </a>
                        ) : (
                          <span>Not provided</span>
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Phone</p>
                        <p>{broker.contactPhone || "Not provided"}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Regulatory Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">License Number</p>
                      <p>{broker.licenseNumber}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Regulator</p>
                      <p>{broker.regulator || "Not specified"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Status</p>
                      <p>{broker.regulatoryStatus || "Not specified"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Last Audit</p>
                      <p>{broker.lastAuditDate ? formatDate(broker.lastAuditDate) : "Not conducted"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Compliance Officer</p>
                      <p>{broker.complianceOfficer || "Not assigned"}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Compliance Email</p>
                      {broker.complianceEmail ? (
                        <a href={`mailto:${broker.complianceEmail}`} className="text-primary hover:underline">
                          {broker.complianceEmail}
                        </a>
                      ) : (
                        <span>Not provided</span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Monthly Statistics */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                {broker.monthlyStats && broker.monthlyStats.length > 0 ? (
                  <div className="space-y-8">
                    {broker.monthlyStats.map((stat, index) => (
                      <div className="flex items-center" key={index}>
                        <div className="space-y-1 flex-1">
                          <p className="text-sm font-medium leading-none">
                            {stat.month}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            New Clients: {stat.newClients} • Volume: {stat.volume}
                          </p>
                        </div>
                        <div className="font-medium">
                          {stat.commission}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No monthly statistics available</p>
                )}
              </CardContent>
            </Card>
            
            {/* Notes and Comments */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Notes & Comments</CardTitle>
                <Dialog open={isAddNoteDialogOpen} onOpenChange={setIsAddNoteDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <PlusCircle className="mr-2 h-4 w-4" />
                      Add Note
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Note</DialogTitle>
                      <DialogDescription>
                        Add a new note or comment about this broker.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="note">Note Content</Label>
                        <Textarea
                          id="note"
                          placeholder="Enter your note here..."
                          value={newNote}
                          onChange={(e) => setNewNote(e.target.value)}
                          rows={4}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsAddNoteDialogOpen(false)}>Cancel</Button>
                      <Button onClick={handleAddNote}>Add Note</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                {broker.recentNotes && broker.recentNotes.length > 0 ? (
                  <div className="space-y-4">
                    {broker.recentNotes.map((note, index) => (
                      <div key={index} className="border-b border-gray-200 pb-4 last:border-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-medium">{note.author}</p>
                          <p className="text-xs text-muted-foreground">{formatDate(note.date)}</p>
                        </div>
                        <p className="text-sm">{note.content}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No notes available</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="clients">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Broker's Clients</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export List
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Viewing clients managed by {broker.name}. Total clients: {broker.clientsCount}
                </p>
                {clients.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Client ID</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>Account Type</TableHead>
                        <TableHead>Balance</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {clients.map((client) => (
                        <TableRow key={client.id}>
                          <TableCell className="font-medium">{client.id}</TableCell>
                          <TableCell>{client.name}</TableCell>
                          <TableCell>{client.email}</TableCell>
                          <TableCell>{client.country}</TableCell>
                          <TableCell>{client.accountType}</TableCell>
                          <TableCell>{client.balance}</TableCell>
                          <TableCell>{formatDate(client.joinedDate)}</TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8">
                    <Users className="h-10 w-10 text-gray-400 mb-2" />
                    <p className="text-gray-500 text-center">No clients found for this broker.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="transactions">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Broker Transactions</CardTitle>
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export Transactions
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Recent financial transactions related to {broker.name}.
                </p>
                {transactions.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {transactions.map((transaction) => (
                        <TableRow key={transaction.id}>
                          <TableCell className="font-medium">{transaction.id}</TableCell>
                          <TableCell>{formatDate(transaction.date)}</TableCell>
                          <TableCell>{transaction.type}</TableCell>
                          <TableCell className={transaction.amount.startsWith('-') ? 'text-red-500' : 'text-green-500'}>
                            {transaction.amount}
                          </TableCell>
                          <TableCell>{transaction.client}</TableCell>
                          <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8">
                    <Wallet className="h-10 w-10 text-gray-400 mb-2" />
                    <p className="text-gray-500 text-center">No transactions found for this broker.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="compliance">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Compliance & Documentation</CardTitle>
                <Button variant="outline" size="sm">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Upload Document
                </Button>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Regulatory documents and compliance history for {broker.name}.
                </p>
                {documents.length > 0 ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Document</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Uploaded</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {documents.map((doc) => (
                        <TableRow key={doc.id}>
                          <TableCell className="font-medium">{doc.name}</TableCell>
                          <TableCell>{doc.type}</TableCell>
                          <TableCell>{formatDate(doc.uploadDate)}</TableCell>
                          <TableCell>{getStatusBadge(doc.status)}</TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button variant="ghost" size="sm">
                                <Eye className="h-4 w-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Download className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="flex flex-col items-center justify-center py-8">
                    <FileText className="h-10 w-10 text-gray-400 mb-2" />
                    <p className="text-gray-500 text-center">No documents found for this broker.</p>
                  </div>
                )}
                
                <div className="mt-8">
                  <h3 className="font-medium text-lg mb-4">Compliance Timeline</h3>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="mr-4 mt-1">
                        <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                          <CheckCircle2 className="h-4 w-4 text-green-600" />
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">License Verification Complete</p>
                        <p className="text-sm text-muted-foreground">Broker license verified and approved</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {formatDate(broker.joinedDate)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="mr-4 mt-1">
                        <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                          <FileText className="h-4 w-4 text-blue-600" />
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">Documents Submitted</p>
                        <p className="text-sm text-muted-foreground">KYC and AML procedures documentation submitted</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {formatDate(broker.lastAuditDate)}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="mr-4 mt-1">
                        <div className="h-8 w-8 rounded-full bg-yellow-100 flex items-center justify-center">
                          <AlertTriangle className="h-4 w-4 text-yellow-600" />
                        </div>
                      </div>
                      <div>
                        <p className="font-medium">Quarterly Review Due</p>
                        <p className="text-sm text-muted-foreground">Next quarterly compliance review scheduled</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {formatDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString())}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Broker Settings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-6">
                  Manage settings and configurations for {broker.name}.
                </p>
                <div className="space-y-8">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Trading Platforms</h3>
                    <div className="flex flex-wrap gap-2">
                      {broker.platforms && broker.platforms.length > 0 ? (
                        broker.platforms.map((platform, index) => (
                          <Badge key={index} variant="secondary">{platform}</Badge>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">No platforms configured</span>
                      )}
                    </div>
                    <div className="mt-2">
                      <Button size="sm" variant="outline" className="h-8">
                        <Edit className="h-3 w-3 mr-1" /> Edit Platforms
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">Payment Methods</h3>
                    <div className="flex flex-wrap gap-2">
                      {broker.paymentMethods && broker.paymentMethods.length > 0 ? (
                        broker.paymentMethods.map((method, index) => (
                          <Badge key={index} variant="secondary">{method}</Badge>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">No payment methods configured</span>
                      )}
                    </div>
                    <div className="mt-2">
                      <Button size="sm" variant="outline" className="h-8">
                        <Edit className="h-3 w-3 mr-1" /> Edit Payment Methods
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">Available Markets</h3>
                    <div className="flex flex-wrap gap-2">
                      {broker.markets && broker.markets.length > 0 ? (
                        broker.markets.map((market, index) => (
                          <Badge key={index} variant="secondary">{market}</Badge>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">No markets configured</span>
                      )}
                    </div>
                    <div className="mt-2">
                      <Button size="sm" variant="outline" className="h-8">
                        <Edit className="h-3 w-3 mr-1" /> Edit Markets
                      </Button>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">Commission Structure</h3>
                    <Card className="bg-gray-50 dark:bg-gray-800">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">Current Commission Rate</p>
                            <p className="text-xl font-bold">{broker.commissionRate}</p>
                          </div>
                          <Button variant="outline" size="sm">
                            <Edit className="h-3 w-3 mr-1" /> Modify
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">API Access</h3>
                    <Card className="bg-gray-50 dark:bg-gray-800">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">API Integration</p>
                            <p className="text-sm text-muted-foreground">Enable API access for this broker</p>
                          </div>
                          <Button variant="outline" size="sm">Configure API</Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-medium mb-2">Notification Settings</h3>
                    <Card className="bg-gray-50 dark:bg-gray-800">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium">Email Notifications</p>
                            <p className="text-sm text-muted-foreground">Configure automated notifications</p>
                          </div>
                          <Button variant="outline" size="sm">Configure</Button>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default BrokerDetails;
