import React from 'react';
import { EntityGrid } from '../EntityGrid';
import { EntityForm } from '../EntityForm';
import { CommandBar } from '../CommandBar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { 
  Building, 
  Users, 
  Target, 
  DollarSign, 
  TrendingUp, 
  Calendar,
  Plus,
  RefreshCw,
  Download,
  Filter,
  BarChart3
} from 'lucide-react';

// This is an example of how to create pluggable modules for the D365 platform
// Each module can define its own entities, views, forms, and business logic

interface SalesModuleProps {
  currentView: 'dashboard' | 'accounts' | 'contacts' | 'opportunities' | 'form';
  selectedEntity?: any;
  onViewChange: (view: string) => void;
  onEntitySelect: (entity: any) => void;
}

export function SalesModule({ 
  currentView, 
  selectedEntity, 
  onViewChange, 
  onEntitySelect 
}: SalesModuleProps) {

  // Sample data - in a real implementation, this would come from APIs
  const dashboardData = {
    metrics: [
      { label: 'Total Revenue', value: '$2.4M', change: '+12%', icon: <DollarSign className="h-6 w-6" />, color: 'text-green-600' },
      { label: 'Active Accounts', value: '247', change: '+8', icon: <Building className="h-6 w-6" />, color: 'text-blue-600' },
      { label: 'Open Opportunities', value: '89', change: '+15', icon: <Target className="h-6 w-6" />, color: 'text-purple-600' },
      { label: 'Conversion Rate', value: '34%', change: '+2%', icon: <TrendingUp className="h-6 w-6" />, color: 'text-orange-600' },
    ],
    recentActivities: [
      { id: '1', type: 'opportunity', description: 'New opportunity created for Contoso Corp', time: '2 hours ago' },
      { id: '2', type: 'meeting', description: 'Meeting scheduled with Fabrikam Industries', time: '4 hours ago' },
      { id: '3', type: 'account', description: 'Account updated for Adventure Works', time: '1 day ago' },
    ]
  };

  const accountsData = [
    {
      id: '1',
      name: 'Contoso Corporation',
      accountnumber: 'ACC-001',
      primarycontact: { name: 'John Smith' },
      telephone1: '+1 555-0123',
      address1_city: 'Seattle',
      statuscode: 'Active',
      revenue: 1250000,
    },
    {
      id: '2',
      name: 'Fabrikam Industries',
      accountnumber: 'ACC-002',
      primarycontact: { name: 'Sarah Johnson' },
      telephone1: '+1 555-0456',
      address1_city: 'New York',
      statuscode: 'Active',
      revenue: 2500000,
    }
  ];

  const accountColumns = [
    { key: 'name', label: 'Account Name', type: 'text' as const, sortable: true, width: 200 },
    { key: 'accountnumber', label: 'Account Number', type: 'text' as const, width: 120 },
    { key: 'primarycontact', label: 'Primary Contact', type: 'lookup' as const, width: 150 },
    { key: 'telephone1', label: 'Phone', type: 'text' as const, width: 120 },
    { key: 'address1_city', label: 'City', type: 'text' as const, width: 100 },
    { key: 'statuscode', label: 'Status', type: 'status' as const, width: 80 },
    { key: 'revenue', label: 'Revenue', type: 'currency' as const, width: 120 },
  ];

  const accountFormFields = [
    { name: 'name', label: 'Account Name', type: 'text' as const, required: true, section: 'general' },
    { name: 'accountnumber', label: 'Account Number', type: 'text' as const, section: 'general' },
    { name: 'websiteurl', label: 'Website', type: 'url' as const, section: 'general' },
    { name: 'telephone1', label: 'Main Phone', type: 'phone' as const, section: 'contact' },
    { name: 'emailaddress1', label: 'Email', type: 'email' as const, section: 'contact' },
    { name: 'address1_city', label: 'City', type: 'text' as const, section: 'address' },
    { name: 'revenue', label: 'Annual Revenue', type: 'currency' as const, section: 'details' },
  ];

  const accountFormSections = [
    { key: 'general', title: 'General Information' },
    { key: 'contact', title: 'Contact Information' },
    { key: 'address', title: 'Address' },
    { key: 'details', title: 'Company Details' },
  ];

  const renderDashboard = () => (
    <>
      <CommandBar
        title="Sales Dashboard"
        primaryActions={[
          { key: 'refresh', label: 'Refresh', icon: <RefreshCw className="h-4 w-4" />, onClick: () => console.log('Refresh') }
        ]}
        secondaryActions={[
          { key: 'export', label: 'Export', icon: <Download className="h-4 w-4" />, onClick: () => console.log('Export') }
        ]}
      />
      <div className="p-6 space-y-6">
        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dashboardData.metrics.map((metric, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.label}</p>
                    <p className="text-2xl font-bold">{metric.value}</p>
                    <p className={`text-sm ${metric.color}`}>{metric.change} from last month</p>
                  </div>
                  <div className={metric.color}>
                    {metric.icon}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts and Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Sales Pipeline
              </CardTitle>
              <CardDescription>Revenue opportunities by stage</CardDescription>
            </CardHeader>
            <CardContent className="h-64 flex items-center justify-center text-muted-foreground">
              Pipeline chart would go here (integrate with recharts)
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="h-5 w-5 mr-2" />
                Recent Activities
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dashboardData.recentActivities.map(activity => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm">{activity.description}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => onViewChange('accounts')}>
            <CardContent className="pt-6 text-center">
              <Building className="h-8 w-8 mx-auto mb-2 text-primary" />
              <h3 className="font-medium">Manage Accounts</h3>
              <p className="text-sm text-muted-foreground">View and manage customer accounts</p>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => onViewChange('contacts')}>
            <CardContent className="pt-6 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
              <h3 className="font-medium">Manage Contacts</h3>
              <p className="text-sm text-muted-foreground">View and manage contact information</p>
            </CardContent>
          </Card>
          
          <Card className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => onViewChange('opportunities')}>
            <CardContent className="pt-6 text-center">
              <Target className="h-8 w-8 mx-auto mb-2 text-primary" />
              <h3 className="font-medium">Manage Opportunities</h3>
              <p className="text-sm text-muted-foreground">Track sales opportunities</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );

  const renderAccountsGrid = () => (
    <>
      <CommandBar
        title="Accounts"
        primaryActions={[
          { key: 'new', label: 'New Account', icon: <Plus className="h-4 w-4" />, variant: 'primary', onClick: () => onViewChange('form') }
        ]}
        secondaryActions={[
          { key: 'refresh', label: 'Refresh', icon: <RefreshCw className="h-4 w-4" /> },
          { key: 'export', label: 'Export', icon: <Download className="h-4 w-4" /> }
        ]}
        showSearch={true}
        showFilter={true}
      />
      <div className="p-6">
        <EntityGrid
          entityName="Accounts"
          columns={accountColumns}
          data={accountsData}
          onRowClick={onEntitySelect}
          onEdit={onEntitySelect}
          selectedIds={[]}
          onSelectionChange={() => {}}
          totalRecords={accountsData.length}
        />
      </div>
    </>
  );

  const renderAccountForm = () => (
    <>
      <CommandBar
        title="Account Details"
        primaryActions={[
          { key: 'save', label: 'Save', icon: <RefreshCw className="h-4 w-4" />, variant: 'primary' }
        ]}
        secondaryActions={[
          { key: 'delete', label: 'Delete', icon: <RefreshCw className="h-4 w-4" /> }
        ]}
      />
      <div className="p-6">
        <EntityForm
          entityName="Account"
          entityId={selectedEntity?.id}
          data={selectedEntity || {}}
          fields={accountFormFields}
          sections={accountFormSections}
          isEditing={!selectedEntity?.id}
          onSave={(data) => console.log('Save account:', data)}
          onCancel={() => onViewChange('accounts')}
          relatedEntities={[
            { name: 'contacts', label: 'Contacts', count: 5, icon: <Users className="h-4 w-4" />, onClick: () => {} },
            { name: 'opportunities', label: 'Opportunities', count: 3, icon: <Target className="h-4 w-4" />, onClick: () => {} },
          ]}
        />
      </div>
    </>
  );

  // Render appropriate view based on currentView
  switch (currentView) {
    case 'dashboard':
      return renderDashboard();
    case 'accounts':
      return renderAccountsGrid();
    case 'form':
      return renderAccountForm();
    default:
      return renderDashboard();
  }
}

// Export module configuration for the platform
export const SalesModuleConfig = {
  id: 'sales',
  name: 'Sales',
  description: 'Comprehensive sales management and CRM functionality',
  version: '1.0.0',
  author: 'D365 Platform',
  entities: ['accounts', 'contacts', 'opportunities', 'leads'],
  views: ['dashboard', 'grid', 'form'],
  permissions: ['read', 'write', 'delete', 'export'],
  dependencies: [],
  component: SalesModule
};