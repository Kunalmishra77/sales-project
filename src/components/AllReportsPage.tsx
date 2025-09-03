import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Search, ArrowLeft, Download, Calendar, FileText, TrendingUp, Users, DollarSign, BarChart3, PieChart, Clock, Star } from 'lucide-react';

interface AllReportsPageProps {
  onBack: () => void;
}

export function AllReportsPage({ onBack }: AllReportsPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const reportCategories = [
    {
      id: 'financial',
      name: 'Financial Reports',
      description: 'Revenue, profit, and financial performance reports',
      icon: <DollarSign className="h-6 w-6" />,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      reports: [
        { id: 'revenue-summary', name: 'Revenue Summary', description: 'Monthly and quarterly revenue breakdown', lastGenerated: '2024-01-23', frequency: 'Monthly', format: 'PDF, Excel' },
        { id: 'profit-loss', name: 'Profit & Loss Statement', description: 'Comprehensive P&L analysis', lastGenerated: '2024-01-20', frequency: 'Quarterly', format: 'PDF, Excel' },
        { id: 'cash-flow', name: 'Cash Flow Analysis', description: 'Cash flow trends and projections', lastGenerated: '2024-01-22', frequency: 'Monthly', format: 'PDF' },
        { id: 'billing-efficiency', name: 'Billing Efficiency Report', description: 'Billing rates and time utilization', lastGenerated: '2024-01-21', frequency: 'Weekly', format: 'Excel' },
        { id: 'year-end-financial', name: 'Year-End Financial Summary', description: 'Annual financial performance overview', lastGenerated: '2023-12-31', frequency: 'Annually', format: 'PDF' }
      ]
    },
    {
      id: 'client',
      name: 'Client Reports',
      description: 'Client performance, billing history, and relationship insights',
      icon: <Users className="h-6 w-6" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      reports: [
        { id: 'client-billing-summary', name: 'Client Billing Summary', description: 'Individual client billing breakdown', lastGenerated: '2024-01-23', frequency: 'Monthly', format: 'PDF, Excel' },
        { id: 'top-clients', name: 'Top Clients Report', description: 'Highest revenue generating clients', lastGenerated: '2024-01-22', frequency: 'Quarterly', format: 'PDF' },
        { id: 'client-aging', name: 'Client Aging Report', description: 'Outstanding balances by client and age', lastGenerated: '2024-01-23', frequency: 'Weekly', format: 'Excel' },
        { id: 'client-retention', name: 'Client Retention Analysis', description: 'Client retention rates and trends', lastGenerated: '2024-01-15', frequency: 'Quarterly', format: 'PDF' },
        { id: 'new-client-acquisition', name: 'New Client Acquisition', description: 'New client onboarding metrics', lastGenerated: '2024-01-20', frequency: 'Monthly', format: 'Excel' }
      ]
    },
    {
      id: 'invoice',
      name: 'Invoice Reports',
      description: 'Invoice performance, collections, and payment analytics',
      icon: <FileText className="h-6 w-6" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      reports: [
        { id: 'invoice-aging', name: 'Invoice Aging Report', description: 'Outstanding invoices by aging buckets', lastGenerated: '2024-01-23', frequency: 'Weekly', format: 'PDF, Excel' },
        { id: 'collection-performance', name: 'Collection Performance', description: 'Payment collection rates and timing', lastGenerated: '2024-01-22', frequency: 'Monthly', format: 'Excel' },
        { id: 'overdue-analysis', name: 'Overdue Invoice Analysis', description: 'Detailed analysis of overdue payments', lastGenerated: '2024-01-23', frequency: 'Weekly', format: 'PDF' },
        { id: 'payment-trends', name: 'Payment Trends Report', description: 'Payment method and timing analysis', lastGenerated: '2024-01-21', frequency: 'Monthly', format: 'Excel' },
        { id: 'invoice-volume', name: 'Invoice Volume Report', description: 'Invoice creation and processing metrics', lastGenerated: '2024-01-20', frequency: 'Weekly', format: 'PDF' }
      ]
    },
    {
      id: 'performance',
      name: 'Performance Reports',
      description: 'KPI tracking, benchmarks, and operational metrics',
      icon: <TrendingUp className="h-6 w-6" />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      reports: [
        { id: 'kpi-dashboard', name: 'KPI Dashboard Report', description: 'Key performance indicators summary', lastGenerated: '2024-01-23', frequency: 'Daily', format: 'PDF' },
        { id: 'staff-utilization', name: 'Staff Utilization Report', description: 'Attorney and staff billing utilization', lastGenerated: '2024-01-22', frequency: 'Weekly', format: 'Excel' },
        { id: 'matter-profitability', name: 'Matter Profitability Analysis', description: 'Individual matter profit margins', lastGenerated: '2024-01-20', frequency: 'Monthly', format: 'PDF' },
        { id: 'benchmark-comparison', name: 'Industry Benchmark Report', description: 'Performance vs industry standards', lastGenerated: '2024-01-15', frequency: 'Quarterly', format: 'PDF' },
        { id: 'productivity-metrics', name: 'Productivity Metrics', description: 'Team productivity and efficiency metrics', lastGenerated: '2024-01-21', frequency: 'Weekly', format: 'Excel' }
      ]
    }
  ];

  const quickReports = [
    { id: 'quick-aging', name: 'Quick Aging Report', description: 'Instant aging summary', estimatedTime: '30 seconds' },
    { id: 'quick-revenue', name: 'Revenue Snapshot', description: 'Current month revenue', estimatedTime: '15 seconds' },
    { id: 'quick-collections', name: 'Collections Summary', description: 'Recent payment activity', estimatedTime: '20 seconds' },
    { id: 'quick-outstanding', name: 'Outstanding Balance', description: 'Total outstanding by client', estimatedTime: '25 seconds' }
  ];

  const scheduledReports = [
    { id: 'weekly-summary', name: 'Weekly Financial Summary', nextRun: '2024-01-29 09:00', recipients: 'sarah@ansagroup.com, michael@ansagroup.com', status: 'active' },
    { id: 'monthly-client', name: 'Monthly Client Report', nextRun: '2024-02-01 08:00', recipients: 'admin@ansagroup.com', status: 'active' },
    { id: 'quarterly-review', name: 'Quarterly Performance Review', nextRun: '2024-04-01 09:00', recipients: 'management@ansagroup.com', status: 'active' },
    { id: 'daily-aging', name: 'Daily Aging Update', nextRun: '2024-01-24 07:00', recipients: 'billing@ansagroup.com', status: 'paused' }
  ];

  const allReports = reportCategories.flatMap(category => 
    category.reports.map(report => ({ ...report, category: category.name, categoryId: category.id }))
  );

  const filteredReports = allReports.filter(report => {
    const matchesSearch = report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || report.categoryId === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getFrequencyBadge = (frequency: string) => {
    const colorMap: { [key: string]: string } = {
      'Daily': 'bg-green-100 text-green-800',
      'Weekly': 'bg-blue-100 text-blue-800',
      'Monthly': 'bg-purple-100 text-purple-800',
      'Quarterly': 'bg-orange-100 text-orange-800',
      'Annually': 'bg-gray-100 text-gray-800'
    };
    return <Badge className={colorMap[frequency] || 'bg-gray-100 text-gray-800'}>{frequency}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    return status === 'active' 
      ? <Badge className="bg-green-100 text-green-800">Active</Badge>
      : <Badge variant="secondary">Paused</Badge>;
  };

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack} className="p-2">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1>All Reports</h1>
          <p className="text-muted-foreground">Comprehensive reporting and analytics center</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Reports</p>
                <p className="text-2xl font-bold">{allReports.length}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Scheduled Reports</p>
                <p className="text-2xl font-bold">{scheduledReports.filter(r => r.status === 'active').length}</p>
              </div>
              <Clock className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Categories</p>
                <p className="text-2xl font-bold">{reportCategories.length}</p>
              </div>
              <PieChart className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Generated Today</p>
                <p className="text-2xl font-bold">8</p>
              </div>
              <FileText className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Reports</TabsTrigger>
          <TabsTrigger value="quick">Quick Reports</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="custom">Custom</TabsTrigger>
        </TabsList>

        {/* All Reports Tab */}
        <TabsContent value="all" className="space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search reports by name or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {reportCategories.map(category => (
                      <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Report Categories */}
          <div className="space-y-6">
            {reportCategories.map(category => (
              <Card key={category.id}>
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-lg ${category.bgColor}`}>
                      <div className={category.color}>
                        {category.icon}
                      </div>
                    </div>
                    <div>
                      <CardTitle>{category.name}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {category.reports
                      .filter(report => categoryFilter === 'all' || categoryFilter === category.id)
                      .filter(report => 
                        report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        report.description.toLowerCase().includes(searchTerm.toLowerCase())
                      )
                      .map(report => (
                      <div key={report.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-medium">{report.name}</h4>
                          {getFrequencyBadge(report.frequency)}
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{report.description}</p>
                        <div className="flex items-center justify-between text-sm">
                          <div className="space-y-1">
                            <div className="text-muted-foreground">Last generated: {report.lastGenerated}</div>
                            <div className="text-muted-foreground">Formats: {report.format}</div>
                          </div>
                          <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                            <Download className="h-4 w-4 mr-2" />
                            Generate
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Quick Reports Tab */}
        <TabsContent value="quick" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Reports</CardTitle>
              <CardDescription>Generate instant reports with current data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {quickReports.map(report => (
                  <div key={report.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{report.name}</h4>
                      <Badge variant="outline">{report.estimatedTime}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      <Download className="h-4 w-4 mr-2" />
                      Generate Now
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Scheduled Reports Tab */}
        <TabsContent value="scheduled" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Scheduled Reports</CardTitle>
                  <CardDescription>Automated report generation and delivery</CardDescription>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule New Report
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scheduledReports.map(report => (
                  <div key={report.id} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{report.name}</h4>
                      {getStatusBadge(report.status)}
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <div>Next run: {report.nextRun}</div>
                      <div>Recipients: {report.recipients}</div>
                    </div>
                    <div className="flex space-x-2 mt-3">
                      <Button variant="outline" size="sm">Edit</Button>
                      <Button variant="outline" size="sm">Run Now</Button>
                      <Button variant="outline" size="sm">
                        {report.status === 'active' ? 'Pause' : 'Resume'}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Custom Reports Tab */}
        <TabsContent value="custom" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Custom Report Builder</CardTitle>
              <CardDescription>Create custom reports with specific data points and filters</CardDescription>
            </CardHeader>
            <CardContent className="text-center py-12">
              <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">Custom Report Builder</h3>
              <p className="text-muted-foreground mb-6">Create tailored reports with your specific requirements</p>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Star className="h-4 w-4 mr-2" />
                Build Custom Report
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}