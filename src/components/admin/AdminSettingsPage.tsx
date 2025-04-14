
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from '@/components/ui/separator';
import { toast } from "sonner";
import {
  AlertTriangle,
  LifeBuoy,
  Lock,
  Mail,
  ShieldCheck,
  Users,
  Bell,
  Server,
  Settings2,
  Database
} from 'lucide-react';

const AdminSettingsPage = () => {
  const [emailSettings, setEmailSettings] = useState({
    sendWelcomeEmail: true,
    sendTransactionNotifications: true,
    sendSecurityAlerts: true,
    sendMarketingEmails: false
  });

  const [securitySettings, setSecuritySettings] = useState({
    requireTwoFactor: true,
    passwordExpiryDays: "90",
    loginAttempts: "5",
    sessionTimeout: "30"
  });

  const [systemSettings, setSystemSettings] = useState({
    maintenanceMode: false,
    debugMode: false,
    allowRegistration: true,
    allowDeposits: true,
    allowWithdrawals: true
  });

  const handleEmailSettingsChange = (key: keyof typeof emailSettings) => {
    setEmailSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    toast.success(`Email setting updated successfully`);
  };

  const handleSecuritySettingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSecuritySettings(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSystemSettingChange = (key: keyof typeof systemSettings) => {
    setSystemSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    
    if (key === 'maintenanceMode') {
      if (!systemSettings.maintenanceMode) {
        toast.warning("System is now in maintenance mode. Users will see a maintenance page.");
      } else {
        toast.success("System is now back online.");
      }
    } else {
      toast.success("System setting updated successfully");
    }
  };

  const saveSecuritySettings = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Security settings saved successfully");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Admin Settings</h2>
        
        <Button size="sm" variant="outline">
          <Settings2 className="mr-2 h-4 w-4" />
          System Information
        </Button>
      </div>

      <Tabs defaultValue="system" className="space-y-4">
        <TabsList>
          <TabsTrigger value="system">
            <Server className="mr-2 h-4 w-4" />
            System
          </TabsTrigger>
          <TabsTrigger value="security">
            <ShieldCheck className="mr-2 h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="email">
            <Mail className="mr-2 h-4 w-4" />
            Email
          </TabsTrigger>
          <TabsTrigger value="users">
            <Users className="mr-2 h-4 w-4" />
            User Management
          </TabsTrigger>
          <TabsTrigger value="api">
            <Database className="mr-2 h-4 w-4" />
            API & Integration
          </TabsTrigger>
        </TabsList>

        {/* System Settings */}
        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle>System Settings</CardTitle>
              <CardDescription>Configure global system settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="maintenance-mode" className="text-base">Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">
                      When enabled, the site will display a maintenance message to all users
                    </p>
                  </div>
                  <Switch 
                    id="maintenance-mode" 
                    checked={systemSettings.maintenanceMode}
                    onCheckedChange={() => handleSystemSettingChange('maintenanceMode')}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="debug-mode" className="text-base">Debug Mode</Label>
                    <p className="text-sm text-muted-foreground">
                      Enable detailed error reporting and logging
                    </p>
                  </div>
                  <Switch 
                    id="debug-mode" 
                    checked={systemSettings.debugMode}
                    onCheckedChange={() => handleSystemSettingChange('debugMode')}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="allow-registration" className="text-base">Allow User Registration</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow new users to register on the platform
                    </p>
                  </div>
                  <Switch 
                    id="allow-registration" 
                    checked={systemSettings.allowRegistration}
                    onCheckedChange={() => handleSystemSettingChange('allowRegistration')}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="allow-deposits" className="text-base">Allow Deposits</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow users to make deposits
                    </p>
                  </div>
                  <Switch 
                    id="allow-deposits" 
                    checked={systemSettings.allowDeposits}
                    onCheckedChange={() => handleSystemSettingChange('allowDeposits')}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="allow-withdrawals" className="text-base">Allow Withdrawals</Label>
                    <p className="text-sm text-muted-foreground">
                      Allow users to make withdrawals
                    </p>
                  </div>
                  <Switch 
                    id="allow-withdrawals" 
                    checked={systemSettings.allowWithdrawals}
                    onCheckedChange={() => handleSystemSettingChange('allowWithdrawals')}
                  />
                </div>
              </div>
              
              <div className="bg-amber-50 border border-amber-200 rounded-md p-4 mt-8 flex items-start">
                <AlertTriangle className="text-amber-600 h-5 w-5 mr-3 mt-0.5" />
                <p className="text-sm text-amber-800">
                  Changes to system settings take effect immediately and may impact user experience. Use caution when making changes.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings */}
        <TabsContent value="security">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Configure system security options</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={saveSecuritySettings} className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="require-2fa" className="text-base">Require 2FA for Admins</Label>
                      <p className="text-sm text-muted-foreground">
                        Force all administrators to use two-factor authentication
                      </p>
                    </div>
                    <Switch 
                      id="require-2fa" 
                      checked={securitySettings.requireTwoFactor}
                      onCheckedChange={() => {
                        setSecuritySettings(prev => ({
                          ...prev,
                          requireTwoFactor: !prev.requireTwoFactor
                        }));
                      }}
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label htmlFor="password-expiry" className="text-base">Password Expiration</Label>
                    <p className="text-sm text-muted-foreground mb-2">
                      Number of days before passwords expire and must be changed
                    </p>
                    <Input 
                      id="password-expiry" 
                      name="passwordExpiryDays"
                      type="number"
                      min="0"
                      value={securitySettings.passwordExpiryDays}
                      onChange={handleSecuritySettingChange}
                    />
                    <p className="text-xs text-muted-foreground">Set to 0 for no expiration</p>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label htmlFor="login-attempts" className="text-base">Failed Login Attempts</Label>
                    <p className="text-sm text-muted-foreground mb-2">
                      Number of failed login attempts before account lockout
                    </p>
                    <Input 
                      id="login-attempts" 
                      name="loginAttempts"
                      type="number" 
                      min="1"
                      value={securitySettings.loginAttempts}
                      onChange={handleSecuritySettingChange}
                    />
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label htmlFor="session-timeout" className="text-base">Session Timeout</Label>
                    <p className="text-sm text-muted-foreground mb-2">
                      Minutes of inactivity before automatic logout
                    </p>
                    <Input 
                      id="session-timeout" 
                      name="sessionTimeout"
                      type="number" 
                      min="5"
                      value={securitySettings.sessionTimeout}
                      onChange={handleSecuritySettingChange}
                    />
                  </div>
                </div>
                
                <div className="pt-4">
                  <Button type="submit" className="mr-2">Save Security Settings</Button>
                  <Button variant="outline" type="reset">Reset</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Email Settings */}
        <TabsContent value="email">
          <Card>
            <CardHeader>
              <CardTitle>Email Configuration</CardTitle>
              <CardDescription>Configure system email settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Send Welcome Emails</Label>
                    <p className="text-sm text-muted-foreground">
                      Send welcome emails to new users upon registration
                    </p>
                  </div>
                  <Switch 
                    checked={emailSettings.sendWelcomeEmail}
                    onCheckedChange={() => handleEmailSettingsChange('sendWelcomeEmail')}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Transaction Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Send email notifications for deposits and withdrawals
                    </p>
                  </div>
                  <Switch 
                    checked={emailSettings.sendTransactionNotifications}
                    onCheckedChange={() => handleEmailSettingsChange('sendTransactionNotifications')}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Security Alerts</Label>
                    <p className="text-sm text-muted-foreground">
                      Send email notifications for suspicious activities
                    </p>
                  </div>
                  <Switch 
                    checked={emailSettings.sendSecurityAlerts}
                    onCheckedChange={() => handleEmailSettingsChange('sendSecurityAlerts')}
                  />
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Marketing Emails</Label>
                    <p className="text-sm text-muted-foreground">
                      Send promotional and marketing emails to users
                    </p>
                  </div>
                  <Switch 
                    checked={emailSettings.sendMarketingEmails}
                    onCheckedChange={() => handleEmailSettingsChange('sendMarketingEmails')}
                  />
                </div>
              </div>
              
              <div className="space-y-4 pt-4">
                <h3 className="text-lg font-medium">Email Templates</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button variant="outline" className="text-left justify-start">
                    <Mail className="mr-2 h-4 w-4" />
                    Edit Welcome Email
                  </Button>
                  <Button variant="outline" className="text-left justify-start">
                    <Mail className="mr-2 h-4 w-4" />
                    Edit Transaction Email
                  </Button>
                  <Button variant="outline" className="text-left justify-start">
                    <Mail className="mr-2 h-4 w-4" />
                    Edit Security Alert Email
                  </Button>
                  <Button variant="outline" className="text-left justify-start">
                    <Mail className="mr-2 h-4 w-4" />
                    Edit Password Reset Email
                  </Button>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium">SMTP Settings</h3>
                <div className="grid gap-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="smtp-host">SMTP Host</Label>
                      <Input id="smtp-host" placeholder="smtp.example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="smtp-port">SMTP Port</Label>
                      <Input id="smtp-port" placeholder="587" />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="smtp-username">SMTP Username</Label>
                      <Input id="smtp-username" placeholder="username" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="smtp-password">SMTP Password</Label>
                      <Input id="smtp-password" type="password" placeholder="••••••••" />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="from-email">From Email</Label>
                      <Input id="from-email" placeholder="no-reply@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="from-name">From Name</Label>
                      <Input id="from-name" placeholder="ForexCRM" />
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 flex gap-2">
                  <Button>Save SMTP Settings</Button>
                  <Button variant="outline">Test Connection</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* User Management */}
        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle>User Management</CardTitle>
              <CardDescription>Configure user access and permissions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-sm text-muted-foreground">
                User management configuration coming soon. This section will allow you to manage admin users, roles, and permissions.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* API & Integration */}
        <TabsContent value="api">
          <Card>
            <CardHeader>
              <CardTitle>API & Integration</CardTitle>
              <CardDescription>Manage API access and third-party integrations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-sm text-muted-foreground">
                API & Integration configuration coming soon. This section will allow you to manage API keys, webhooks, and third-party service connections.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
      
      <Card className="mt-6">
        <CardHeader className="bg-yellow-50">
          <div className="flex items-center">
            <LifeBuoy className="mr-2 h-5 w-5 text-yellow-700" />
            <CardTitle className="text-yellow-900 text-lg">Need Help?</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <p className="text-sm text-muted-foreground mb-4">
            If you need assistance configuring these settings, our support team is here to help.
          </p>
          <div className="flex flex-col xs:flex-row gap-2">
            <Button variant="outline" className="flex items-center">
              <Mail className="mr-2 h-4 w-4" />
              Contact Support
            </Button>
            <Button variant="outline" className="flex items-center">
              <Lock className="mr-2 h-4 w-4" />
              Security Documentation
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSettingsPage;
