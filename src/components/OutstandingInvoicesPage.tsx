import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Search, ArrowLeft, Eye, Send, DollarSign, Download, Calendar, AlertCircle, Filter } from 'lucide-react';

interface OutstandingInvoicesPageProps {
  onBack: () => void;
}

export function OutstandingInvoicesPage({ onBack }: OutstandingInvoicesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('due-date');

  const outstandingInvoices = [
    { id: 'INV-2024-001', client: 'Acme Corporation', amount: 12500, dueDate: '2024-01-15', status: 'overdue', daysOverdue: 18, email: 'billing@acme.com' },
    { id: 'INV-2024-002', client: 'Tech Solutions Inc', amount: 8750, dueDate: '2024-01-20', status: 'due-soon', daysOverdue: -3, email: 'accounts@techsolutions.com' },
    { id: 'INV-2024-003', client: 'Global Enterprises', amount: 15200, dueDate: '2024-01-25', status: 'current', daysOverdue: -8, email: 'finance@global.com' },
    { id: 'INV-2024-004', client: 'StartUp LLC', amount: 6800, dueDate: '2024-01-30', status: 'current', daysOverdue: -13, email: 'hello@startup.com' },
    { id: 'INV-2024-007', client: 'Innovation Corp', amount: 9250, dueDate: '2024-02-05', status: 'current', daysOverdue: -18, email: 'billing@innovation.com' },
    { id: 'INV-2024-008', client: 'Metro Industries', amount: 18500, dueDate: '2024-01-12', status: 'overdue', daysOverdue: 21, email: 'accounts@metro.com' },
    { id: 'INV-2024-009', client: 'Apex Manufacturing', amount: 7200, dueDate: '2024-01-18', status: 'overdue', daysOverdue: 15, email: 'finance@apex.com' },
    { id: 'INV-2024-010', client: 'Blue Sky Consulting', amount: 11800, dueDate: '2024-01-22', status: 'due-soon', daysOverdue: -1, email: 'billing@bluesky.com' },
    { id: 'INV-2024-011', client: 'Prime Solutions', amount: 14200, dueDate: '2024-01-28', status: 'current', daysOverdue: -6, email: 'accounts@prime.com' },
    { id: 'INV-2024-012', client: 'Crystal Clear Corp', amount: 5600, dueDate: '2024-02-02', status: 'current', daysOverdue: -15, email: 'billing@crystal.com' }
  ];

  const filteredInvoices = outstandingInvoices.filter(invoice => {
    const matchesSearch = invoice.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'due-date':
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      case 'amount-high':
        return b.amount - a.amount;
      case 'amount-low':
        return a.amount - b.amount;
      case 'client':
        return a.client.localeCompare(b.client);
      default:
        return 0;
    }
  });

  const getStatusBadge = (status: string, daysOverdue: number) => {
    if (status === 'overdue') return <Badge variant="destructive">Overdue ({daysOverdue}d)</Badge>;
    if (status === 'due-soon') return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">Due Soon ({Math.abs(daysOverdue)}d)</Badge>;
    return <Badge variant="secondary">Current</Badge>;
  };

  const getPriorityColor = (status: string, daysOverdue: number) => {
    if (status === 'overdue' && daysOverdue > 30) return 'text-red-600';
    if (status === 'overdue') return 'text-orange-600';
    if (status === 'due-soon') return 'text-yellow-600';
    return '';
  };

  const totalOutstanding = filteredInvoices.reduce((sum, invoice) => sum + invoice.amount, 0);
  const overdueCount = filteredInvoices.filter(inv => inv.status === 'overdue').length;
  const dueSoonCount = filteredInvoices.filter(inv => inv.status === 'due-soon').length;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack} className="p-2">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1>Outstanding Invoices</h1>
          <p className="text-muted-foreground">Manage all invoices requiring payment</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Outstanding</p>
                <p className="text-2xl font-bold">${totalOutstanding.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Invoices</p>
                <p className="text-2xl font-bold">{filteredInvoices.length}</p>
              </div>
              <Calendar className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Overdue</p>
                <p className="text-2xl font-bold text-red-600">{overdueCount}</p>
              </div>
              <AlertCircle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Due Soon</p>
                <p className="text-2xl font-bold text-orange-600">{dueSoonCount}</p>
              </div>
              <Calendar className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by invoice number or client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Invoices</SelectItem>
                <SelectItem value="overdue">Overdue Only</SelectItem>
                <SelectItem value="due-soon">Due Soon</SelectItem>
                <SelectItem value="current">Current</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="due-date">Due Date</SelectItem>
                <SelectItem value="amount-high">Amount (High to Low)</SelectItem>
                <SelectItem value="amount-low">Amount (Low to High)</SelectItem>
                <SelectItem value="client">Client Name</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Outstanding Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Outstanding Invoices</CardTitle>
          <CardDescription>
            {filteredInvoices.length} of {outstandingInvoices.length} invoices
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice #</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInvoices.map((invoice) => (
                <TableRow key={invoice.id} className={getPriorityColor(invoice.status, invoice.daysOverdue)}>
                  <TableCell className="font-mono">{invoice.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{invoice.client}</div>
                      <div className="text-sm text-muted-foreground">{invoice.email}</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">${invoice.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <span>{invoice.dueDate}</span>
                      {invoice.status === 'overdue' && (
                        <AlertCircle className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(invoice.status, invoice.daysOverdue)}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Send className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Bulk Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Bulk Actions</CardTitle>
          <CardDescription>Perform actions on multiple invoices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline">
              <Send className="h-4 w-4 mr-2" />
              Send Reminders to Overdue
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export Outstanding Report
            </Button>
            <Button variant="outline">
              <DollarSign className="h-4 w-4 mr-2" />
              Bulk Payment Entry
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}