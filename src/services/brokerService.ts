import { toast } from 'sonner';

export type BrokerStatus = 'active' | 'pending' | 'suspended';

export interface Broker {
  id: string;
  name: string;
  licenseNumber: string;
  country: string;
  status: BrokerStatus;
  clientsCount: number;
  tradingVolume: string;
  commissionRate: string;
  joinedDate: string;
}

export interface BrokerDetail extends Broker {
  address: string;
  website: string;
  phone: string;
  email: string;
  primaryContact: string;
  contactPosition: string;
  contactEmail: string;
  contactPhone: string;
  complianceOfficer: string;
  complianceEmail: string;
  regulator: string;
  regulatoryStatus: string;
  lastAuditDate: string;
  platforms: string[];
  paymentMethods: string[];
  markets: string[];
  monthlyStats: {
    month: string;
    newClients: number;
    volume: string;
    commission: string;
  }[];
  recentNotes: {
    date: string;
    author: string;
    content: string;
  }[];
}

// Mock broker data
const mockBrokers: BrokerDetail[] = [
  {
    id: "BRK-12345",
    name: "Alpha Forex Partners",
    licenseNumber: "FCA-789456",
    country: "United Kingdom",
    status: "active",
    clientsCount: 287,
    tradingVolume: "$4.6M",
    commissionRate: "2.5%",
    joinedDate: "2022-05-15",
    address: "123 Financial Street, London, UK",
    website: "https://alphaforexpartners.com",
    phone: "+44 20 1234 5678",
    email: "contact@alphaforexpartners.com",
    primaryContact: "James Wilson",
    contactPosition: "CEO",
    contactEmail: "james@alphaforexpartners.com",
    contactPhone: "+44 20 1234 5679",
    complianceOfficer: "Sarah Thompson",
    complianceEmail: "compliance@alphaforexpartners.com",
    regulator: "Financial Conduct Authority (FCA)",
    regulatoryStatus: "Fully Regulated",
    lastAuditDate: "2023-11-15",
    platforms: ["MT4", "MT5", "cTrader"],
    paymentMethods: ["Bank Transfer", "Credit Card", "Skrill", "Neteller"],
    markets: ["Forex", "Indices", "Commodities", "Cryptocurrencies"],
    monthlyStats: [
      {
        month: "Jan 2025",
        newClients: 24,
        volume: "$420K",
        commission: "$10.5K"
      },
      {
        month: "Dec 2024",
        newClients: 18,
        volume: "$380K",
        commission: "$9.5K"
      },
      {
        month: "Nov 2024",
        newClients: 29,
        volume: "$450K",
        commission: "$11.25K"
      }
    ],
    recentNotes: [
      {
        date: "2025-03-20",
        author: "Admin",
        content: "Quarterly compliance review completed - no issues found"
      },
      {
        date: "2025-02-10",
        author: "Support Team",
        content: "Requested update to commission structure starting next month"
      },
      {
        date: "2025-01-05",
        author: "Admin",
        content: "New marketing campaign approval - all materials reviewed"
      }
    ]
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
    joinedDate: "2023-01-10",
    address: "456 Exchange Avenue, Sydney, Australia",
    website: "https://globaltrade.solutions",
    phone: "+61 2 9876 5432",
    email: "info@globaltrade.solutions",
    primaryContact: "Emma Johnson",
    contactPosition: "Managing Director",
    contactEmail: "emma@globaltrade.solutions",
    contactPhone: "+61 2 9876 5433",
    complianceOfficer: "David Chen",
    complianceEmail: "compliance@globaltrade.solutions",
    regulator: "Australian Securities and Investments Commission (ASIC)",
    regulatoryStatus: "Fully Regulated",
    lastAuditDate: "2024-08-05",
    platforms: ["MT4", "MT5", "WebTrader"],
    paymentMethods: ["Bank Transfer", "Credit Card", "PayPal", "Cryptocurrency"],
    markets: ["Forex", "Indices", "Metals", "Energies", "Cryptocurrencies"],
    monthlyStats: [
      {
        month: "Jan 2025",
        newClients: 12,
        volume: "$210K",
        commission: "$4.6K"
      },
      {
        month: "Dec 2024",
        newClients: 15,
        volume: "$190K",
        commission: "$4.2K"
      },
      {
        month: "Nov 2024",
        newClients: 18,
        volume: "$225K",
        commission: "$5K"
      }
    ],
    recentNotes: [
      {
        date: "2025-02-15",
        author: "Admin",
        content: "New trading platform integration scheduled for next month"
      },
      {
        date: "2024-12-20",
        author: "Support Team",
        content: "Holiday trading hours notification sent to all clients"
      }
    ]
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
    joinedDate: "2023-08-22",
    address: "789 Trading Plaza, Tokyo, Japan",
    website: "https://easternmarkets.co.jp",
    phone: "+81 3 1234 5678",
    email: "contact@easternmarkets.co.jp",
    primaryContact: "Takashi Yamamoto",
    contactPosition: "Director",
    contactEmail: "takashi@easternmarkets.co.jp",
    contactPhone: "+81 3 1234 5679",
    complianceOfficer: "Haruki Nakamura",
    complianceEmail: "compliance@easternmarkets.co.jp",
    regulator: "Financial Services Agency (FSA)",
    regulatoryStatus: "Pending Final Approval",
    lastAuditDate: "2024-10-30",
    platforms: ["MT4", "Proprietary Platform"],
    paymentMethods: ["Bank Transfer", "Credit Card", "Local Payment Methods"],
    markets: ["Forex", "Nikkei", "Japanese Stocks", "Commodities"],
    monthlyStats: [
      {
        month: "Jan 2025",
        newClients: 8,
        volume: "$90K",
        commission: "$2.5K"
      },
      {
        month: "Dec 2024",
        newClients: 7,
        volume: "$85K",
        commission: "$2.4K"
      },
      {
        month: "Nov 2024",
        newClients: 10,
        volume: "$110K",
        commission: "$3.1K"
      }
    ],
    recentNotes: [
      {
        date: "2025-03-01",
        author: "Compliance",
        content: "Additional documentation requested by regulator - pending response"
      },
      {
        date: "2025-01-15",
        author: "Admin",
        content: "New risk management tools implementation in progress"
      }
    ]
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
    joinedDate: "2021-11-05",
    address: "101 Wall Street, New York, USA",
    website: "https://occidentaltrading.com",
    phone: "+1 212 555 7890",
    email: "info@occidentaltrading.com",
    primaryContact: "Michael Roberts",
    contactPosition: "President",
    contactEmail: "michael@occidentaltrading.com",
    contactPhone: "+1 212 555 7891",
    complianceOfficer: "Jennifer Hayes",
    complianceEmail: "compliance@occidentaltrading.com",
    regulator: "Commodity Futures Trading Commission (CFTC)",
    regulatoryStatus: "Suspended - Pending Review",
    lastAuditDate: "2024-06-20",
    platforms: ["MT4", "MT5", "TradingView"],
    paymentMethods: ["Bank Transfer", "ACH", "Wire Transfer"],
    markets: ["Forex", "Indices", "Commodities", "Bonds", "Futures"],
    monthlyStats: [
      {
        month: "Jan 2025",
        newClients: 0,
        volume: "$0",
        commission: "$0"
      },
      {
        month: "Dec 2024",
        newClients: 0,
        volume: "$50K",
        commission: "$1.1K"
      },
      {
        month: "Nov 2024",
        newClients: 5,
        volume: "$180K",
        commission: "$3.8K"
      }
    ],
    recentNotes: [
      {
        date: "2025-01-25",
        author: "Compliance",
        content: "Operations suspended pending regulatory review of trading practices"
      },
      {
        date: "2025-01-20",
        author: "Legal",
        content: "Preparation of documentation for regulatory hearing scheduled for next month"
      },
      {
        date: "2024-12-15",
        author: "Admin",
        content: "Notice of potential compliance issues received from regulator"
      }
    ]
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
    joinedDate: "2022-09-18",
    address: "234 Market Street, Helsinki, Finland",
    website: "https://nordicforex.fi",
    phone: "+358 9 1234 5678",
    email: "info@nordicforex.fi",
    primaryContact: "Annika Virtanen",
    contactPosition: "CEO",
    contactEmail: "annika@nordicforex.fi",
    contactPhone: "+358 9 1234 5679",
    complianceOfficer: "Matti Korhonen",
    complianceEmail: "compliance@nordicforex.fi",
    regulator: "Financial Supervisory Authority (FIN-FSA)",
    regulatoryStatus: "Fully Regulated",
    lastAuditDate: "2024-12-10",
    platforms: ["MT5", "cTrader", "ProTrader"],
    paymentMethods: ["Bank Transfer", "Credit Card", "Mobile Payment", "Trustly"],
    markets: ["Forex", "Indices", "Nordic Stocks", "Commodities", "Cryptocurrencies"],
    monthlyStats: [
      {
        month: "Jan 2025",
        newClients: 11,
        volume: "$190K",
        commission: "$4.6K"
      },
      {
        month: "Dec 2024",
        newClients: 9,
        volume: "$175K",
        commission: "$4.2K"
      },
      {
        month: "Nov 2024",
        newClients: 13,
        volume: "$210K",
        commission: "$5K"
      }
    ],
    recentNotes: [
      {
        date: "2025-02-28",
        author: "Marketing",
        content: "New promotional campaign targeting Nordic countries launching next week"
      },
      {
        date: "2025-01-10",
        author: "Support",
        content: "Trading platform updated to latest version - all clients notified"
      }
    ]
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
    joinedDate: "2023-11-30",
    address: "567 Financial Center, Dubai, UAE",
    website: "https://metradeco.ae",
    phone: "+971 4 123 4567",
    email: "contact@metradeco.ae",
    primaryContact: "Ahmed Al-Farsi",
    contactPosition: "Managing Director",
    contactEmail: "ahmed@metradeco.ae",
    contactPhone: "+971 4 123 4568",
    complianceOfficer: "Fatima Rahman",
    complianceEmail: "compliance@metradeco.ae",
    regulator: "Dubai Financial Services Authority (DFSA)",
    regulatoryStatus: "Initial Approval - Pending Final",
    lastAuditDate: "2024-09-05",
    platforms: ["MT4", "MT5", "WebTrader"],
    paymentMethods: ["Bank Transfer", "Credit Card", "Local Payment Methods"],
    markets: ["Forex", "Indices", "Middle Eastern Stocks", "Oil & Gas", "Precious Metals"],
    monthlyStats: [
      {
        month: "Jan 2025",
        newClients: 7,
        volume: "$70K",
        commission: "$2.1K"
      },
      {
        month: "Dec 2024",
        newClients: 8,
        volume: "$65K",
        commission: "$1.95K"
      },
      {
        month: "Nov 2024",
        newClients: 6,
        volume: "$60K",
        commission: "$1.8K"
      }
    ],
    recentNotes: [
      {
        date: "2025-03-10",
        author: "Compliance",
        content: "Final documentation submitted to regulator - awaiting final approval"
      },
      {
        date: "2025-02-05",
        author: "IT",
        content: "New security measures implemented across all trading platforms"
      }
    ]
  }
];

// Service functions
export const getBrokers = (): Broker[] => {
  return mockBrokers.map(({ id, name, licenseNumber, country, status, clientsCount, tradingVolume, commissionRate, joinedDate }) => ({
    id,
    name,
    licenseNumber,
    country,
    status,
    clientsCount,
    tradingVolume,
    commissionRate,
    joinedDate
  }));
};

export const getBrokerById = (brokerId: string): BrokerDetail | undefined => {
  return mockBrokers.find(broker => broker.id === brokerId);
};

export const addBroker = (broker: Partial<Broker>): Broker => {
  const newBrokerId = `BRK-${Math.floor(10000 + Math.random() * 90000)}`;
  
  const newBroker: BrokerDetail = {
    id: newBrokerId,
    name: broker.name || "New Broker",
    licenseNumber: broker.licenseNumber || "",
    country: broker.country || "",
    status: broker.status || "pending",
    clientsCount: 0,
    tradingVolume: "$0",
    commissionRate: broker.commissionRate || "2.5%",
    joinedDate: new Date().toISOString().split('T')[0],
    address: "",
    website: "",
    phone: "",
    email: "",
    primaryContact: "",
    contactPosition: "",
    contactEmail: "",
    contactPhone: "",
    complianceOfficer: "",
    complianceEmail: "",
    regulator: "",
    regulatoryStatus: "Pending",
    lastAuditDate: new Date().toISOString().split('T')[0],
    platforms: [],
    paymentMethods: [],
    markets: [],
    monthlyStats: [],
    recentNotes: [
      {
        date: new Date().toISOString().split('T')[0],
        author: "Admin",
        content: "Broker account created"
      }
    ]
  };
  
  // In a real application, we'd add this to the database
  mockBrokers.unshift(newBroker);
  
  toast.success(`Broker "${newBroker.name}" added successfully!`);
  return {
    id: newBroker.id,
    name: newBroker.name,
    licenseNumber: newBroker.licenseNumber,
    country: newBroker.country,
    status: newBroker.status,
    clientsCount: newBroker.clientsCount,
    tradingVolume: newBroker.tradingVolume,
    commissionRate: newBroker.commissionRate,
    joinedDate: newBroker.joinedDate
  };
};

export const updateBrokerStatus = (brokerId: string, status: BrokerStatus): boolean => {
  const broker = mockBrokers.find(b => b.id === brokerId);
  if (broker) {
    broker.status = status;
    return true;
  }
  return false;
};

export const deleteBroker = (brokerId: string): boolean => {
  const index = mockBrokers.findIndex(b => b.id === brokerId);
  if (index !== -1) {
    mockBrokers.splice(index, 1);
    return true;
  }
  return false;
};

export const addBrokerNote = (brokerId: string, content: string): boolean => {
  const broker = mockBrokers.find(b => b.id === brokerId);
  if (broker) {
    broker.recentNotes.unshift({
      date: new Date().toISOString().split('T')[0],
      author: "Admin",
      content
    });
    return true;
  }
  return false;
};

export const updateBrokerDetails = (
  brokerId: string, 
  updatedDetails: Partial<BrokerDetail>
): boolean => {
  const broker = mockBrokers.find(b => b.id === brokerId);
  if (broker) {
    Object.assign(broker, updatedDetails);
    toast.success("Broker details updated successfully");
    return true;
  }
  toast.error("Failed to update broker details");
  return false;
};

export const getBrokerClients = (brokerId: string) => {
  const broker = mockBrokers.find(b => b.id === brokerId);
  if (!broker) return [];
  
  // Generate mock clients based on broker's clientsCount
  return Array.from({ length: broker.clientsCount > 10 ? 10 : broker.clientsCount }, (_, i) => ({
    id: `CLT-${Math.floor(10000 + Math.random() * 90000)}`,
    name: `Client ${i + 1}`,
    email: `client${i + 1}@example.com`,
    country: broker.country,
    accountType: ['Standard', 'Premium', 'VIP'][Math.floor(Math.random() * 3)],
    balance: `$${Math.floor(1000 + Math.random() * 50000)}`,
    joinedDate: new Date(Date.now() - Math.floor(Math.random() * 90) * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  }));
};

export const getBrokerTransactions = (brokerId: string) => {
  const broker = mockBrokers.find(b => b.id === brokerId);
  if (!broker) return [];
  
  const transactionTypes = ['Deposit', 'Withdrawal', 'Commission', 'Fee'];
  const statuses = ['Completed', 'Pending', 'Failed'];
  
  // Generate mock transactions
  return Array.from({ length: 10 }, (_, i) => {
    const type = transactionTypes[Math.floor(Math.random() * transactionTypes.length)];
    const amount = Math.floor(500 + Math.random() * 10000);
    
    return {
      id: `TRX-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      type,
      amount: type === 'Withdrawal' || type === 'Fee' ? `-$${amount}` : `$${amount}`,
      client: `Client ${Math.floor(1 + Math.random() * broker.clientsCount)}`,
      status: statuses[Math.floor(Math.random() * statuses.length)]
    };
  });
};

export const getBrokerDocuments = (brokerId: string) => {
  return [
    {
      id: "DOC-1",
      name: "Regulatory License",
      type: "PDF",
      uploadDate: "2024-05-15",
      status: "Verified"
    },
    {
      id: "DOC-2",
      name: "KYC Procedures",
      type: "DOCX",
      uploadDate: "2024-06-20",
      status: "Verified"
    },
    {
      id: "DOC-3",
      name: "Risk Management Policy",
      type: "PDF",
      uploadDate: "2024-07-10",
      status: "Pending Review"
    },
    {
      id: "DOC-4",
      name: "AML Policy",
      type: "PDF",
      uploadDate: "2024-08-05",
      status: "Verified"
    },
    {
      id: "DOC-5",
      name: "Client Agreement Template",
      type: "DOCX",
      uploadDate: "2024-09-01",
      status: "Pending Review"
    }
  ];
};
