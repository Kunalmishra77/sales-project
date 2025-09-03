import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Search, ArrowLeft, DollarSign, Users, FileText, Calendar, TrendingUp, Filter, Download } from 'lucide-react';

interface RecentActivityPageProps {
  onBack: () => void;
}

export function RecentActivityPage({ onBack }: RecentActivityPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activityFilter, setActivityFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  const activities = [
    { id: 1, type: 'payment', description: 'Payment received from Acme Corporation', amount: 25000, time: '2 hours ago', date: '2024-01-23', client: 'Acme Corporation', invoice: 'INV-2024-001' },
    { id: 2, type: 'invoice', description: 'Invoice INV-2024-005 sent to Tech Solutions Inc', amount: 18500, time: '4 hours ago', date: '2024-01-23', client: 'Tech Solutions Inc', invoice: 'INV-2024-005' },
    { id: 3, type: 'payment', description: 'Payment received from Global Enterprises', amount: 15200, time: '1 day ago', date: '2024-01-22', client: 'Global Enterprises', invoice: 'INV-2024-003' },
    { id: 4, type: 'client', description: 'New client onboarded: Innovation Corp', amount: null, time: '2 days ago', date: '2024-01-21', client: 'Innovation Corp', invoice: null },
    { id: 5, type: 'invoice', description: 'Invoice INV-2024-006 created for StartUp LLC', amount: 12800, time: '2 days ago', date: '2024-01-21', client: 'StartUp LLC', invoice: 'INV-2024-006' },
    { id: 6, type: 'payment', description: 'Partial payment received from Metro Industries', amount: 10000, time: '3 days ago', date: '2024-01-20', client: 'Metro Industries', invoice: 'INV-2024-008' },
    { id: 7, type: 'reminder', description: 'Payment reminder sent to Apex Manufacturing', amount: null, time: '3 days ago', date: '2024-01-20', client: 'Apex Manufacturing', invoice: 'INV-2024-009' },
    { id: 8, type: 'invoice', description: 'Invoice INV-2024-007 sent to Blue Sky Consulting', amount: 14500, time: '4 days ago', date: '2024-01-19', client: 'Blue Sky Consulting', invoice: 'INV-2024-007' },
    { id: 9, type: 'payment', description: 'Payment received from Prime Solutions', amount: 8750, time: '5 days ago', date: '2024-01-18', client: 'Prime Solutions', invoice: 'INV-2024-004' },
    { id: 10, type: 'client', description: 'Client information updated for Crystal Clear Corp', amount: null, time: '5 days ago', date: '2024-01-18', client: 'Crystal Clear Corp', invoice: null },
    { id: 11, type: 'invoice', description: 'Invoice INV-2024-008 created for Metro Industries', amount: 22500, time: '6 days ago', date: '2024-01-17', client: 'Metro Industries', invoice: 'INV-2024-008' },
    { id: 12, type: 'payment', description: 'Payment received from Vertex Solutions', amount: 9200, time: '1 week ago', date: '2024-01-16', client: 'Vertex Solutions', invoice: 'INV-2023-045' },
    { id: 13, type: 'reminder', description: 'Final notice sent to Overdue Client LLC', amount: null, time: '1 week ago', date: '2024-01-16', client: 'Overdue Client LLC', invoice: 'INV-2023-042' },
    { id: 14, type: 'invoice', description: 'Invoice INV-2024-009 sent to Apex Manufacturing', amount: 16800, time: '1 week ago', date: '2024-01-15', client: 'Apex Manufacturing', invoice: 'INV-2024-009' },
    { id: 15, type: 'payment', description: 'Payment received from Dynamic Corp', amount: 11500, time: '1 week ago', date: '2024-01-15', client: 'Dynamic Corp', invoice: 'INV-2023-044' }
  ];

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (activity.invoice && activity.invoice.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesActivity = activityFilter === 'all' || activity.type === activityFilter;
    
    let matchesDate = true;
    if (dateFilter !== 'all') {
      const activityDate = new Date(activity.date);
      const today = new Date();
      const diffTime = today.getTime() - activityDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      switch (dateFilter) {
        case 'today':
          matchesDate = diffDays <= 1;
          break;
        case 'week':
          matchesDate = diffDays <= 7;
          break;
        case 'month':
          matchesDate = diffDays <= 30;
          break;
      }
    }
    
    return matchesSearch && matchesActivity && matchesDate;
  });

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'payment': return <DollarSign className="h-5 w-5 text-green-600" />;
      case 'invoice': return <FileText className="h-5 w-5 text-blue-600" />;
      case 'client': return <Users className="h-5 w-5 text-purple-600" />;
      case 'reminder': return <Calendar className="h-5 w-5 text-orange-600" />;
      default: return <FileText className="h-5 w-5" />;
    }
  };

  const getActivityBadge = (type: string) => {
    switch (type) {
      case 'payment': return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Payment</Badge>;
      case 'invoice': return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Invoice</Badge>;
      case 'client': return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200">Client</Badge>;
      case 'reminder': return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">Reminder</Badge>;
      default: return <Badge variant="secondary">{type}</Badge>;
    }
  };

  const totalPayments = filteredActivities
    .filter(activity => activity.type === 'payment' && activity.amount)
    .reduce((sum, activity) => sum + (activity.amount || 0), 0);
  
  const totalInvoices = filteredActivities.filter(activity => activity.type === 'invoice').length;
  const totalPaymentCount = filteredActivities.filter(activity => activity.type === 'payment').length;
  const newClients = filteredActivities.filter(activity => activity.type === 'client').length;

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack} className="p-2">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1>Recent Activity</h1>
          <p className="text-muted-foreground">Complete history of billing system activities</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Payments</p>
                <p className="text-2xl font-bold text-green-600">${totalPayments.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Invoices Created</p>
                <p className="text-2xl font-bold text-blue-600">{totalInvoices}</p>
              </div>
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Payment Transactions</p>
                <p className="text-2xl font-bold">{totalPaymentCount}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">New Clients</p>
                <p className="text-2xl font-bold text-purple-600">{newClients}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search activities, clients, or invoice numbers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={activityFilter} onValueChange={setActivityFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Activities</SelectItem>
                <SelectItem value="payment">Payments</SelectItem>
                <SelectItem value="invoice">Invoices</SelectItem>
                <SelectItem value="client">Client Activities</SelectItem>
                <SelectItem value="reminder">Reminders</SelectItem>
              </SelectContent>
            </Select>
            <Select value={dateFilter} onValueChange={setDateFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by date" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Activity Timeline */}
      <Card>
        <CardHeader>
          <CardTitle>Activity Timeline</CardTitle>
          <CardDescription>
            {filteredActivities.length} of {activities.length} activities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredActivities.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="mt-1">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{activity.description}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <span>{activity.client}</span>
                        {activity.invoice && (
                          <>
                            <span>•</span>
                            <span className="font-mono">{activity.invoice}</span>
                          </>
                        )}
                        <span>•</span>
                        <span>{activity.time}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {activity.amount && (
                        <span className="text-sm font-medium text-green-600">
                          +${activity.amount.toLocaleString()}
                        </span>
                      )}
                      {getActivityBadge(activity.type)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Activity Breakdown</CardTitle>
            <CardDescription>Activity types in selected timeframe</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {['payment', 'invoice', 'client', 'reminder'].map(type => {
                const count = filteredActivities.filter(a => a.type === type).length;
                const percentage = filteredActivities.length > 0 ? (count / filteredActivities.length * 100).toFixed(1) : 0;
                return (
                  <div key={type} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getActivityIcon(type)}
                      <span className="capitalize">{type}s</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-muted-foreground">{percentage}%</span>
                      <span className="font-medium">{count}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Trends</CardTitle>
            <CardDescription>Key metrics from recent activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Average Payment</span>
                <span className="font-medium">
                  ${totalPaymentCount > 0 ? Math.round(totalPayments / totalPaymentCount).toLocaleString() : '0'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Payment Rate</span>
                <span className="font-medium">
                  {totalInvoices > 0 ? Math.round((totalPaymentCount / totalInvoices) * 100) : 0}%
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Client Growth</span>
                <span className="font-medium text-green-600">+{newClients} new</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Activity Volume</span>
                <span className="font-medium">{filteredActivities.length} actions</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}