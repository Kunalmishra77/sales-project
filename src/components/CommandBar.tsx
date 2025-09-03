import React from 'react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { 
  Plus, 
  Download, 
  Upload, 
  RefreshCw, 
  Share2, 
  MoreHorizontal,
  Filter,
  Search,
  Settings,
  ChevronDown,
  Save,
  Edit,
  Trash2,
  Copy,
  Mail
} from 'lucide-react';

interface CommandAction {
  key: string;
  label: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  onClick?: () => void;
}

interface CommandBarProps {
  title?: string;
  actions?: CommandAction[];
  primaryActions?: CommandAction[];
  secondaryActions?: CommandAction[];
  contextualActions?: CommandAction[];
  showSearch?: boolean;
  showFilter?: boolean;
  onSearch?: (query: string) => void;
  onFilter?: () => void;
}

export function CommandBar({
  title,
  actions = [],
  primaryActions = [],
  secondaryActions = [],
  contextualActions = [],
  showSearch = false,
  showFilter = false,
  onSearch,
  onFilter
}: CommandBarProps) {
  // Default actions for different contexts
  const defaultActions: CommandAction[] = [
    { key: 'new', label: 'New', icon: <Plus className="h-4 w-4" />, variant: 'primary' },
    { key: 'refresh', label: 'Refresh', icon: <RefreshCw className="h-4 w-4" />, variant: 'ghost' },
    { key: 'export', label: 'Export', icon: <Download className="h-4 w-4" />, variant: 'ghost' },
    { key: 'import', label: 'Import', icon: <Upload className="h-4 w-4" />, variant: 'ghost' },
  ];

  const allActions = actions.length > 0 ? actions : defaultActions;

  return (
    <div className="h-12 bg-background border-b border-border px-4 flex items-center justify-between sticky top-0 z-10">
      {/* Left Section - Title and Primary Actions */}
      <div className="flex items-center space-x-2">
        {title && (
          <>
            <h2 className="text-base font-semibold text-foreground">{title}</h2>
            <Separator orientation="vertical" className="h-6" />
          </>
        )}
        
        {/* Primary Actions */}
        <div className="flex items-center space-x-1">
          {primaryActions.length > 0 
            ? primaryActions.map((action) => (
                <Button
                  key={action.key}
                  variant={action.variant === 'primary' ? 'default' : action.variant || 'ghost'}
                  size="sm"
                  disabled={action.disabled}
                  onClick={action.onClick}
                  className={action.variant === 'primary' ? 'bg-primary hover:bg-primary/90' : ''}
                >
                  {action.icon}
                  <span className="ml-1.5">{action.label}</span>
                </Button>
              ))
            : allActions.slice(0, 2).map((action) => (
                <Button
                  key={action.key}
                  variant={action.variant === 'primary' ? 'default' : action.variant || 'ghost'}
                  size="sm"
                  disabled={action.disabled}
                  onClick={action.onClick}
                  className={action.variant === 'primary' ? 'bg-primary hover:bg-primary/90' : ''}
                >
                  {action.icon}
                  <span className="ml-1.5">{action.label}</span>
                </Button>
              ))
          }
        </div>

        {(secondaryActions.length > 0 || allActions.length > 2) && (
          <>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center space-x-1">
              {secondaryActions.length > 0 
                ? secondaryActions.map((action) => (
                    <Button
                      key={action.key}
                      variant={action.variant || 'ghost'}
                      size="sm"
                      disabled={action.disabled}
                      onClick={action.onClick}
                    >
                      {action.icon}
                      <span className="ml-1.5">{action.label}</span>
                    </Button>
                  ))
                : allActions.slice(2, 4).map((action) => (
                    <Button
                      key={action.key}
                      variant={action.variant || 'ghost'}
                      size="sm"
                      disabled={action.disabled}
                      onClick={action.onClick}
                    >
                      {action.icon}
                      <span className="ml-1.5">{action.label}</span>
                    </Button>
                  ))
              }
            </div>
          </>
        )}

        {/* More Actions Dropdown */}
        {(allActions.length > 4 || contextualActions.length > 0) && (
          <>
            <Separator orientation="vertical" className="h-6" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="h-4 w-4" />
                  <ChevronDown className="h-3 w-3 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-48">
                {allActions.slice(4).map((action) => (
                  <DropdownMenuItem
                    key={action.key}
                    disabled={action.disabled}
                    onClick={action.onClick}
                  >
                    {action.icon}
                    <span className="ml-2">{action.label}</span>
                  </DropdownMenuItem>
                ))}
                {contextualActions.map((action) => (
                  <DropdownMenuItem
                    key={action.key}
                    disabled={action.disabled}
                    onClick={action.onClick}
                  >
                    {action.icon}
                    <span className="ml-2">{action.label}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        )}
      </div>

      {/* Right Section - Search and Filter */}
      <div className="flex items-center space-x-2">
        {showFilter && (
          <Button variant="ghost" size="sm" onClick={onFilter}>
            <Filter className="h-4 w-4" />
            <span className="ml-1.5 hidden sm:inline">Filter</span>
          </Button>
        )}
        
        {showSearch && (
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="w-64 h-8 pl-8 pr-3 text-sm bg-background border border-input-border rounded-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              onChange={(e) => onSearch?.(e.target.value)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Predefined command bar configurations for different contexts
export const CommandBarConfigs = {
  // List/Grid View Commands
  list: {
    primaryActions: [
      { key: 'new', label: 'New', icon: <Plus className="h-4 w-4" />, variant: 'primary' as const },
    ],
    secondaryActions: [
      { key: 'refresh', label: 'Refresh', icon: <RefreshCw className="h-4 w-4" /> },
      { key: 'export', label: 'Export', icon: <Download className="h-4 w-4" /> },
      { key: 'import', label: 'Import', icon: <Upload className="h-4 w-4" /> },
    ],
    showSearch: true,
    showFilter: true,
  },
  
  // Form View Commands
  form: {
    primaryActions: [
      { key: 'save', label: 'Save', icon: <Save className="h-4 w-4" />, variant: 'primary' as const },
    ],
    secondaryActions: [
      { key: 'edit', label: 'Edit', icon: <Edit className="h-4 w-4" /> },
      { key: 'delete', label: 'Delete', icon: <Trash2 className="h-4 w-4" /> },
      { key: 'copy', label: 'Copy', icon: <Copy className="h-4 w-4" /> },
    ],
    contextualActions: [
      { key: 'email', label: 'Send Email', icon: <Mail className="h-4 w-4" /> },
      { key: 'share', label: 'Share', icon: <Share2 className="h-4 w-4" /> },
    ],
  },
  
  // Dashboard Commands
  dashboard: {
    primaryActions: [
      { key: 'refresh', label: 'Refresh', icon: <RefreshCw className="h-4 w-4" /> },
    ],
    secondaryActions: [
      { key: 'export', label: 'Export', icon: <Download className="h-4 w-4" /> },
      { key: 'settings', label: 'Settings', icon: <Settings className="h-4 w-4" /> },
    ],
  },
};