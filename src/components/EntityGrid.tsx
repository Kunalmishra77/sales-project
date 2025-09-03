import React, { useState, useMemo } from 'react';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ChevronDown, 
  ChevronUp, 
  MoreHorizontal, 
  Filter, 
  ArrowUpDown,
  Eye,
  Edit,
  Trash2,
  Copy,
  Download,
  RefreshCw,
  Settings,
  Columns,
  Search,
  X
} from 'lucide-react';

interface ColumnDefinition {
  key: string;
  label: string;
  type: 'text' | 'number' | 'date' | 'currency' | 'lookup' | 'picklist' | 'boolean' | 'status';
  width?: number;
  sortable?: boolean;
  filterable?: boolean;
  required?: boolean;
  format?: (value: any) => React.ReactNode;
}

interface EntityRecord {
  id: string;
  [key: string]: any;
}

interface FilterCondition {
  field: string;
  operator: 'equals' | 'contains' | 'startswith' | 'greaterthan' | 'lessthan' | 'between' | 'in' | 'notnull' | 'null';
  value: any;
  value2?: any; // For between operator
}

interface SortConfig {
  field: string;
  direction: 'asc' | 'desc';
}

interface EntityGridProps {
  entityName: string;
  columns: ColumnDefinition[];
  data: EntityRecord[];
  loading?: boolean;
  selectedIds?: string[];
  onSelectionChange?: (selectedIds: string[]) => void;
  onRowClick?: (record: EntityRecord) => void;
  onEdit?: (record: EntityRecord) => void;
  onDelete?: (record: EntityRecord) => void;
  onRefresh?: () => void;
  showActions?: boolean;
  pageSize?: number;
  totalRecords?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  customActions?: Array<{
    key: string;
    label: string;
    icon?: React.ReactNode;
    onClick: (record: EntityRecord) => void;
  }>;
}

export function EntityGrid({
  entityName,
  columns,
  data,
  loading = false,
  selectedIds = [],
  onSelectionChange,
  onRowClick,
  onEdit,
  onDelete,
  onRefresh,
  showActions = true,
  pageSize = 50,
  totalRecords,
  currentPage = 1,
  onPageChange,
  customActions = []
}: EntityGridProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [filters, setFilters] = useState<FilterCondition[]>([]);
  const [visibleColumns, setVisibleColumns] = useState<string[]>(columns.map(c => c.key));
  const [quickFilterValue, setQuickFilterValue] = useState('');

  // Sort and filter data
  const processedData = useMemo(() => {
    let filtered = data;

    // Apply quick filter
    if (quickFilterValue) {
      filtered = filtered.filter(record =>
        Object.values(record).some(value =>
          String(value).toLowerCase().includes(quickFilterValue.toLowerCase())
        )
      );
    }

    // Apply column filters
    filters.forEach(filter => {
      filtered = filtered.filter(record => {
        const value = record[filter.field];
        switch (filter.operator) {
          case 'equals':
            return value === filter.value;
          case 'contains':
            return String(value).toLowerCase().includes(String(filter.value).toLowerCase());
          case 'startswith':
            return String(value).toLowerCase().startsWith(String(filter.value).toLowerCase());
          case 'greaterthan':
            return Number(value) > Number(filter.value);
          case 'lessthan':
            return Number(value) < Number(filter.value);
          case 'between':
            return Number(value) >= Number(filter.value) && Number(value) <= Number(filter.value2);
          case 'notnull':
            return value != null && value !== '';
          case 'null':
            return value == null || value === '';
          default:
            return true;
        }
      });
    });

    // Apply sorting
    if (sortConfig) {
      filtered.sort((a, b) => {
        const aValue = a[sortConfig.field];
        const bValue = b[sortConfig.field];
        
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [data, sortConfig, filters, quickFilterValue]);

  const handleSort = (field: string) => {
    setSortConfig(current => {
      if (current?.field === field) {
        return current.direction === 'asc' 
          ? { field, direction: 'desc' }
          : null;
      }
      return { field, direction: 'asc' };
    });
  };

  const handleSelectAll = (checked: boolean) => {
    const newSelection = checked ? processedData.map(r => r.id) : [];
    onSelectionChange?.(newSelection);
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    const newSelection = checked 
      ? [...selectedIds, id]
      : selectedIds.filter(selectedId => selectedId !== id);
    onSelectionChange?.(newSelection);
  };

  const formatCellValue = (value: any, column: ColumnDefinition) => {
    if (column.format) {
      return column.format(value);
    }

    switch (column.type) {
      case 'currency':
        return new Intl.NumberFormat('en-US', { 
          style: 'currency', 
          currency: 'USD' 
        }).format(value || 0);
      case 'date':
        return value ? new Date(value).toLocaleDateString() : '';
      case 'boolean':
        return value ? 'Yes' : 'No';
      case 'status':
        return (
          <Badge variant={getStatusVariant(value)}>
            {value}
          </Badge>
        );
      default:
        return String(value || '');
    }
  };

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    const statusLower = String(status || '').toLowerCase();
    if (statusLower.includes('active') || statusLower.includes('open') || statusLower.includes('qualified')) return 'default';
    if (statusLower.includes('closed') || statusLower.includes('won') || statusLower.includes('completed')) return 'secondary';
    if (statusLower.includes('lost') || statusLower.includes('cancelled') || statusLower.includes('inactive')) return 'destructive';
    return 'outline';
  };

  const getSortIcon = (field: string) => {
    if (sortConfig?.field !== field) {
      return <ArrowUpDown className="h-3 w-3 opacity-50" />;
    }
    return sortConfig.direction === 'asc' 
      ? <ChevronUp className="h-3 w-3" />
      : <ChevronDown className="h-3 w-3" />;
  };

  const visibleColumnDefs = columns.filter(col => visibleColumns.includes(col.key));

  return (
    <div className="space-y-3">
      {/* Grid Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h3 className="text-lg font-semibold">{entityName}</h3>
          <Badge variant="outline">{processedData.length} records</Badge>
          {filters.length > 0 && (
            <Badge variant="secondary">
              {filters.length} filter{filters.length > 1 ? 's' : ''}
            </Badge>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {/* Quick Search */}
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Quick find..."
              value={quickFilterValue}
              onChange={(e) => setQuickFilterValue(e.target.value)}
              className="w-64 pl-8"
            />
            {quickFilterValue && (
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                onClick={() => setQuickFilterValue('')}
              >
                <X className="h-3 w-3" />
              </Button>
            )}
          </div>

          {/* Column Chooser */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Columns className="h-4 w-4 mr-2" />
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {columns.map(column => (
                <DropdownMenuItem
                  key={column.key}
                  onClick={() => {
                    setVisibleColumns(current =>
                      current.includes(column.key)
                        ? current.filter(key => key !== column.key)
                        : [...current, column.key]
                    );
                  }}
                >
                  <div className="flex items-center w-full">
                    <div className="mr-2 w-4 h-4 flex items-center justify-center">
                      {visibleColumns.includes(column.key) && (
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      )}
                    </div>
                    {column.label}
                  </div>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Refresh */}
          <Button variant="outline" size="sm" onClick={onRefresh}>
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Grid Table */}
      <div className="border border-border rounded-sm bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50 border-b border-border">
              <tr>
                {onSelectionChange && (
                  <th className="w-12 p-3">
                    <Checkbox
                      checked={selectedIds.length === processedData.length && processedData.length > 0}
                      indeterminate={selectedIds.length > 0 && selectedIds.length < processedData.length ? true : undefined}
                      onCheckedChange={handleSelectAll}
                    />
                  </th>
                )}
                {visibleColumnDefs.map(column => (
                  <th
                    key={column.key}
                    className="text-left p-3 font-semibold text-sm"
                    style={{ width: column.width }}
                  >
                    <div className="flex items-center space-x-1">
                      <span>{column.label}</span>
                      {column.sortable !== false && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-auto p-0"
                          onClick={() => handleSort(column.key)}
                        >
                          {getSortIcon(column.key)}
                        </Button>
                      )}
                    </div>
                  </th>
                ))}
                {showActions && (
                  <th className="w-12 p-3">
                    <span className="sr-only">Actions</span>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={visibleColumnDefs.length + (onSelectionChange ? 1 : 0) + (showActions ? 1 : 0)} className="p-8 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      <span>Loading...</span>
                    </div>
                  </td>
                </tr>
              ) : processedData.length === 0 ? (
                <tr>
                  <td colSpan={visibleColumnDefs.length + (onSelectionChange ? 1 : 0) + (showActions ? 1 : 0)} className="p-8 text-center text-muted-foreground">
                    No records found
                  </td>
                </tr>
              ) : (
                processedData.map(record => (
                  <tr
                    key={record.id}
                    className="border-b border-border hover:bg-muted/30 cursor-pointer"
                    onClick={() => onRowClick?.(record)}
                  >
                    {onSelectionChange && (
                      <td className="p-3" onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={selectedIds.includes(record.id)}
                          onCheckedChange={(checked) => handleSelectRow(record.id, checked as boolean)}
                        />
                      </td>
                    )}
                    {visibleColumnDefs.map(column => (
                      <td key={column.key} className="p-3 text-sm">
                        {formatCellValue(record[column.key], column)}
                      </td>
                    ))}
                    {showActions && (
                      <td className="p-3" onClick={(e) => e.stopPropagation()}>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onRowClick?.(record)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            {onEdit && (
                              <DropdownMenuItem onClick={() => onEdit(record)}>
                                <Edit className="h-4 w-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                            )}
                            {customActions.map(action => (
                              <DropdownMenuItem
                                key={action.key}
                                onClick={() => action.onClick(record)}
                              >
                                {action.icon}
                                <span className="ml-2">{action.label}</span>
                              </DropdownMenuItem>
                            ))}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                              <Copy className="h-4 w-4 mr-2" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="h-4 w-4 mr-2" />
                              Export
                            </DropdownMenuItem>
                            {onDelete && (
                              <>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={() => onDelete(record)}
                                  className="text-destructive"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalRecords && totalRecords > pageSize && (
          <div className="border-t border-border p-3 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, totalRecords)} of {totalRecords} records
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => onPageChange?.(currentPage - 1)}
              >
                Previous
              </Button>
              <span className="text-sm">
                Page {currentPage} of {Math.ceil(totalRecords / pageSize)}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage >= Math.ceil(totalRecords / pageSize)}
                onClick={() => onPageChange?.(currentPage + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Selected Items Actions */}
      {selectedIds.length > 0 && (
        <div className="bg-primary text-primary-foreground p-3 rounded-sm flex items-center justify-between">
          <span className="text-sm font-medium">
            {selectedIds.length} item{selectedIds.length > 1 ? 's' : ''} selected
          </span>
          <div className="flex items-center space-x-2">
            <Button variant="secondary" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Selected
            </Button>
            <Button variant="secondary" size="sm">
              <Trash2 className="h-4 w-4 mr-2" />
              Delete Selected
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-primary-foreground hover:bg-primary-foreground/20"
              onClick={() => onSelectionChange?.([])}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}