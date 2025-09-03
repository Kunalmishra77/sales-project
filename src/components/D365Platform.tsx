import React, { useState } from 'react';
import { D365Navigation, defaultD365Areas } from './D365Navigation';
import { CommandBar, CommandBarConfigs } from './CommandBar';
import { EntityGrid } from './EntityGrid';
import { EntityForm } from './EntityForm';
import { LawFirmDashboard } from './LawFirmDashboard';
import { ReportsModule } from './ReportsModule';
import { AllReportsPage } from './AllReportsPage';
import { OutstandingInvoicesPage } from './OutstandingInvoicesPage';
import { SettingsModule } from './SettingsModule';
import sampleData from '../data/sampleData';
import { 
  Users, 
  Building, 
  Target, 
  User, 
  Calendar, 
  MessageSquare,
  TrendingUp,
  BarChart3,
  DollarSign,
  FileText,
  Phone,
  Mail,
  MapPin,
  Globe,
  Briefcase,
  Clock,
  Receipt,
  Scale,
  CreditCard
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface D365PlatformProps {
  user: User;
  onLogout: () => void;
  modules?: any; // Pluggable modules
}

// Transform sample data for D365-style entities
const transformClientsToAccounts = () => {
  return sampleData.clients.map(client => ({
    id: client.id,
    name: client.name,
    accountnumber: client.id.toUpperCase(),
    primarycontact: { name: client.contactPerson },
    telephone1: client.phone,
    emailaddress1: client.email,
    websiteurl: '',
    address1_city: client.city,
    address1_stateorprovince: client.state,
    statuscode: client.status === 'active' ? 'Active' : client.status === 'overdue' ? 'Overdue' : 'Inactive',
    revenue: client.totalBilled,
    numberofemployees: 0,
    industrycode: client.industry,
    createdon: client.createdDate,
    modifiedon: client.lastInvoice,
    openBalance: client.openBalance,
    retainerBalance: client.retainerBalance,
    matterCount: client.matterCount,
    invoiceCount: client.invoiceCount
  }));
};

const transformMattersToOpportunities = () => {
  return sampleData.matters.map(matter => ({
    id: matter.id,
    name: matter.title,
    customerid: { name: matter.clientName },
    estimatedvalue: matter.estimatedValue,
    actualvalue: matter.actualValue,
    closeprobability: matter.status === 'active' ? 75 : matter.status === 'closed' ? 100 : 50,
    estimatedclosedate: matter.nextDeadline || '2024-06-30',
    salesstage: matter.status === 'active' ? 'In Progress' : matter.status === 'closed' ? 'Closed' : 'On Hold',
    statuscode: matter.status === 'active' ? 'Open' : matter.status === 'closed' ? 'Won' : 'On Hold',
    createdon: matter.openDate,
    practicearea: matter.practiceArea,
    responsibleattorney: matter.responsibleAttorney,
    billingtype: matter.billingType,
    totalhours: matter.totalHours,
    totalexpenses: matter.totalExpenses
  }));
};

const transformInvoicesToRevenue = () => {
  return sampleData.invoices.map(invoice => ({
    id: invoice.id,
    invoicenumber: invoice.invoiceNumber,
    customername: invoice.clientName,
    invoicedate: invoice.invoiceDate,
    duedate: invoice.dueDate,
    totalamount: invoice.totalAmount,
    paidamount: invoice.paidAmount,
    balance: invoice.balance,
    statuscode: invoice.status === 'paid' ? 'Paid' : invoice.status === 'overdue' ? 'Overdue' : 'Open',
    paymentterms: invoice.paymentTerms,
    billingperiod: invoice.billingPeriod,
    mattername: invoice.matterTitle || '',
    reminderssent: invoice.remindersSent
  }));
};

// Entity configurations for law firm management
const entityConfigs = {
  clients: {
    name: 'Clients',
    singularName: 'Client',
    icon: <Building className="h-4 w-4" />,
    columns: [
      { key: 'name', label: 'Client Name', type: 'text' as const, sortable: true, width: 200 },
      { key: 'primarycontact', label: 'Primary Contact', type: 'lookup' as const, width: 150 },
      { key: 'telephone1', label: 'Phone', type: 'text' as const, width: 120 },
      { key: 'address1_city', label: 'City', type: 'text' as const, width: 100 },
      { key: 'statuscode', label: 'Status', type: 'status' as const, width: 80 },
      { key: 'openBalance', label: 'Open Balance', type: 'currency' as const, width: 120 },
      { key: 'matterCount', label: 'Matters', type: 'text' as const, width: 80 },
    ],
    formFields: [
      { name: 'name', label: 'Client Name', type: 'text' as const, required: true, section: 'general' },
      { name: 'primarycontact', label: 'Primary Contact', type: 'text' as const, section: 'general' },
      { name: 'industrycode', label: 'Industry', type: 'select' as const, section: 'general',
        options: [
          { value: 'Technology', label: 'Technology' },
          { value: 'Healthcare', label: 'Healthcare' },
          { value: 'Manufacturing', label: 'Manufacturing' },
          { value: 'Financial Services', label: 'Financial Services' },
          { value: 'Real Estate', label: 'Real Estate' },
        ]
      },
      { name: 'telephone1', label: 'Phone', type: 'phone' as const, section: 'contact' },
      { name: 'emailaddress1', label: 'Email', type: 'email' as const, section: 'contact' },
      { name: 'address1_city', label: 'City', type: 'text' as const, section: 'address' },
      { name: 'address1_stateorprovince', label: 'State/Province', type: 'text' as const, section: 'address' },
      { name: 'retainerBalance', label: 'Retainer Balance', type: 'currency' as const, section: 'billing' },
      { name: 'openBalance', label: 'Open Balance', type: 'currency' as const, section: 'billing' },
    ],
    formSections: [
      { key: 'general', title: 'General Information' },
      { key: 'contact', title: 'Contact Information' },
      { key: 'address', title: 'Address' },
      { key: 'billing', title: 'Billing Information' },
    ],
    data: transformClientsToAccounts()
  },
  matters: {
    name: 'Matters',
    singularName: 'Matter',
    icon: <Briefcase className="h-4 w-4" />,
    columns: [
      { key: 'name', label: 'Matter Title', type: 'text' as const, sortable: true, width: 200 },
      { key: 'customerid', label: 'Client', type: 'lookup' as const, width: 150 },
      { key: 'practicearea', label: 'Practice Area', type: 'text' as const, width: 130 },
      { key: 'responsibleattorney', label: 'Attorney', type: 'text' as const, width: 120 },
      { key: 'statuscode', label: 'Status', type: 'status' as const, width: 80 },
      { key: 'estimatedvalue', label: 'Est. Value', type: 'currency' as const, width: 120 },
      { key: 'totalhours', label: 'Hours', type: 'text' as const, width: 80 },
    ],
    formFields: [
      { name: 'name', label: 'Matter Title', type: 'text' as const, required: true, section: 'general' },
      { name: 'customerid', label: 'Client', type: 'lookup' as const, required: true, section: 'general' },
      { name: 'practicearea', label: 'Practice Area', type: 'select' as const, section: 'general',
        options: [
          { value: 'Corporate Law', label: 'Corporate Law' },
          { value: 'Litigation', label: 'Litigation' },
          { value: 'Intellectual Property', label: 'Intellectual Property' },
          { value: 'Employment Law', label: 'Employment Law' },
          { value: 'Real Estate', label: 'Real Estate' },
          { value: 'Tax Law', label: 'Tax Law' },
        ]
      },
      { name: 'responsibleattorney', label: 'Responsible Attorney', type: 'select' as const, section: 'team',
        options: [
          { value: 'Jennifer Walsh', label: 'Jennifer Walsh' },
          { value: 'Michael Chen', label: 'Michael Chen' },
          { value: 'Sarah Martinez', label: 'Sarah Martinez' },
          { value: 'Robert Taylor', label: 'Robert Taylor' },
          { value: 'Lisa Zhang', label: 'Lisa Zhang' },
        ]
      },
      { name: 'billingtype', label: 'Billing Type', type: 'select' as const, section: 'billing',
        options: [
          { value: 'hourly', label: 'Hourly' },
          { value: 'fixed', label: 'Fixed Fee' },
          { value: 'contingency', label: 'Contingency' },
          { value: 'retainer', label: 'Retainer' },
        ]
      },
      { name: 'estimatedvalue', label: 'Estimated Value', type: 'currency' as const, section: 'billing' },
    ],
    formSections: [
      { key: 'general', title: 'General Information' },
      { key: 'team', title: 'Team Assignment' },
      { key: 'billing', title: 'Billing Information' },
    ],
    data: transformMattersToOpportunities()
  },
  invoices: {
    name: 'Invoices',
    singularName: 'Invoice',
    icon: <FileText className="h-4 w-4" />,
    columns: [
      { key: 'invoicenumber', label: 'Invoice #', type: 'text' as const, sortable: true, width: 120 },
      { key: 'customername', label: 'Client', type: 'text' as const, width: 150 },
      { key: 'invoicedate', label: 'Invoice Date', type: 'date' as const, width: 110 },
      { key: 'duedate', label: 'Due Date', type: 'date' as const, width: 110 },
      { key: 'totalamount', label: 'Total Amount', type: 'currency' as const, width: 120 },
      { key: 'balance', label: 'Balance', type: 'currency' as const, width: 120 },
      { key: 'statuscode', label: 'Status', type: 'status' as const, width: 80 },
    ],
    formFields: [
      { name: 'invoicenumber', label: 'Invoice Number', type: 'text' as const, required: true, section: 'general' },
      { name: 'customername', label: 'Client', type: 'lookup' as const, required: true, section: 'general' },
      { name: 'mattername', label: 'Matter', type: 'lookup' as const, section: 'general' },
      { name: 'invoicedate', label: 'Invoice Date', type: 'date' as const, section: 'billing' },
      { name: 'duedate', label: 'Due Date', type: 'date' as const, section: 'billing' },
      { name: 'totalamount', label: 'Total Amount', type: 'currency' as const, section: 'billing' },
      { name: 'paymentterms', label: 'Payment Terms', type: 'select' as const, section: 'billing',
        options: [
          { value: 'Net 15', label: 'Net 15' },
          { value: 'Net 30', label: 'Net 30' },
          { value: 'Net 45', label: 'Net 45' },
          { value: 'Due on Receipt', label: 'Due on Receipt' },
        ]
      },
    ],
    formSections: [
      { key: 'general', title: 'General Information' },
      { key: 'billing', title: 'Billing Details' },
    ],
    data: transformInvoicesToRevenue()
  },
  timeentries: {
    name: 'Time Entries',
    singularName: 'Time Entry',
    icon: <Clock className="h-4 w-4" />,
    columns: [
      { key: 'date', label: 'Date', type: 'date' as const, sortable: true, width: 100 },
      { key: 'attorney', label: 'Attorney', type: 'text' as const, width: 120 },
      { key: 'clientname', label: 'Client', type: 'text' as const, width: 150 },
      { key: 'mattertitle', label: 'Matter', type: 'text' as const, width: 150 },
      { key: 'hours', label: 'Hours', type: 'text' as const, width: 80 },
      { key: 'rate', label: 'Rate', type: 'currency' as const, width: 100 },
      { key: 'amount', label: 'Amount', type: 'currency' as const, width: 120 },
      { key: 'status', label: 'Status', type: 'status' as const, width: 80 },
    ],
    formFields: [
      { name: 'date', label: 'Date', type: 'date' as const, required: true, section: 'general' },
      { name: 'attorney', label: 'Attorney', type: 'select' as const, required: true, section: 'general' },
      { name: 'clientname', label: 'Client', type: 'lookup' as const, required: true, section: 'general' },
      { name: 'mattertitle', label: 'Matter', type: 'lookup' as const, section: 'general' },
      { name: 'hours', label: 'Hours', type: 'text' as const, section: 'time' },
      { name: 'rate', label: 'Hourly Rate', type: 'currency' as const, section: 'time' },
      { name: 'description', label: 'Description', type: 'textarea' as const, section: 'details' },
      { name: 'taskcode', label: 'Task Code', type: 'text' as const, section: 'details' },
    ],
    formSections: [
      { key: 'general', title: 'General Information' },
      { key: 'time', title: 'Time Details' },
      { key: 'details', title: 'Task Details' },
    ],
    data: sampleData.timeEntries
  },
  expenses: {
    name: 'Expenses',
    singularName: 'Expense',
    icon: <Receipt className="h-4 w-4" />,
    columns: [
      { key: 'date', label: 'Date', type: 'date' as const, sortable: true, width: 100 },
      { key: 'attorney', label: 'Attorney', type: 'text' as const, width: 120 },
      { key: 'clientName', label: 'Client', type: 'text' as const, width: 150 },
      { key: 'matterTitle', label: 'Matter', type: 'text' as const, width: 150 },
      { key: 'category', label: 'Category', type: 'text' as const, width: 120 },
      { key: 'amount', label: 'Amount', type: 'currency' as const, width: 120 },
      { key: 'status', label: 'Status', type: 'status' as const, width: 80 },
    ],
    formFields: [
      { name: 'date', label: 'Date', type: 'date' as const, required: true, section: 'general' },
      { name: 'attorney', label: 'Attorney', type: 'select' as const, required: true, section: 'general' },
      { name: 'clientName', label: 'Client', type: 'lookup' as const, required: true, section: 'general' },
      { name: 'matterTitle', label: 'Matter', type: 'lookup' as const, section: 'general' },
      { name: 'category', label: 'Category', type: 'select' as const, section: 'expense',
        options: [
          { value: 'Travel', label: 'Travel' },
          { value: 'Meals', label: 'Meals' },
          { value: 'Filing Fees', label: 'Filing Fees' },
          { value: 'Expert Fees', label: 'Expert Fees' },
          { value: 'Court Costs', label: 'Court Costs' },
          { value: 'Document Production', label: 'Document Production' },
        ]
      },
      { name: 'amount', label: 'Amount', type: 'currency' as const, section: 'expense' },
      { name: 'description', label: 'Description', type: 'textarea' as const, section: 'details' },
      { name: 'vendor', label: 'Vendor', type: 'text' as const, section: 'details' },
    ],
    formSections: [
      { key: 'general', title: 'General Information' },
      { key: 'expense', title: 'Expense Details' },
      { key: 'details', title: 'Additional Details' },
    ],
    data: sampleData.expenses
  },
  attorneys: {
    name: 'Attorneys',
    singularName: 'Attorney',
    icon: <Scale className="h-4 w-4" />,
    columns: [
      { key: 'name', label: 'Name', type: 'text' as const, sortable: true, width: 150 },
      { key: 'title', label: 'Title', type: 'text' as const, width: 120 },
      { key: 'department', label: 'Department', type: 'text' as const, width: 130 },
      { key: 'email', label: 'Email', type: 'text' as const, width: 180 },
      { key: 'hourlyRate', label: 'Rate', type: 'currency' as const, width: 100 },
      { key: 'realization', label: 'Realization', type: 'text' as const, width: 100 },
      { key: 'status', label: 'Status', type: 'status' as const, width: 80 },
    ],
    formFields: [
      { name: 'name', label: 'Full Name', type: 'text' as const, required: true, section: 'general' },
      { name: 'title', label: 'Title', type: 'text' as const, section: 'general' },
      { name: 'department', label: 'Department', type: 'text' as const, section: 'general' },
      { name: 'email', label: 'Email', type: 'email' as const, section: 'contact' },
      { name: 'phone', label: 'Phone', type: 'phone' as const, section: 'contact' },
      { name: 'hourlyRate', label: 'Hourly Rate', type: 'currency' as const, section: 'billing' },
      { name: 'targetHours', label: 'Target Hours', type: 'text' as const, section: 'billing' },
      { name: 'barNumber', label: 'Bar Number', type: 'text' as const, section: 'professional' },
      { name: 'location', label: 'Location', type: 'text' as const, section: 'professional' },
    ],
    formSections: [
      { key: 'general', title: 'General Information' },
      { key: 'contact', title: 'Contact Information' },
      { key: 'billing', title: 'Billing Information' },
      { key: 'professional', title: 'Professional Details' },
    ],
    data: sampleData.attorneys
  }
};

export function D365Platform({ user, onLogout, modules }: D365PlatformProps) {
  const [currentArea, setCurrentArea] = useState('clients');
  const [currentModule, setCurrentModule] = useState('dashboard');
  const [currentView, setCurrentView] = useState<'grid' | 'form' | 'module'>('grid');
  const [currentPage, setCurrentPage] = useState<string | null>(null);
  const [selectedEntity, setSelectedEntity] = useState<string | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [navigationCollapsed, setNavigationCollapsed] = useState(false);

  const handleAreaChange = (areaId: string) => {
    setCurrentArea(areaId);
    // Reset to first module in new area
    const area = defaultD365Areas.find(a => a.id === areaId);
    if (area?.modules.length) {
      setCurrentModule(area.modules[0].id);
    }
    setCurrentView('grid');
    setCurrentPage(null);
    setSelectedEntity(null);
    setSelectedRecord(null);
  };

  const handleModuleChange = (moduleId: string) => {
    setCurrentModule(moduleId);
    setCurrentPage(null);
    
    // Map modules to entities or specialized views for law firm management
    const entityMap: { [key: string]: string } = {
      'clients': 'clients',
      'matters': 'matters',
      'invoices': 'invoices',
      'timeentries': 'timeentries',
      'expenses': 'expenses',
      'attorneys': 'attorneys',
      'billing': 'invoices'
    };

    // Handle specialized modules
    if (moduleId === 'reports' || moduleId === 'analytics') {
      setCurrentView('module');
      setSelectedEntity(null);
    } else if (moduleId === 'firm-settings' || moduleId === 'user-management' || moduleId === 'integrations' || 
               moduleId === 'documents' || moduleId === 'calendar' || moduleId === 'activities') {
      setCurrentView('module');
      setSelectedEntity(null);
    } else {
      const entityName = entityMap[moduleId];
      if (entityName && entityConfigs[entityName as keyof typeof entityConfigs]) {
        setSelectedEntity(entityName);
        setCurrentView('grid');
      } else {
        setSelectedEntity(null);
        setCurrentView('grid');
      }
    }
    
    setSelectedRecord(null);
    setIsEditing(false);
  };

  const handleItemClick = (itemId: string) => {
    // Handle sub-navigation items
    console.log('Item clicked:', itemId);
    
    // Handle specific item navigation
    if (itemId === 'all-reports') {
      setCurrentPage('all-reports');
      setCurrentView('module');
    } else if (itemId === 'overdue-invoices') {
      setCurrentPage('outstanding-invoices');
      setCurrentView('module');
    } else if (itemId.includes('reports') || itemId.includes('analytics')) {
      setCurrentView('module');
    } else if (itemId.includes('clients')) {
      // Handle client-specific navigation
      setSelectedEntity('clients');
      setCurrentView('grid');
      // Could add filtering based on the specific item clicked
    } else if (itemId.includes('matters')) {
      setSelectedEntity('matters');
      setCurrentView('grid');
    } else if (itemId.includes('invoices')) {
      setSelectedEntity('invoices');
      setCurrentView('grid');
    } else {
      // For other entity-specific items, filter the current entity data
      setCurrentView('grid');
    }
  };

  const handleRecordClick = (record: any) => {
    setSelectedRecord(record);
    setCurrentView('form');
    setIsEditing(false);
  };

  const handleNewRecord = () => {
    setSelectedRecord(null);
    setCurrentView('form');
    setIsEditing(true);
  };

  const handleEditRecord = () => {
    setIsEditing(true);
  };

  const handleSaveRecord = (data: any) => {
    console.log('Saving record:', data);
    setIsEditing(false);
    // Here you would typically make an API call
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    if (!selectedRecord) {
      setCurrentView('grid');
    }
  };

  const renderDashboard = () => {
    return <LawFirmDashboard />;
  };

  const renderSpecializedModule = () => {
    // Handle specific pages
    if (currentPage === 'all-reports') {
      return <AllReportsPage onBack={() => {
        setCurrentPage(null);
        setCurrentView('module');
      }} />;
    }

    if (currentPage === 'outstanding-invoices') {
      return <OutstandingInvoicesPage onBack={() => {
        setCurrentPage(null);
        setCurrentView('grid');
        setSelectedEntity('invoices');
      }} />;
    }

    // Handle module-specific views
    switch (currentModule) {
      case 'reports':
      case 'analytics':
        return <ReportsModule onNavigate={(page) => {
          if (page === 'all-reports') {
            setCurrentPage('all-reports');
          }
        }} />;
      
      case 'firm-settings':
      case 'user-management':
      case 'integrations':
        return <SettingsModule user={{
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role.includes('Administrator') ? 'admin' : user.role.includes('Professional') ? 'billing' : 'viewer'
        }} />;
      
      case 'documents':
        return (
          <div className="p-6 space-y-6">
            <div className="text-center">
              <h2>Document Management</h2>
              <p className="text-muted-foreground">Document management system coming soon</p>
            </div>
          </div>
        );

      case 'calendar':
        return (
          <div className="p-6 space-y-6">
            <div className="text-center">
              <h2>Calendar Management</h2>
              <p className="text-muted-foreground">Calendar and scheduling system coming soon</p>
            </div>
          </div>
        );

      case 'activities':
        return (
          <div className="p-6 space-y-6">
            <div className="text-center">
              <h2>Activities</h2>
              <p className="text-muted-foreground">Activities and task management coming soon</p>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="p-6 text-center">
            <p className="text-muted-foreground">Module content for {currentModule}</p>
          </div>
        );
    }
  };

  const getModuleTitle = () => {
    if (currentPage === 'all-reports') return 'All Reports';
    if (currentPage === 'outstanding-invoices') return 'Outstanding Invoices';
    
    switch (currentModule) {
      case 'reports': return 'Reports & Analytics';
      case 'analytics': return 'Analytics Dashboard';
      case 'firm-settings': return 'Firm Settings';
      case 'user-management': return 'User Management';
      case 'integrations': return 'Integrations';
      case 'documents': return 'Document Management';
      case 'calendar': return 'Calendar Management';
      case 'activities': return 'Activities';
      default: return 'Module';
    }
  };

  const renderEntityView = () => {
    if (!selectedEntity || !entityConfigs[selectedEntity as keyof typeof entityConfigs]) {
      return (
        <div className="p-6 text-center">
          <p className="text-muted-foreground">Select an entity to view data</p>
        </div>
      );
    }

    const config = entityConfigs[selectedEntity as keyof typeof entityConfigs];

    if (currentView === 'form') {
      return (
        <div className="p-6">
          <EntityForm
            entityName={config.singularName}
            entityId={selectedRecord?.id}
            data={selectedRecord || {}}
            fields={config.formFields}
            sections={config.formSections}
            isEditing={isEditing}
            onSave={handleSaveRecord}
            onCancel={handleCancelEdit}
            onEdit={handleEditRecord}
            relatedEntities={[
              { name: 'activities', label: 'Activities', count: 5, icon: <Calendar className="h-4 w-4" />, onClick: () => {} },
              { name: 'notes', label: 'Notes', count: 3, icon: <FileText className="h-4 w-4" />, onClick: () => {} },
            ]}
          />
        </div>
      );
    }

    return (
      <div className="p-6">
        <EntityGrid
          entityName={config.name}
          columns={config.columns}
          data={config.data}
          onRowClick={handleRecordClick}
          onEdit={handleRecordClick}
          selectedIds={[]}
          onSelectionChange={() => {}}
        />
      </div>
    );
  };

  const getCommandBarConfig = () => {
    if (currentModule === 'dashboard') {
      return CommandBarConfigs.dashboard;
    } else if (currentView === 'module') {
      return {
        primaryActions: [],
        secondaryActions: [],
        views: [],
        filters: []
      };
    } else if (currentView === 'form') {
      return {
        ...CommandBarConfigs.form,
        primaryActions: [
          ...CommandBarConfigs.form.primaryActions,
          ...(isEditing ? [] : [{ key: 'new', label: 'New', icon: <Building className="h-4 w-4" />, variant: 'primary' as const, onClick: handleNewRecord }])
        ]
      };
    } else {
      return {
        ...CommandBarConfigs.list,
        primaryActions: [
          { key: 'new', label: 'New', icon: <Building className="h-4 w-4" />, variant: 'primary' as const, onClick: handleNewRecord }
        ]
      };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <D365Navigation
        user={user}
        currentArea={currentArea}
        currentModule={currentModule}
        areas={defaultD365Areas}
        onAreaChange={handleAreaChange}
        onModuleChange={handleModuleChange}
        onItemClick={handleItemClick}
        onLogout={onLogout}
        collapsed={navigationCollapsed}
        onToggleCollapse={() => setNavigationCollapsed(!navigationCollapsed)}
      />
      
      <div className={`transition-all duration-200 ${navigationCollapsed ? 'ml-12' : 'ml-60'}`}>
        <CommandBar
          title={
            currentModule === 'dashboard' ? 'Law Firm Dashboard' :
            currentView === 'module' ? getModuleTitle() :
            entityConfigs[selectedEntity as keyof typeof entityConfigs]?.name || 'Dashboard'
          }
          {...getCommandBarConfig()}
        />
        
        <main className="min-h-[calc(100vh-96px)]">
          {currentModule === 'dashboard' ? renderDashboard() : 
           currentView === 'module' ? renderSpecializedModule() : 
           renderEntityView()}
        </main>
      </div>
    </div>
  );
}