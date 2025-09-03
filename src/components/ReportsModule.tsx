import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, ComposedChart, Area, AreaChart } from 'recharts';
import { FileDown, TrendingUp, TrendingDown, DollarSign, Calendar, Users, FileText, Download, Printer } from 'lucide-react';

interface ReportsModuleProps {
  onNavigate?: (page: 'all-reports') => void;
}

export function ReportsModule({ onNavigate }: ReportsModuleProps) {
  const [dateRange, setDateRange] = useState('last-6-months');
  const [reportType, setReportType] = useState('overview');

  // Mock data for reports
  const revenueData = [
    { month: 'Jul 2023', revenue: 125000, target: 120000, clients: 42 },
    { month: 'Aug 2023', revenue: 138000, target: 125000, clients: 43 },
    { month: 'Sep 2023', revenue: 145000, target: 130000, clients: 45 },
    { month: 'Oct 2023', revenue: 152000, target: 135000, clients: 46 },
    { month: 'Nov 2023', revenue: 148000, target: 140000, clients: 47 },
    { month: 'Dec 2023', revenue: 165000, target: 145000, clients: 48 },
    { month: 'Jan 2024', revenue: 172000, target: 150000, clients: 47 },
  ];

  const topClientsData = [
    { name: 'Global Enterprises', revenue: 267000, percentage: 18.5, invoices: 18, avgInvoice: 14833 },
    { name: 'Acme Corporation', revenue: 145000, percentage: 10.1, invoices: 12, avgInvoice: 12083 },
    { name: 'Tech Solutions Inc', revenue: 89000, percentage: 6.2, invoices: 8, avgInvoice: 11125 },
    { name: 'Innovation Corp', revenue: 52000, percentage: 3.6, invoices: 6, avgInvoice: 8667 },
    { name: 'StartUp LLC', revenue: 34000, percentage: 2.4, invoices: 5, avgInvoice: 6800 },
  ];

  const agingData = [
    { name: 'Current (0-30)', value: 185000, percentage: 62.3, color: '#22c55e' },
    { name: '31-60 Days', value: 75000, percentage: 25.3, color: '#f59e0b' },
    { name: '61-90 Days', value: 25000, percentage: 8.4, color: '#ef4444' },
    { name: '90+ Days', value: 12000, percentage: 4.0, color: '#7c2d12' },
  ];

  const staffBillingData = [
    { name: 'Sarah Johnson', hours: 145, rate: 450, revenue: 65250, utilization: 85.2 },
    { name: 'Michael Chen', hours: 132, rate: 425, revenue: 56100, utilization: 77.6 },
    { name: 'Emily Davis', hours: 128, rate: 400, revenue: 51200, utilization: 75.3 },
    { name: 'David Wilson', hours: 98, rate: 375, revenue: 36750, utilization: 57.6 },
  ];

  const monthlyTrends = [
    { month: 'Jul', invoiced: 125000, collected: 120000, outstanding: 5000 },
    { month: 'Aug', invoiced: 138000, collected: 125000, outstanding: 18000 },
    { month: 'Sep', invoiced: 145000, collected: 140000, outstanding: 23000 },
    { month: 'Oct', invoiced: 152000, collected: 145000, outstanding: 30000 },
    { month: 'Nov', invoiced: 148000, collected: 150000, outstanding: 28000 },
    { month: 'Dec', invoiced: 165000, collected: 155000, outstanding: 38000 },
    { month: 'Jan', invoiced: 172000, collected: 145000, outstanding: 65000 },
  ];

  const calculateGrowth = (current: number, previous: number) => {
    const growth = ((current - previous) / previous) * 100;
    return {
      value: Math.abs(growth).toFixed(1),
      isPositive: growth >= 0
    };
  };

  const currentRevenue = revenueData[revenueData.length - 1]?.revenue || 0;
  const previousRevenue = revenueData[revenueData.length - 2]?.revenue || 0;
  const revenueGrowth = calculateGrowth(currentRevenue, previousRevenue);

  const totalOutstanding = agingData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
        <div>
          <h1>Reports & Analytics</h1>
          <p className="text-muted-foreground">Comprehensive billing and revenue insights</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={dateRange} onValueChange={setDateRange}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select date range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="last-30-days">Last 30 Days</SelectItem>
              <SelectItem value="last-3-months">Last 3 Months</SelectItem>
              <SelectItem value="last-6-months">Last 6 Months</SelectItem>
              <SelectItem value="last-12-months">Last 12 Months</SelectItem>
              <SelectItem value="ytd">Year to Date</SelectItem>
            </SelectContent>
          </Select>
          <Button 
            variant="outline"
            onClick={() => onNavigate?.('all-reports')}
          >
            View All Reports
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${currentRevenue.toLocaleString()}</div>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              {revenueGrowth.isPositive ? (
                <TrendingUp className="h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-500" />
              )}
              <span className={revenueGrowth.isPositive ? 'text-green-600' : 'text-red-600'}>
                {revenueGrowth.value}% from last month
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Outstanding</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalOutstanding.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-orange-600">{agingData.filter(item => item.name.includes('90+')).length > 0 ? '12.4%' : '0%'}</span> over 90 days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Clients</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+2 new</span> this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Invoice Value</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$9,847</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-600">+5.2%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trends */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Trends</CardTitle>
            <CardDescription>Monthly revenue performance vs targets</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    `$${value.toLocaleString()}`, 
                    name === 'revenue' ? 'Revenue' : name === 'target' ? 'Target' : 'Clients'
                  ]} 
                />
                <Bar dataKey="target" fill="#e5e7eb" name="Target" />
                <Bar dataKey="revenue" fill="#3b82f6" name="Revenue" />
                <Line type="monotone" dataKey="clients" stroke="#ef4444" strokeWidth={2} name="Clients" />
              </ComposedChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Outstanding Aging */}
        <Card>
          <CardHeader>
            <CardTitle>Outstanding Aging Analysis</CardTitle>
            <CardDescription>Breakdown of outstanding receivables by age</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={agingData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {agingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {agingData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span>{item.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${item.value.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">{item.percentage}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Cash Flow */}
        <Card>
          <CardHeader>
            <CardTitle>Cash Flow Analysis</CardTitle>
            <CardDescription>Invoiced vs collected amounts</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                <Area type="monotone" dataKey="invoiced" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Area type="monotone" dataKey="collected" stackId="2" stroke="#22c55e" fill="#22c55e" fillOpacity={0.6} />
                <Area type="monotone" dataKey="outstanding" stackId="3" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-4 flex justify-center space-x-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm">Invoiced</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm">Collected</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-sm">Outstanding</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Clients */}
        <Card>
          <CardHeader>
            <CardTitle>Top Clients by Revenue</CardTitle>
            <CardDescription>Highest revenue generating clients</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Client</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead className="text-right">Share</TableHead>
                  <TableHead className="text-right">Avg Invoice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {topClientsData.map((client, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{client.name}</div>
                        <div className="text-sm text-muted-foreground">{client.invoices} invoices</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      ${client.revenue.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary">{client.percentage}%</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      ${client.avgInvoice.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Staff Billing Contribution */}
        <Card>
          <CardHeader>
            <CardTitle>Staff Billing Performance</CardTitle>
            <CardDescription>Individual staff billing contributions</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Staff Member</TableHead>
                  <TableHead className="text-right">Hours</TableHead>
                  <TableHead className="text-right">Revenue</TableHead>
                  <TableHead className="text-right">Utilization</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staffBillingData.map((staff, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{staff.name}</div>
                        <div className="text-sm text-muted-foreground">${staff.rate}/hr</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">{staff.hours}h</TableCell>
                    <TableCell className="text-right font-medium">
                      ${staff.revenue.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge 
                        variant={staff.utilization >= 80 ? "default" : staff.utilization >= 60 ? "secondary" : "destructive"}
                      >
                        {staff.utilization}%
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle>Export Reports</CardTitle>
          <CardDescription>Download detailed reports for further analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="justify-start">
              <FileDown className="h-4 w-4 mr-2" />
              Revenue Report (PDF)
            </Button>
            <Button variant="outline" className="justify-start">
              <FileDown className="h-4 w-4 mr-2" />
              Client Analysis (Excel)
            </Button>
            <Button variant="outline" className="justify-start">
              <FileDown className="h-4 w-4 mr-2" />
              Aging Report (PDF)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}