import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Building, Users, DollarSign, Bell, Shield, Plus, Edit, Trash2, Upload, Save, Mail, Phone, MapPin } from 'lucide-react';

type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'billing' | 'viewer';
};

interface SettingsModuleProps {
  user: User;
}

export function SettingsModule({ user }: SettingsModuleProps) {
  const [firmSettings, setFirmSettings] = useState({
    name: 'Johnson & Associates Law Firm',
    address: '123 Legal Street, Suite 500\nNew York, NY 10001',
    phone: '(555) 123-4567',
    email: 'info@johnsonlaw.com',
    website: 'www.johnsonlaw.com',
    taxId: '12-3456789',
    logo: null as File | null
  });

  const [billingSettings, setBillingSettings] = useState({
    defaultTaxRate: 8.25,
    paymentTerms: 30,
    lateFeeRate: 1.5,
    autoReminders: true,
    reminderDays: [7, 3, 1],
    invoicePrefix: 'INV',
    invoiceTemplate: 'modern',
    currency: 'USD'
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    overdueInvoices: true,
    paymentReceived: true,
    newClients: false,
    weeklyReports: true,
    monthlyReports: true
  });

  const teamMembers = [
    { id: '1', name: 'Sarah Johnson', email: 'sarah@johnsonlaw.com', role: 'admin', status: 'active', lastLogin: '2024-01-20' },
    { id: '2', name: 'Michael Chen', email: 'michael@johnsonlaw.com', role: 'billing', status: 'active', lastLogin: '2024-01-19' },
    { id: '3', name: 'Emily Davis', email: 'emily@johnsonlaw.com', role: 'billing', status: 'active', lastLogin: '2024-01-18' },
    { id: '4', name: 'David Wilson', email: 'david@johnsonlaw.com', role: 'viewer', status: 'inactive', lastLogin: '2024-01-10' },
  ];

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'admin': return <Badge variant="default">Admin</Badge>;
      case 'billing': return <Badge variant="secondary">Billing Staff</Badge>;
      case 'viewer': return <Badge variant="outline">Viewer</Badge>;
      default: return <Badge variant="outline">{role}</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Active</Badge>
      : <Badge variant="secondary">Inactive</Badge>;
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1>Settings</h1>
        <p className="text-muted-foreground">Manage your firm's billing system configuration</p>
      </div>

      <Tabs defaultValue="firm" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="firm" className="flex items-center space-x-2">
            <Building className="h-4 w-4" />
            <span>Firm Profile</span>
          </TabsTrigger>
          <TabsTrigger value="billing" className="flex items-center space-x-2">
            <DollarSign className="h-4 w-4" />
            <span>Billing</span>
          </TabsTrigger>
          <TabsTrigger value="team" className="flex items-center space-x-2">
            <Users className="h-4 w-4" />
            <span>Team</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center space-x-2">
            <Bell className="h-4 w-4" />
            <span>Notifications</span>
          </TabsTrigger>
        </TabsList>

        {/* Firm Profile Tab */}
        <TabsContent value="firm" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Firm Information</CardTitle>
              <CardDescription>Update your law firm's basic information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firm-name">Firm Name</Label>
                  <Input 
                    id="firm-name" 
                    value={firmSettings.name}
                    onChange={(e) => setFirmSettings(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tax-id">Tax ID</Label>
                  <Input 
                    id="tax-id" 
                    value={firmSettings.taxId}
                    onChange={(e) => setFirmSettings(prev => ({ ...prev, taxId: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea 
                  id="address" 
                  value={firmSettings.address}
                  onChange={(e) => setFirmSettings(prev => ({ ...prev, address: e.target.value }))}
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="phone" 
                      value={firmSettings.phone}
                      onChange={(e) => setFirmSettings(prev => ({ ...prev, phone: e.target.value }))}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="email" 
                      type="email"
                      value={firmSettings.email}
                      onChange={(e) => setFirmSettings(prev => ({ ...prev, email: e.target.value }))}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input 
                    id="website" 
                    value={firmSettings.website}
                    onChange={(e) => setFirmSettings(prev => ({ ...prev, website: e.target.value }))}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Firm Logo</Label>
                <div className="flex items-center space-x-4">
                  <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center">
                    <Building className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="space-y-2">
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Logo
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Recommended: 200x200px, PNG or JPG
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Billing Settings Tab */}
        <TabsContent value="billing" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Default Settings</CardTitle>
                <CardDescription>Configure default billing parameters</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tax-rate">Default Tax Rate (%)</Label>
                    <Input 
                      id="tax-rate" 
                      type="number" 
                      step="0.01"
                      value={billingSettings.defaultTaxRate}
                      onChange={(e) => setBillingSettings(prev => ({ ...prev, defaultTaxRate: parseFloat(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="payment-terms">Payment Terms (Days)</Label>
                    <Input 
                      id="payment-terms" 
                      type="number"
                      value={billingSettings.paymentTerms}
                      onChange={(e) => setBillingSettings(prev => ({ ...prev, paymentTerms: parseInt(e.target.value) }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="late-fee">Late Fee Rate (%)</Label>
                    <Input 
                      id="late-fee" 
                      type="number" 
                      step="0.1"
                      value={billingSettings.lateFeeRate}
                      onChange={(e) => setBillingSettings(prev => ({ ...prev, lateFeeRate: parseFloat(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="currency">Currency</Label>
                    <Select value={billingSettings.currency} onValueChange={(value) => setBillingSettings(prev => ({ ...prev, currency: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD - US Dollar</SelectItem>
                        <SelectItem value="EUR">EUR - Euro</SelectItem>
                        <SelectItem value="GBP">GBP - British Pound</SelectItem>
                        <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="invoice-prefix">Invoice Number Prefix</Label>
                  <Input 
                    id="invoice-prefix" 
                    value={billingSettings.invoicePrefix}
                    onChange={(e) => setBillingSettings(prev => ({ ...prev, invoicePrefix: e.target.value }))}
                    placeholder="INV"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Invoice Template</CardTitle>
                <CardDescription>Choose your invoice design</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Template Style</Label>
                  <Select value={billingSettings.invoiceTemplate} onValueChange={(value) => setBillingSettings(prev => ({ ...prev, invoiceTemplate: value }))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="modern">Modern</SelectItem>
                      <SelectItem value="classic">Classic</SelectItem>
                      <SelectItem value="minimal">Minimal</SelectItem>
                      <SelectItem value="professional">Professional</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="p-4 border rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground mb-2">Preview</p>
                  <div className="bg-white p-4 rounded border text-xs">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="font-bold">Johnson & Associates</div>
                        <div className="text-muted-foreground">123 Legal Street</div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">INVOICE</div>
                        <div>INV-2024-001</div>
                      </div>
                    </div>
                    <div className="border-t pt-2">
                      <div className="text-muted-foreground">Sample invoice content...</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Automated Reminders</CardTitle>
              <CardDescription>Configure automatic payment reminders</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Enable Automated Reminders</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically send payment reminders for overdue invoices
                  </p>
                </div>
                <Switch 
                  checked={billingSettings.autoReminders}
                  onCheckedChange={(checked) => setBillingSettings(prev => ({ ...prev, autoReminders: checked }))}
                />
              </div>

              {billingSettings.autoReminders && (
                <div className="space-y-2 pl-4 border-l-2 border-muted">
                  <Label>Reminder Schedule</Label>
                  <p className="text-sm text-muted-foreground">
                    Send reminders at: 7 days before due, 3 days before due, 1 day after due
                  </p>
                  <div className="flex space-x-2">
                    <Badge variant="outline">7 days before</Badge>
                    <Badge variant="outline">3 days before</Badge>
                    <Badge variant="outline">1 day after</Badge>
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Save Billing Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Team Management Tab */}
        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Team Members</CardTitle>
                <CardDescription>Manage user access and permissions</CardDescription>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Team Member
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {teamMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">{member.name}</TableCell>
                      <TableCell>{member.email}</TableCell>
                      <TableCell>{getRoleBadge(member.role)}</TableCell>
                      <TableCell>{getStatusBadge(member.status)}</TableCell>
                      <TableCell>{member.lastLogin}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          {member.id !== user.id && (
                            <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Role Permissions</CardTitle>
              <CardDescription>Configure what each role can access</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-blue-600" />
                      <span className="font-medium">Admin</span>
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1 pl-6">
                      <li>• Full system access</li>
                      <li>• Manage team members</li>
                      <li>• Configure settings</li>
                      <li>• View all reports</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span className="font-medium">Billing Staff</span>
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1 pl-6">
                      <li>• Create/edit invoices</li>
                      <li>• Manage clients</li>
                      <li>• View billing reports</li>
                      <li>• Process payments</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-gray-600" />
                      <span className="font-medium">Viewer</span>
                    </div>
                    <ul className="text-sm text-muted-foreground space-y-1 pl-6">
                      <li>• View dashboards</li>
                      <li>• View reports</li>
                      <li>• Export data</li>
                      <li>• Read-only access</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Email Notifications</CardTitle>
              <CardDescription>Configure when you receive email notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications via email
                    </p>
                  </div>
                  <Switch 
                    checked={notificationSettings.emailNotifications}
                    onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, emailNotifications: checked }))}
                  />
                </div>

                {notificationSettings.emailNotifications && (
                  <div className="space-y-4 pl-4 border-l-2 border-muted">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Overdue Invoices</Label>
                        <p className="text-sm text-muted-foreground">
                          When invoices become overdue
                        </p>
                      </div>
                      <Switch 
                        checked={notificationSettings.overdueInvoices}
                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, overdueInvoices: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Payment Received</Label>
                        <p className="text-sm text-muted-foreground">
                          When payments are received
                        </p>
                      </div>
                      <Switch 
                        checked={notificationSettings.paymentReceived}
                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, paymentReceived: checked }))}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>New Clients</Label>
                        <p className="text-sm text-muted-foreground">
                          When new clients are added
                        </p>
                      </div>
                      <Switch 
                        checked={notificationSettings.newClients}
                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, newClients: checked }))}
                      />
                    </div>
                  </div>
                )}
              </div>

              <Separator />

              <div className="space-y-4">
                <Label>Report Notifications</Label>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Weekly Reports</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive weekly billing summaries
                      </p>
                    </div>
                    <Switch 
                      checked={notificationSettings.weeklyReports}
                      onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, weeklyReports: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Monthly Reports</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive monthly financial reports
                      </p>
                    </div>
                    <Switch 
                      checked={notificationSettings.monthlyReports}
                      onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, monthlyReports: checked }))}
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Save className="h-4 w-4 mr-2" />
                  Save Notification Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}