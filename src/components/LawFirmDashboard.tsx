import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { 
  Building, 
  Briefcase, 
  DollarSign, 
  Clock, 
  TrendingUp, 
  TrendingDown,
  Calendar,
  FileText,
  AlertTriangle,
  CheckCircle,
  Eye,
  Plus
} from 'lucide-react';
import sampleData from '../data/sampleData';

export function LawFirmDashboard() {
  const { dashboard, clients, matters, invoices, timeEntries, expenses, activities } = sampleData;

  // Calculate additional metrics
  const recentInvoices = invoices.slice(0, 5);
  const upcomingActivities = activities.filter(a => a.status === 'scheduled').slice(0, 5);
  const overdueInvoices = invoices.filter(i => i.status === 'overdue');
  const unbilledTimeValue = timeEntries.filter(t => !t.billed).reduce((sum, t) => sum + t.amount, 0);
  const unbilledExpenseValue = expenses.filter(e => !e.billed).reduce((sum, e) => sum + e.amount, 0);

  // Practice area distribution
  const practiceAreaData = matters.reduce((acc, matter) => {
    const area = matter.practiceArea;
    acc[area] = (acc[area] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const practiceAreaChart = Object.entries(practiceAreaData).map(([area, count]) => ({
    name: area,
    value: count,
    revenue: matters.filter(m => m.practiceArea === area).reduce((sum, m) => sum + m.actualValue, 0)
  }));

  // Monthly revenue trend (mock data based on invoice dates)
  const monthlyRevenue = [
    { month: 'Aug', revenue: 145000, target: 150000 },
    { month: 'Sep', revenue: 168000, target: 150000 },
    { month: 'Oct', revenue: 142000, target: 150000 },
    { month: 'Nov', revenue: 175000, target: 150000 },
    { month: 'Dec', revenue: 158000, target: 150000 },
    { month: 'Jan', revenue: 167000, target: 150000 },
  ];

  const COLORS = ['#0078d4', '#00bcf2', '#40e0d0', '#00b294', '#5c2e91', '#8b5a3c'];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid': return <Badge className="bg-green-100 text-green-800 hover:bg-green-200">Paid</Badge>;
      case 'overdue': return <Badge variant="destructive">Overdue</Badge>;
      case 'sent': return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">Sent</Badge>;
      case 'partial': return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200">Partial</Badge>;
      default: return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'high': return <TrendingUp className="h-4 w-4 text-orange-600" />;
      default: return <Calendar className="h-4 w-4 text-blue-600" />;
    }
  };

  return (
    <div className="p-6 space-y-6 max-w-[1400px]">
      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Clients</p>
                <p className="text-2xl font-bold">{dashboard.totalClients}</p>
                <p className="text-xs text-green-600 flex items-center mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +2 this month
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Building className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Matters</p>
                <p className="text-2xl font-bold">{dashboard.activeMatters}</p>
                <p className="text-xs text-blue-600">of {dashboard.totalMatters} total</p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <Briefcase className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Outstanding Balance</p>
                <p className="text-2xl font-bold">${dashboard.totalOutstanding.toLocaleString()}</p>
                <p className="text-xs text-red-600">{overdueInvoices.length} overdue</p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <DollarSign className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Unbilled Time</p>
                <p className="text-2xl font-bold">${unbilledTimeValue.toLocaleString()}</p>
                <p className="text-xs text-orange-600">{timeEntries.filter(t => !t.billed).length} entries</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-lg">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
            <CardDescription>Monthly revenue vs target</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Line type="monotone" dataKey="revenue" stroke="#0078d4" strokeWidth={2} name="Actual Revenue" />
                <Line type="monotone" dataKey="target" stroke="#00bcf2" strokeDasharray="5 5" name="Target" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Practice Area Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Practice Areas</CardTitle>
            <CardDescription>Distribution of active matters</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={practiceAreaChart}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {practiceAreaChart.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Data Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Invoices */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Invoices</CardTitle>
                <CardDescription>Latest billing activity</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4 mr-2" />
                New Invoice
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice #</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-mono text-sm">{invoice.invoiceNumber}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{invoice.clientName}</div>
                        <div className="text-sm text-muted-foreground">{invoice.invoiceDate}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">${invoice.totalAmount.toLocaleString()}</div>
                        {invoice.balance > 0 && (
                          <div className="text-sm text-red-600">${invoice.balance.toLocaleString()} due</div>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Upcoming Activities */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Upcoming Activities</CardTitle>
                <CardDescription>Deadlines and appointments</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Calendar className="h-4 w-4 mr-2" />
                View Calendar
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingActivities.map((activity) => (
                <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg border">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {getPriorityIcon(activity.priority)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium">{activity.title}</p>
                      <div className={`px-2 py-1 rounded text-xs ${
                        activity.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                        activity.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {activity.priority}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {activity.clientName} • {activity.date}
                    </p>
                    {activity.location && (
                      <p className="text-xs text-muted-foreground">{activity.location}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <DollarSign className="h-5 w-5 mr-2" />
              Billing Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total Billed YTD</span>
              <span className="font-medium">${dashboard.totalBilled.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Unbilled Time</span>
              <span className="font-medium text-orange-600">${unbilledTimeValue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Unbilled Expenses</span>
              <span className="font-medium text-orange-600">${unbilledExpenseValue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between border-t pt-3">
              <span className="font-medium">Total Potential</span>
              <span className="font-bold">${(dashboard.totalBilled + unbilledTimeValue + unbilledExpenseValue).toLocaleString()}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Building className="h-5 w-5 mr-2" />
              Client Health
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Active Clients</span>
              <span className="font-medium text-green-600">{dashboard.activeClients}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Overdue Clients</span>
              <span className="font-medium text-red-600">{dashboard.overdueClients}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">New This Month</span>
              <span className="font-medium text-blue-600">2</span>
            </div>
            <div className="flex justify-between border-t pt-3">
              <span className="font-medium">Collection Rate</span>
              <span className="font-bold text-green-600">92.3%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Briefcase className="h-5 w-5 mr-2" />
              Matter Metrics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Active Matters</span>
              <span className="font-medium">{dashboard.activeMatters}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg. Matter Value</span>
              <span className="font-medium">${Math.round(matters.reduce((sum, m) => sum + m.estimatedValue, 0) / matters.length).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Budget Alerts</span>
              <span className="font-medium text-yellow-600">{matters.filter(m => m.budgetAlert).length}</span>
            </div>
            <div className="flex justify-between border-t pt-3">
              <span className="font-medium">Realization Rate</span>
              <span className="font-bold text-blue-600">89.7%</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}