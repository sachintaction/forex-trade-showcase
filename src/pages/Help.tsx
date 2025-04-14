
import { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronDown, ChevronUp, Search, HelpCircle, FileText, MessageSquare, Phone, Mail } from 'lucide-react';
import { toast } from "sonner";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// FAQ Data
const faqCategories = [
  {
    id: 'account',
    name: 'Account Management',
    faqs: [
      {
        question: 'How do I open a trading account?',
        answer: 'To open a trading account, complete the registration form on our website. Once submitted, our team will review your application and you will receive an email confirmation with your account details typically within 24 hours.'
      },
      {
        question: 'How can I change my account password?',
        answer: 'You can change your password by navigating to the Settings page > Security tab. Click on "Change Password" and follow the prompts to update your credentials. For security reasons, you\'ll need to verify your identity via email or SMS.'
      },
      {
        question: 'What documents do I need to verify my account?',
        answer: 'To verify your account, we require proof of identity (passport, driver\'s license, or national ID) and proof of residence (utility bill or bank statement issued within the last 3 months). These documents can be uploaded in the Account > Verification section.'
      },
    ]
  },
  {
    id: 'trading',
    name: 'Trading',
    faqs: [
      {
        question: 'What trading platforms do you offer?',
        answer: 'We offer MetaTrader 4 (MT4), MetaTrader 5 (MT5), and our proprietary WebTrader platform. All platforms are available on desktop, web browsers, and mobile devices for Android and iOS.'
      },
      {
        question: 'How do I place a trade?',
        answer: 'To place a trade, log into your trading platform, select the instrument you wish to trade, specify the trade size, set your entry price (market or pending), add stop loss and take profit levels if desired, and click "Buy" or "Sell" to execute the order.'
      },
      {
        question: 'What is margin and how is it calculated?',
        answer: 'Margin is the amount of funds required to open and maintain a position. It is calculated based on the position size, leverage, and the current market price of the instrument. Our platform automatically calculates the required margin before you place a trade.'
      },
    ]
  },
  {
    id: 'deposits',
    name: 'Deposits & Withdrawals',
    faqs: [
      {
        question: 'What payment methods can I use?',
        answer: 'We accept various payment methods including credit/debit cards, bank transfers, and popular e-wallets such as PayPal, Skrill, and Neteller. The available methods may vary depending on your country of residence.'
      },
      {
        question: 'How long do withdrawals take to process?',
        answer: 'Withdrawal processing times vary by method: e-wallets are typically processed within 24 hours, credit/debit card withdrawals take 1-3 business days, and bank transfers can take 3-5 business days. All withdrawal requests are subject to security verification.'
      },
      {
        question: 'Is there a minimum deposit amount?',
        answer: 'Yes, the minimum deposit amount is $100 for standard accounts. However, this may vary depending on the account type and your region. For VIP accounts, the minimum deposit is $10,000.'
      },
    ]
  },
];

// Support channels
const supportChannels = [
  {
    title: 'Live Chat',
    description: 'Chat with our support team in real-time',
    icon: MessageSquare,
    action: 'Start Chat',
    available: 'Available 24/7',
  },
  {
    title: 'Phone Support',
    description: 'Speak directly with a support agent',
    icon: Phone,
    action: 'Call Now',
    available: 'Mon-Fri, 8am-8pm',
  },
  {
    title: 'Email Support',
    description: 'Send us an email for complex inquiries',
    icon: Mail,
    action: 'Send Email',
    available: 'Response within 24h',
  },
  {
    title: 'Knowledge Base',
    description: 'Browse our comprehensive guides',
    icon: FileText,
    action: 'Browse Articles',
    available: 'Self-service',
  },
];

const Help = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would filter the FAQs
    toast.info(`Searching for: ${searchQuery}`);
  };
  
  const filteredFaqs = selectedCategory === 'all' 
    ? faqCategories 
    : faqCategories.filter(category => category.id === selectedCategory);
  
  const handleSupportAction = (channel: string) => {
    toast.success(`${channel} support initiated`);
  };

  return (
    <DashboardLayout title="Help Center">
      {/* Hero section */}
      <div className="bg-gradient-to-r from-forex-primary to-forex-secondary rounded-lg p-6 mb-6 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <HelpCircle className="h-12 w-12 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">How can we help you today?</h2>
          <p className="text-white/80 mb-6">
            Search our knowledge base or browse the frequently asked questions below
          </p>
          <form onSubmit={handleSearch} className="relative max-w-xl mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input
              className="pl-10 pr-4 py-3 bg-white text-gray-900 rounded-full"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button 
              type="submit" 
              className="absolute right-1 top-1/2 transform -translate-y-1/2 rounded-full px-4 py-1 h-auto text-sm"
            >
              Search
            </Button>
          </form>
        </div>
      </div>
      
      {/* Main content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column - FAQ */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>
                Browse our most common questions or search for specific topics
              </CardDescription>
              <div className="flex flex-wrap gap-2 mt-4">
                <Button 
                  variant={selectedCategory === 'all' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => setSelectedCategory('all')}
                >
                  All
                </Button>
                {faqCategories.map(category => (
                  <Button 
                    key={category.id}
                    variant={selectedCategory === category.id ? 'default' : 'outline'} 
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.name}
                  </Button>
                ))}
              </div>
            </CardHeader>
            <CardContent>
              {filteredFaqs.map(category => (
                <div key={category.id} className="mb-6">
                  <h3 className="text-lg font-medium mb-4">{category.name}</h3>
                  <Accordion type="single" collapsible className="w-full">
                    {category.faqs.map((faq, index) => (
                      <AccordionItem key={index} value={`${category.id}-item-${index}`}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent>
                          <p className="text-gray-700">{faq.answer}</p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        
        {/* Right column - Contact options and resources */}
        <div className="space-y-6">
          {/* Contact options */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Support</CardTitle>
              <CardDescription>
                Get in touch with our support team
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {supportChannels.map((channel, index) => (
                <div 
                  key={index} 
                  className="flex items-start p-4 border rounded-lg hover:border-forex-primary hover:bg-forex-primary/5 transition-colors"
                >
                  <div className="p-2 bg-forex-primary/10 rounded-full mr-4">
                    <channel.icon className="h-5 w-5 text-forex-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{channel.title}</h4>
                    <p className="text-sm text-gray-500">{channel.description}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-xs text-gray-500">{channel.available}</span>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        className="text-xs h-8"
                        onClick={() => handleSupportAction(channel.title)}
                      >
                        {channel.action}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
          
          {/* Resources */}
          <Card>
            <CardHeader>
              <CardTitle>Resources</CardTitle>
              <CardDescription>
                Helpful guides and documentation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li>
                  <a href="#" className="flex items-center p-3 border rounded-md hover:bg-gray-50">
                    <FileText className="h-4 w-4 mr-3 text-forex-primary" />
                    <span className="flex-1">Getting Started Guide</span>
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center p-3 border rounded-md hover:bg-gray-50">
                    <FileText className="h-4 w-4 mr-3 text-forex-primary" />
                    <span className="flex-1">Trading Platform Tutorials</span>
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center p-3 border rounded-md hover:bg-gray-50">
                    <FileText className="h-4 w-4 mr-3 text-forex-primary" />
                    <span className="flex-1">Risk Management Guide</span>
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </a>
                </li>
                <li>
                  <a href="#" className="flex items-center p-3 border rounded-md hover:bg-gray-50">
                    <FileText className="h-4 w-4 mr-3 text-forex-primary" />
                    <span className="flex-1">Account Security Best Practices</span>
                    <ChevronDown className="h-4 w-4 text-gray-400" />
                  </a>
                </li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">View All Resources</Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Help;
