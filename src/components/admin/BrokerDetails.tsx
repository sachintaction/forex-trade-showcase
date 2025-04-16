
import { useState } from 'react';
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
  PlusCircle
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
  getBrokerById, 
  updateBrokerStatus, 
  deleteBroker, 
  addBrokerNote, 
  BrokerStatus 
} from '@/services/brokerService';

interface BrokerDetailsProps {
  brokerId: string;
  onBack: () => void;
}

const BrokerDetails = ({ brokerId, onBack }: BrokerDetailsProps) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isAddNoteDialogOpen, setIsAddNoteDialogOpen] = useState(false);
  const [newNote, setNewNote] = useState("");

  // Get broker data based on ID
  const broker = getBrokerById(brokerId);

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

  const handleActivate = () => {
    if (updateBrokerStatus(brokerId, 'active')) {
      toast.success(`Broker ${broker.name} has been activated`);
    } else {
      toast.error("Failed to activate broker");
    }
  };

  const handleSuspend = () => {
    if (updateBrokerStatus(brokerId, 'suspended')) {
      toast.success(`Broker ${broker.name} has been suspended`);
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
          <Button size="sm" variant="outline">
            <Edit className="mr-2 h-4 w-4" />
            Edit Details
          </Button>
          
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
              <CardHeader>
                <CardTitle>Broker's Clients</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Viewing all {broker.clientsCount} clients managed by this broker.
                </p>
                {/* Client table would go here */}
                <Button variant="outline" className="w-full">
                  View All Clients
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle>Broker Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Recent financial transactions related to this broker.
                </p>
                {/* Transactions table would go here */}
                <Button variant="outline" className="w-full">
                  View All Transactions
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="compliance">
            <Card>
              <CardHeader>
                <CardTitle>Compliance & Documentation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Regulatory documents and compliance history for this broker.
                </p>
                {/* Compliance documents would go here */}
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-md">
                    <div className="flex items-center">
                      <FileText className="h-4 w-4 mr-2 text-primary" />
                      <span>Regulatory License</span>
                    </div>
                    <Button variant="ghost" size="sm">View</Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-md">
                    <div className="flex items-center">
                      <FileText className="h-4 w-4 mr-2 text-primary" />
                      <span>KYC Procedures</span>
                    </div>
                    <Button variant="ghost" size="sm">View</Button>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-md">
                    <div className="flex items-center">
                      <FileText className="h-4 w-4 mr-2 text-primary" />
                      <span>Risk Management Policy</span>
                    </div>
                    <Button variant="ghost" size="sm">View</Button>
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
                <p className="text-sm text-muted-foreground mb-4">
                  Manage settings and configurations for this broker.
                </p>
                <div className="space-y-4">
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
                      <Button size="sm" variant="outline" className="h-6">
                        <Edit className="h-3 w-3 mr-1" /> Edit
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
                      <Button size="sm" variant="outline" className="h-6">
                        <Edit className="h-3 w-3 mr-1" /> Edit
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
                      <Button size="sm" variant="outline" className="h-6">
                        <Edit className="h-3 w-3 mr-1" /> Edit
                      </Button>
                    </div>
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
