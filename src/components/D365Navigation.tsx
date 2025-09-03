import React, { useState } from 'react';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  ChevronDown, 
  Menu, 
  X,
  Home,
  Users,
  FileText,
  DollarSign,
  BarChart3,
  Settings,
  Bell,
  Search,
  Grid3X3,
  User,
  LogOut,
  HelpCircle,
  Building,
  CreditCard,
  Calendar,
  MessageSquare,
  Target,
  TrendingUp,
  Database,
  Briefcase,
  Clock,
  Receipt
} from 'lucide-react';

interface NavigationArea {
  id: string;
  name: string;
  icon: React.ReactNode;
  modules: NavigationModule[];
}

interface NavigationModule {
  id: string;
  name: string;
  icon: React.ReactNode;
  badge?: string | number;
  items?: NavigationItem[];
}

interface NavigationItem {
  id: string;
  name: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
}

interface D365NavigationProps {
  user: User;
  currentArea: string;
  currentModule: string;
  areas: NavigationArea[];
  onAreaChange: (areaId: string) => void;
  onModuleChange: (moduleId: string) => void;
  onItemClick: (itemId: string) => void;
  onLogout: () => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

export function D365Navigation({
  user,
  currentArea,
  currentModule,
  areas,
  onAreaChange,
  onModuleChange,
  onItemClick,
  onLogout,
  collapsed = false,
  onToggleCollapse
}: D365NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const currentAreaData = areas.find(area => area.id === currentArea);
  const currentModuleData = currentAreaData?.modules.find(module => module.id === currentModule);

  return (
    <>
      {/* Top Header Bar */}
      <header className="h-12 bg-primary text-primary-foreground flex items-center justify-between px-4 sticky top-0 z-50">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          {/* Mobile menu toggle */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden text-primary-foreground hover:bg-primary-foreground/20"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>

          {/* Desktop hamburger */}
          <Button
            variant="ghost"
            size="sm"
            className="hidden md:flex text-primary-foreground hover:bg-primary-foreground/20"
            onClick={onToggleCollapse}
          >
            <Menu className="h-4 w-4" />
          </Button>

          {/* Area Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/20 px-3">
                {currentAreaData?.icon}
                {!collapsed && <span className="ml-2 hidden sm:inline">{currentAreaData?.name || 'Select Area'}</span>}
                <ChevronDown className="h-3 w-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {areas.map((area) => (
                <DropdownMenuItem
                  key={area.id}
                  onClick={() => onAreaChange(area.id)}
                  className={currentArea === area.id ? 'bg-accent' : ''}
                >
                  {area.icon}
                  <span className="ml-2">{area.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Separator orientation="vertical" className="h-6 bg-primary-foreground/20" />

          {/* Current Module Display */}
          {currentModuleData && (
            <div className="hidden sm:flex items-center space-x-2 text-primary-foreground">
              {currentModuleData.icon}
              <span className="text-sm font-medium">{currentModuleData.name}</span>
              {currentModuleData.badge && (
                <Badge variant="secondary" className="bg-primary-foreground/20 text-primary-foreground">
                  {currentModuleData.badge}
                </Badge>
              )}
            </div>
          )}
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-3">
          {/* Search */}
          <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/20">
            <Search className="h-4 w-4" />
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/20 relative">
            <Bell className="h-4 w-4" />
            <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-destructive text-destructive-foreground text-xs">
              3
            </Badge>
          </Button>

          {/* App Launcher */}
          <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/20">
            <Grid3X3 className="h-4 w-4" />
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="text-primary-foreground hover:bg-primary-foreground/20 p-1">
                <Avatar className="h-7 w-7">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className="text-xs bg-primary-foreground/20 text-primary-foreground">
                    {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <ChevronDown className="h-3 w-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <div className="px-3 py-2">
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <p className="text-xs text-muted-foreground mt-1">{user.role}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="h-4 w-4 mr-2" />
                My Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuItem>
                <HelpCircle className="h-4 w-4 mr-2" />
                Help & Support
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Side Navigation */}
      <div className={`fixed left-0 top-12 h-[calc(100vh-48px)] bg-sidebar border-r border-sidebar-border z-40 transition-all duration-200 ${
        collapsed ? 'w-12' : 'w-60'
      } ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        
        {/* Module Navigation */}
        <div className="p-2 space-y-1">
          {currentAreaData?.modules.map((module) => (
            <Button
              key={module.id}
              variant={currentModule === module.id ? 'secondary' : 'ghost'}
              className={`w-full justify-start h-10 ${collapsed ? 'px-2' : 'px-3'}`}
              onClick={() => {
                onModuleChange(module.id);
                setMobileMenuOpen(false);
              }}
            >
              {module.icon}
              {!collapsed && (
                <>
                  <span className="ml-3 flex-1 text-left">{module.name}</span>
                  {module.badge && (
                    <Badge variant="secondary" className="ml-2">
                      {module.badge}
                    </Badge>
                  )}
                </>
              )}
            </Button>
          ))}
        </div>

        {/* Sub-navigation for current module */}
        {!collapsed && currentModuleData?.items && (
          <>
            <Separator className="my-2" />
            <div className="px-2 pb-2">
              <p className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                {currentModuleData.name}
              </p>
              <div className="space-y-1">
                {currentModuleData.items.map((item) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className="w-full justify-start h-8 px-3 text-sm"
                    onClick={() => {
                      onItemClick(item.id);
                      setMobileMenuOpen(false);
                    }}
                  >
                    {item.icon}
                    <span className="ml-3 flex-1 text-left">{item.name}</span>
                    {item.badge && (
                      <Badge variant="outline" className="ml-2 text-xs">
                        {item.badge}
                      </Badge>
                    )}
                  </Button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden" 
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </>
  );
}

// Law firm specific navigation structure
export const defaultD365Areas: NavigationArea[] = [
  {
    id: 'clients',
    name: 'Client Management',
    icon: <Building className="h-4 w-4" />,
    modules: [
      {
        id: 'dashboard',
        name: 'Dashboard',
        icon: <Home className="h-4 w-4" />,
        items: [
          { id: 'firm-dashboard', name: 'Firm Dashboard', icon: <BarChart3 className="h-4 w-4" /> },
          { id: 'billing-dashboard', name: 'Billing Dashboard', icon: <DollarSign className="h-4 w-4" /> },
        ]
      },
      {
        id: 'clients',
        name: 'Clients',
        icon: <Building className="h-4 w-4" />,
        badge: '5',
        items: [
          { id: 'active-clients', name: 'Active Clients', badge: '4' },
          { id: 'all-clients', name: 'All Clients', badge: '5' },
          { id: 'overdue-clients', name: 'Overdue Clients', badge: '1' },
          { id: 'new-clients', name: 'New This Month' },
        ]
      },
      {
        id: 'matters',
        name: 'Matters',
        icon: <Briefcase className="h-4 w-4" />,
        badge: '5',
        items: [
          { id: 'active-matters', name: 'Active Matters', badge: '5' },
          { id: 'all-matters', name: 'All Matters', badge: '5' },
          { id: 'closed-matters', name: 'Closed Matters' },
          { id: 'high-value-matters', name: 'High Value Matters', badge: '2' },
        ]
      },
      {
        id: 'activities',
        name: 'Activities',
        icon: <Calendar className="h-4 w-4" />,
        badge: '5',
        items: [
          { id: 'my-activities', name: 'My Activities', badge: '3' },
          { id: 'all-activities', name: 'All Activities', badge: '5' },
          { id: 'upcoming-deadlines', name: 'Upcoming Deadlines', badge: '2' },
          { id: 'court-dates', name: 'Court Dates', badge: '1' },
        ]
      },
    ]
  },
  {
    id: 'billing',
    name: 'Billing & Finance',
    icon: <DollarSign className="h-4 w-4" />,
    modules: [
      {
        id: 'invoices',
        name: 'Invoices',
        icon: <FileText className="h-4 w-4" />,
        badge: '3',
        items: [
          { id: 'draft-invoices', name: 'Draft Invoices' },
          { id: 'sent-invoices', name: 'Sent Invoices', badge: '2' },
          { id: 'paid-invoices', name: 'Paid Invoices', badge: '1' },
          { id: 'overdue-invoices', name: 'Overdue Invoices', badge: '1' },
        ]
      },
      {
        id: 'timeentries',
        name: 'Time Entries',
        icon: <Calendar className="h-4 w-4" />,
        badge: '5',
        items: [
          { id: 'my-time', name: 'My Time Entries', badge: '3' },
          { id: 'unbilled-time', name: 'Unbilled Time', badge: '5' },
          { id: 'approved-time', name: 'Approved Time' },
          { id: 'time-reports', name: 'Time Reports' },
        ]
      },
      {
        id: 'expenses',
        name: 'Expenses',
        icon: <CreditCard className="h-4 w-4" />,
        badge: '3',
        items: [
          { id: 'my-expenses', name: 'My Expenses', badge: '2' },
          { id: 'unbilled-expenses', name: 'Unbilled Expenses', badge: '3' },
          { id: 'approved-expenses', name: 'Approved Expenses' },
          { id: 'expense-reports', name: 'Expense Reports' },
        ]
      },
      {
        id: 'billing',
        name: 'Billing Management',
        icon: <DollarSign className="h-4 w-4" />,
        items: [
          { id: 'prebills', name: 'Pre-bills' },
          { id: 'billing-review', name: 'Billing Review' },
          { id: 'payment-tracking', name: 'Payment Tracking' },
          { id: 'trust-accounting', name: 'Trust Accounting' },
        ]
      },
    ]
  },
  {
    id: 'practice',
    name: 'Practice Management',
    icon: <Briefcase className="h-4 w-4" />,
    modules: [
      {
        id: 'attorneys',
        name: 'Attorneys',
        icon: <Users className="h-4 w-4" />,
        badge: '5',
        items: [
          { id: 'all-attorneys', name: 'All Attorneys', badge: '5' },
          { id: 'partners', name: 'Partners', badge: '2' },
          { id: 'associates', name: 'Associates', badge: '3' },
          { id: 'attorney-performance', name: 'Performance Reports' },
        ]
      },
      {
        id: 'documents',
        name: 'Document Management',
        icon: <FileText className="h-4 w-4" />,
        items: [
          { id: 'recent-documents', name: 'Recent Documents' },
          { id: 'templates', name: 'Document Templates' },
          { id: 'client-documents', name: 'Client Documents' },
          { id: 'court-filings', name: 'Court Filings' },
        ]
      },
      {
        id: 'calendar',
        name: 'Calendar',
        icon: <Calendar className="h-4 w-4" />,
        items: [
          { id: 'my-calendar', name: 'My Calendar' },
          { id: 'firm-calendar', name: 'Firm Calendar' },
          { id: 'court-calendar', name: 'Court Calendar' },
          { id: 'deadlines', name: 'Deadlines' },
        ]
      },
    ]
  },
  {
    id: 'reports',
    name: 'Reports & Analytics',
    icon: <BarChart3 className="h-4 w-4" />,
    modules: [
      {
        id: 'reports',
        name: 'Reports',
        icon: <BarChart3 className="h-4 w-4" />,
        items: [
          { id: 'financial-reports', name: 'Financial Reports' },
          { id: 'time-reports', name: 'Time & Billing Reports' },
          { id: 'client-reports', name: 'Client Reports' },
          { id: 'matter-reports', name: 'Matter Reports' },
          { id: 'attorney-reports', name: 'Attorney Performance' },
        ]
      },
      {
        id: 'analytics',
        name: 'Analytics',
        icon: <TrendingUp className="h-4 w-4" />,
        items: [
          { id: 'revenue-analytics', name: 'Revenue Analytics' },
          { id: 'client-analytics', name: 'Client Analytics' },
          { id: 'matter-analytics', name: 'Matter Analytics' },
          { id: 'productivity-analytics', name: 'Productivity Analytics' },
        ]
      },
    ]
  },
  {
    id: 'settings',
    name: 'Settings',
    icon: <Settings className="h-4 w-4" />,
    modules: [
      {
        id: 'firm-settings',
        name: 'Firm Settings',
        icon: <Settings className="h-4 w-4" />,
        items: [
          { id: 'firm-info', name: 'Firm Information' },
          { id: 'billing-settings', name: 'Billing Settings' },
          { id: 'time-tracking', name: 'Time Tracking Settings' },
          { id: 'email-templates', name: 'Email Templates' },
        ]
      },
      {
        id: 'user-management',
        name: 'User Management',
        icon: <Users className="h-4 w-4" />,
        items: [
          { id: 'users', name: 'Users' },
          { id: 'roles', name: 'Roles & Permissions' },
          { id: 'security', name: 'Security Settings' },
          { id: 'audit-log', name: 'Audit Log' },
        ]
      },
      {
        id: 'integrations',
        name: 'Integrations',
        icon: <Grid3X3 className="h-4 w-4" />,
        items: [
          { id: 'accounting', name: 'Accounting Software' },
          { id: 'document-storage', name: 'Document Storage' },
          { id: 'email', name: 'Email Integration' },
          { id: 'court-systems', name: 'Court Systems' },
        ]
      },
    ]
  },
];