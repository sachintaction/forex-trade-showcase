
import { useState } from 'react';
import DashboardLayout from '../components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from '@/components/ui/separator';
import { 
  Bell, 
  Shield, 
  Globe, 
  CreditCard, 
  Terminal, 
  Smartphone, 
  Mail, 
  Eye, 
  EyeOff 
} from 'lucide-react';

const Settings = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    trading: true,
    marketing: false,
    security: true,
  });
  
  const [showApiKey, setShowApiKey] = useState(false);
  
  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };
  
  return (
    <DashboardLayout title="Settings">
      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="w-full sm:w-auto grid sm:inline-grid grid-cols-2 sm:grid-cols-5 gap-2">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="payment">Payment Methods</TabsTrigger>
          <TabsTrigger value="api">API Access</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>Manage your account preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="language">Language</Label>
                <select 
                  id="language" 
                  className="w-full h-10 pl-3 pr-10 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forex-primary focus:border-transparent"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                  <option value="zh">Chinese</option>
                  <option value="ja">Japanese</option>
                  <option value="ru">Russian</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="timezone">Time Zone</Label>
                <select 
                  id="timezone" 
                  className="w-full h-10 pl-3 pr-10 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forex-primary focus:border-transparent"
                >
                  <option value="utc">UTC (Coordinated Universal Time)</option>
                  <option value="est">EST (Eastern Standard Time)</option>
                  <option value="gmt">GMT (Greenwich Mean Time)</option>
                  <option value="cet">CET (Central European Time)</option>
                  <option value="jst">JST (Japan Standard Time)</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="date-format">Date Format</Label>
                <select 
                  id="date-format" 
                  className="w-full h-10 pl-3 pr-10 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forex-primary focus:border-transparent"
                >
                  <option value="mm-dd-yyyy">MM/DD/YYYY</option>
                  <option value="dd-mm-yyyy">DD/MM/YYYY</option>
                  <option value="yyyy-mm-dd">YYYY/MM/DD</option>
                </select>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium">Theme Preference</h3>
                  <p className="text-sm text-gray-500">Choose your preferred theme</p>
                </div>
                <select 
                  id="theme" 
                  className="h-10 pl-3 pr-10 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forex-primary focus:border-transparent"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="system">System</option>
                </select>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-medium">Default Trading Platform</h3>
                  <p className="text-sm text-gray-500">Set your preferred trading platform</p>
                </div>
                <select 
                  id="platform" 
                  className="h-10 pl-3 pr-10 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forex-primary focus:border-transparent"
                >
                  <option value="mt4">MetaTrader 4</option>
                  <option value="mt5">MetaTrader 5</option>
                  <option value="ctrader">cTrader</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Manage your account security</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-medium">Change Password</h3>
                <div className="grid gap-3">
                  <div className="space-y-2">
                    <Label htmlFor="current-password">Current Password</Label>
                    <Input id="current-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="new-password">New Password</Label>
                    <Input id="new-password" type="password" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirm-password">Confirm New Password</Label>
                    <Input id="confirm-password" type="password" />
                  </div>
                  <Button className="w-full mt-2">Update Password</Button>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h3 className="text-sm font-medium">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Enhance your account security with 2FA</p>
                  </div>
                  <Switch checked={true} />
                </div>
                <div className="bg-gray-50 p-4 rounded-md border">
                  <p className="text-sm text-gray-600">Two-factor authentication is currently <span className="font-medium text-green-600">enabled</span>. Your account is protected by an extra layer of security.</p>
                  <Button variant="outline" size="sm" className="mt-2">Reconfigure 2FA</Button>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Session Management</h3>
                <p className="text-sm text-gray-500">Manage your active sessions across different devices</p>
                <div className="bg-gray-50 p-4 rounded-md border space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Current Device</p>
                      <p className="text-xs text-gray-500">Windows • Chrome • New York, USA</p>
                    </div>
                    <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">Active</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Mobile App</p>
                      <p className="text-xs text-gray-500">iOS • ForexCRM App • Last active 2 hours ago</p>
                    </div>
                    <Button variant="outline" size="sm" className="text-xs h-7">Revoke</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Laptop</p>
                      <p className="text-xs text-gray-500">macOS • Firefox • Last active yesterday</p>
                    </div>
                    <Button variant="outline" size="sm" className="text-xs h-7">Revoke</Button>
                  </div>
                </div>
                <Button variant="destructive" size="sm" className="mt-2">Revoke All Other Sessions</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Manage how you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-5 w-5 text-gray-500" />
                    <div>
                      <h3 className="text-sm font-medium">Email Notifications</h3>
                      <p className="text-xs text-gray-500">Receive notifications via email</p>
                    </div>
                  </div>
                  <Switch 
                    checked={notifications.email} 
                    onCheckedChange={() => toggleNotification('email')} 
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Smartphone className="h-5 w-5 text-gray-500" />
                    <div>
                      <h3 className="text-sm font-medium">SMS Notifications</h3>
                      <p className="text-xs text-gray-500">Receive notifications via SMS</p>
                    </div>
                  </div>
                  <Switch 
                    checked={notifications.sms} 
                    onCheckedChange={() => toggleNotification('sms')} 
                  />
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Notification Types</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm">Trading Activities</p>
                      <p className="text-xs text-gray-500">Orders, executions, and position updates</p>
                    </div>
                    <Switch 
                      checked={notifications.trading} 
                      onCheckedChange={() => toggleNotification('trading')} 
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm">Security Alerts</p>
                      <p className="text-xs text-gray-500">Login attempts and security changes</p>
                    </div>
                    <Switch 
                      checked={notifications.security} 
                      onCheckedChange={() => toggleNotification('security')} 
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm">Marketing & Promotions</p>
                      <p className="text-xs text-gray-500">News, promotions, and special offers</p>
                    </div>
                    <Switch 
                      checked={notifications.marketing} 
                      onCheckedChange={() => toggleNotification('marketing')} 
                    />
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Notification Schedule</h3>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="quiet-hours-start">Quiet Hours Start</Label>
                    <Input id="quiet-hours-start" type="time" value="22:00" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quiet-hours-end">Quiet Hours End</Label>
                    <Input id="quiet-hours-end" type="time" value="08:00" />
                  </div>
                  <p className="text-xs text-gray-500">Non-critical notifications will not be sent during quiet hours</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="payment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Payment Methods</CardTitle>
              <CardDescription>Manage your payment methods</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Saved Payment Methods</h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-md border flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-16 bg-blue-100 rounded flex items-center justify-center">
                        <CreditCard className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Visa ending in 4242</p>
                        <p className="text-xs text-gray-500">Expires 12/2025</p>
                      </div>
                    </div>
                    <div className="space-x-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Remove</Button>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-md border flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-16 bg-green-100 rounded flex items-center justify-center">
                        <Globe className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Bank Transfer</p>
                        <p className="text-xs text-gray-500">SWIFT/BIC: CHASUS33</p>
                      </div>
                    </div>
                    <div className="space-x-2">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Remove</Button>
                    </div>
                  </div>
                </div>
                
                <Button className="w-full">Add New Payment Method</Button>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Default Withdrawal Method</h3>
                <select 
                  id="default-withdrawal" 
                  className="w-full h-10 pl-3 pr-10 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-forex-primary focus:border-transparent"
                >
                  <option value="card">Visa ending in 4242</option>
                  <option value="bank">Bank Transfer</option>
                </select>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <h3 className="text-sm font-medium">Payment Preferences</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm">Auto-convert deposits to account currency</p>
                      <p className="text-xs text-gray-500">Automatically convert deposits to your account's base currency</p>
                    </div>
                    <Switch checked={true} />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm">Save payment methods</p>
                      <p className="text-xs text-gray-500">Save payment methods for future transactions</p>
                    </div>
                    <Switch checked={true} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="api" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>API Access</CardTitle>
              <CardDescription>Manage API keys for programmatic access</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-sm font-medium">API Key</h3>
                <div className="flex items-center space-x-2">
                  <Input 
                    value={showApiKey ? "api_key_3f7d8a92c6e4b1f5a0d9" : "••••••••••••••••••••••••"}
                    readOnly
                    className="font-mono"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setShowApiKey(!showApiKey)}
                  >
                    {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                  <Button variant="outline" size="sm">Copy</Button>
                </div>
                <p className="text-xs text-gray-500">This key provides access to the Trading API. Keep it secret.</p>
                <div className="bg-amber-50 border border-amber-200 rounded-md p-3">
                  <p className="text-sm text-amber-800">Your API key was created on April 12, 2023 and expires in 58 days.</p>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <h3 className="text-sm font-medium">API Permissions</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm">Read Account Data</p>
                      <p className="text-xs text-gray-500">View account information and balances</p>
                    </div>
                    <Switch checked={true} />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm">Trade Execution</p>
                      <p className="text-xs text-gray-500">Place and manage orders</p>
                    </div>
                    <Switch checked={true} />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm">Fund Transfers</p>
                      <p className="text-xs text-gray-500">Request deposits and withdrawals</p>
                    </div>
                    <Switch checked={false} />
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-3">
                <h3 className="text-sm font-medium">IP Restrictions</h3>
                <div className="space-y-2">
                  <Label htmlFor="ip-whitelist">Allowed IP Addresses</Label>
                  <Input id="ip-whitelist" placeholder="192.168.1.1, 10.0.0.1" />
                  <p className="text-xs text-gray-500">Separate multiple IPs with commas. Leave empty to allow all IPs.</p>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button>Regenerate API Key</Button>
                <Button variant="destructive">Revoke API Key</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </DashboardLayout>
  );
};

export default Settings;
