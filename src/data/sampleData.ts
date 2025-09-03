// Sample data for the D365-style law firm billing management system

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  contactPerson: string;
  industry: string;
  retainerBalance: number;
  totalBilled: number;
  totalPaid: number;
  openBalance: number;
  lastInvoice: string;
  lastPayment: string;
  status: 'active' | 'inactive' | 'overdue' | 'new';
  invoiceCount: number;
  matterCount: number;
  preferredPaymentMethod: string;
  creditLimit: number;
  notes: string;
  createdDate: string;
  billingContact?: {
    name: string;
    email: string;
    phone: string;
  };
}

export interface Matter {
  id: string;
  clientId: string;
  clientName: string;
  title: string;
  description: string;
  practiceArea: string;
  responsibleAttorney: string;
  originatingAttorney: string;
  status: 'active' | 'inactive' | 'closed' | 'on-hold' | 'pending';
  openDate: string;
  closeDate?: string;
  estimatedValue: number;
  actualValue: number;
  totalHours: number;
  totalExpenses: number;
  budgetAlert: boolean;
  billingType: 'hourly' | 'fixed' | 'contingency' | 'retainer';
  hourlyRate: number;
  currency: string;
  lastActivity: string;
  nextDeadline?: string;
  confidential: boolean;
  conflictChecked: boolean;
  retainerAmount: number;
  retainerBalance: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  matterId?: string;
  matterTitle?: string;
  invoiceDate: string;
  dueDate: string;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  paidAmount: number;
  balance: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'partial' | 'cancelled';
  paymentTerms: string;
  lastPaymentDate?: string;
  sentDate?: string;
  remindersSent: number;
  currency: string;
  billingPeriod: string;
  lineItems: InvoiceLineItem[];
  payments: Payment[];
  notes?: string;
}

export interface InvoiceLineItem {
  id: string;
  description: string;
  type: 'time' | 'expense' | 'flat_fee';
  quantity: number;
  rate: number;
  amount: number;
  attorney?: string;
  date?: string;
  taskCode?: string;
}

export interface Payment {
  id: string;
  invoiceId: string;
  clientId: string;
  amount: number;
  paymentDate: string;
  paymentMethod: 'check' | 'wire' | 'credit_card' | 'ach' | 'cash';
  referenceNumber?: string;
  notes?: string;
  appliedBy: string;
  appliedDate: string;
}

export interface TimeEntry {
  id: string;
  matterId: string;
  matterTitle: string;
  clientId: string;
  clientName: string;
  attorney: string;
  date: string;
  hours: number;
  rate: number;
  amount: number;
  description: string;
  taskCode: string;
  billable: boolean;
  billed: boolean;
  invoiceId?: string;
  status: 'draft' | 'submitted' | 'approved' | 'billed';
  activityType: string;
}

export interface Expense {
  id: string;
  matterId: string;
  matterTitle: string;
  clientId: string;
  clientName: string;
  attorney: string;
  date: string;
  amount: number;
  description: string;
  category: string;
  billable: boolean;
  billed: boolean;
  invoiceId?: string;
  receipt: boolean;
  vendor?: string;
  status: 'draft' | 'submitted' | 'approved' | 'billed';
}

export interface Attorney {
  id: string;
  name: string;
  email: string;
  phone: string;
  title: string;
  department: string;
  practiceAreas: string[];
  hourlyRate: number;
  targetHours: number;
  actualHours: number;
  realization: number;
  status: 'active' | 'inactive';
  hireDate: string;
  barNumber?: string;
  location: string;
}

export interface Activity {
  id: string;
  type: 'call' | 'meeting' | 'email' | 'court' | 'research' | 'document_review' | 'filing';
  title: string;
  description: string;
  clientId?: string;
  clientName?: string;
  matterId?: string;
  matterTitle?: string;
  attorney: string;
  date: string;
  duration?: number;
  status: 'scheduled' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  billable: boolean;
  reminder?: string;
  location?: string;
  participants?: string[];
}

// Sample Data

export const sampleClients: Client[] = [
  {
    id: 'client-001',
    name: 'TechCorp Industries',
    email: 'legal@techcorp.com',
    phone: '(555) 123-4567',
    address: '123 Business Avenue, Suite 500',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    contactPerson: 'Sarah Johnson',
    industry: 'Technology',
    retainerBalance: 25000,
    totalBilled: 485000,
    totalPaid: 460000,
    openBalance: 25000,
    lastInvoice: '2024-01-15',
    lastPayment: '2024-01-10',
    status: 'active',
    invoiceCount: 28,
    matterCount: 8,
    preferredPaymentMethod: 'ACH',
    creditLimit: 100000,
    notes: 'Primary technology client. Quarterly retainer agreement.',
    createdDate: '2022-03-15',
    billingContact: {
      name: 'Michael Roberts',
      email: 'billing@techcorp.com',
      phone: '(555) 123-4568'
    }
  },
  {
    id: 'client-002',
    name: 'Global Manufacturing Co.',
    email: 'contracts@globalmanuf.com',
    phone: '(555) 234-5678',
    address: '456 Industrial Parkway',
    city: 'Detroit',
    state: 'MI',
    zipCode: '48201',
    contactPerson: 'David Chen',
    industry: 'Manufacturing',
    retainerBalance: 15000,
    totalBilled: 267000,
    totalPaid: 267000,
    openBalance: 0,
    lastInvoice: '2024-01-08',
    lastPayment: '2024-01-12',
    status: 'active',
    invoiceCount: 22,
    matterCount: 5,
    preferredPaymentMethod: 'Check',
    creditLimit: 75000,
    notes: 'Long-standing client. Handles all corporate matters.',
    createdDate: '2020-07-22'
  },
  {
    id: 'client-003',
    name: 'HealthFirst Medical Group',
    email: 'admin@healthfirst.com',
    phone: '(555) 345-6789',
    address: '789 Medical Center Drive',
    city: 'Houston',
    state: 'TX',
    zipCode: '77001',
    contactPerson: 'Dr. Emily Watson',
    industry: 'Healthcare',
    retainerBalance: 0,
    totalBilled: 89500,
    totalPaid: 72000,
    openBalance: 17500,
    lastInvoice: '2024-01-20',
    lastPayment: '2023-12-28',
    status: 'overdue',
    invoiceCount: 15,
    matterCount: 4,
    preferredPaymentMethod: 'Wire',
    creditLimit: 50000,
    notes: 'Healthcare compliance and litigation matters.',
    createdDate: '2021-11-03'
  },
  {
    id: 'client-004',
    name: 'Innovate Startups LLC',
    email: 'founders@innovate.com',
    phone: '(555) 456-7890',
    address: '321 Startup Boulevard, Floor 12',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    contactPerson: 'Alex Thompson',
    industry: 'Technology - Startup',
    retainerBalance: 10000,
    totalBilled: 45000,
    totalPaid: 35000,
    openBalance: 10000,
    lastInvoice: '2024-01-18',
    lastPayment: '2024-01-05',
    status: 'active',
    invoiceCount: 8,
    matterCount: 3,
    preferredPaymentMethod: 'Credit Card',
    creditLimit: 25000,
    notes: 'Startup legal services - IP, funding, corporate structure.',
    createdDate: '2023-05-10'
  },
  {
    id: 'client-005',
    name: 'First National Bank',
    email: 'legal.dept@firstnational.com',
    phone: '(555) 567-8901',
    address: '100 Financial District Plaza',
    city: 'Chicago',
    state: 'IL',
    zipCode: '60601',
    contactPerson: 'Robert Kim',
    industry: 'Financial Services',
    retainerBalance: 50000,
    totalBilled: 678000,
    totalPaid: 678000,
    openBalance: 0,
    lastInvoice: '2024-01-12',
    lastPayment: '2024-01-15',
    status: 'active',
    invoiceCount: 35,
    matterCount: 12,
    preferredPaymentMethod: 'ACH',
    creditLimit: 200000,
    notes: 'Premium banking client. Regulatory and compliance work.',
    createdDate: '2019-01-15'
  }
];

export const sampleMatters: Matter[] = [
  {
    id: 'matter-001',
    clientId: 'client-001',
    clientName: 'TechCorp Industries',
    title: 'Software Licensing Agreement Review',
    description: 'Review and negotiation of enterprise software licensing agreements with multiple vendors.',
    practiceArea: 'Technology Law',
    responsibleAttorney: 'Jennifer Walsh',
    originatingAttorney: 'Jennifer Walsh',
    status: 'active',
    openDate: '2024-01-05',
    estimatedValue: 75000,
    actualValue: 42500,
    totalHours: 85,
    totalExpenses: 2500,
    budgetAlert: false,
    billingType: 'hourly',
    hourlyRate: 500,
    currency: 'USD',
    lastActivity: '2024-01-18',
    nextDeadline: '2024-02-15',
    confidential: false,
    conflictChecked: true,
    retainerAmount: 25000,
    retainerBalance: 15000
  },
  {
    id: 'matter-002',
    clientId: 'client-001',
    clientName: 'TechCorp Industries',
    title: 'IP Portfolio Management',
    description: 'Ongoing management of patent and trademark portfolio including new filings and maintenance.',
    practiceArea: 'Intellectual Property',
    responsibleAttorney: 'Michael Chen',
    originatingAttorney: 'Jennifer Walsh',
    status: 'active',
    openDate: '2023-06-15',
    estimatedValue: 150000,
    actualValue: 128000,
    totalHours: 256,
    totalExpenses: 15000,
    budgetAlert: false,
    billingType: 'hourly',
    hourlyRate: 600,
    currency: 'USD',
    lastActivity: '2024-01-20',
    nextDeadline: '2024-03-01',
    confidential: true,
    conflictChecked: true,
    retainerAmount: 50000,
    retainerBalance: 35000
  },
  {
    id: 'matter-003',
    clientId: 'client-002',
    clientName: 'Global Manufacturing Co.',
    title: 'Environmental Compliance Audit',
    description: 'Comprehensive environmental compliance review and remediation planning.',
    practiceArea: 'Environmental Law',
    responsibleAttorney: 'Sarah Martinez',
    originatingAttorney: 'David Johnson',
    status: 'active',
    openDate: '2023-11-20',
    estimatedValue: 125000,
    actualValue: 89000,
    totalHours: 178,
    totalExpenses: 8500,
    budgetAlert: true,
    billingType: 'hourly',
    hourlyRate: 450,
    currency: 'USD',
    lastActivity: '2024-01-19',
    nextDeadline: '2024-02-28',
    confidential: false,
    conflictChecked: true,
    retainerAmount: 30000,
    retainerBalance: 12000
  },
  {
    id: 'matter-004',
    clientId: 'client-003',
    clientName: 'HealthFirst Medical Group',
    title: 'Medical Malpractice Defense',
    description: 'Defense of medical malpractice claim involving surgical procedure.',
    practiceArea: 'Healthcare Litigation',
    responsibleAttorney: 'Robert Taylor',
    originatingAttorney: 'Robert Taylor',
    status: 'active',
    openDate: '2023-09-10',
    estimatedValue: 200000,
    actualValue: 156000,
    totalHours: 312,
    totalExpenses: 25000,
    budgetAlert: false,
    billingType: 'hourly',
    hourlyRate: 550,
    currency: 'USD',
    lastActivity: '2024-01-17',
    nextDeadline: '2024-02-10',
    confidential: true,
    conflictChecked: true,
    retainerAmount: 75000,
    retainerBalance: 25000
  },
  {
    id: 'matter-005',
    clientId: 'client-004',
    clientName: 'Innovate Startups LLC',
    title: 'Series A Funding Round',
    description: 'Legal support for Series A funding round including term sheet negotiation and documentation.',
    practiceArea: 'Corporate Finance',
    responsibleAttorney: 'Lisa Zhang',
    originatingAttorney: 'Lisa Zhang',
    status: 'active',
    openDate: '2024-01-02',
    estimatedValue: 85000,
    actualValue: 32000,
    totalHours: 64,
    totalExpenses: 3500,
    budgetAlert: false,
    billingType: 'hourly',
    hourlyRate: 650,
    currency: 'USD',
    lastActivity: '2024-01-21',
    nextDeadline: '2024-02-20',
    confidential: true,
    conflictChecked: true,
    retainerAmount: 40000,
    retainerBalance: 25000
  }
];

export const sampleInvoices: Invoice[] = [
  {
    id: 'inv-001',
    invoiceNumber: 'INV-2024-001',
    clientId: 'client-001',
    clientName: 'TechCorp Industries',
    matterId: 'matter-001',
    matterTitle: 'Software Licensing Agreement Review',
    invoiceDate: '2024-01-15',
    dueDate: '2024-02-14',
    subtotal: 25000,
    taxAmount: 2000,
    totalAmount: 27000,
    paidAmount: 27000,
    balance: 0,
    status: 'paid',
    paymentTerms: 'Net 30',
    lastPaymentDate: '2024-01-28',
    sentDate: '2024-01-15',
    remindersSent: 0,
    currency: 'USD',
    billingPeriod: 'December 2023',
    lineItems: [
      {
        id: 'li-001',
        description: 'Legal review of software licensing terms',
        type: 'time',
        quantity: 40,
        rate: 500,
        amount: 20000,
        attorney: 'Jennifer Walsh',
        date: '2023-12-15',
        taskCode: 'L100'
      },
      {
        id: 'li-002',
        description: 'Contract negotiation and revisions',
        type: 'time',
        quantity: 10,
        rate: 500,
        amount: 5000,
        attorney: 'Jennifer Walsh',
        date: '2023-12-28',
        taskCode: 'L110'
      }
    ],
    payments: [
      {
        id: 'pay-001',
        invoiceId: 'inv-001',
        clientId: 'client-001',
        amount: 27000,
        paymentDate: '2024-01-28',
        paymentMethod: 'ach',
        referenceNumber: 'ACH-2024-0128-001',
        appliedBy: 'System',
        appliedDate: '2024-01-28'
      }
    ]
  },
  {
    id: 'inv-002',
    invoiceNumber: 'INV-2024-002',
    clientId: 'client-003',
    clientName: 'HealthFirst Medical Group',
    matterId: 'matter-004',
    matterTitle: 'Medical Malpractice Defense',
    invoiceDate: '2024-01-20',
    dueDate: '2024-02-19',
    subtotal: 17500,
    taxAmount: 1400,
    totalAmount: 18900,
    paidAmount: 0,
    balance: 18900,
    status: 'overdue',
    paymentTerms: 'Net 30',
    sentDate: '2024-01-20',
    remindersSent: 2,
    currency: 'USD',
    billingPeriod: 'December 2023',
    lineItems: [
      {
        id: 'li-003',
        description: 'Case preparation and discovery review',
        type: 'time',
        quantity: 25,
        rate: 550,
        amount: 13750,
        attorney: 'Robert Taylor',
        date: '2023-12-20',
        taskCode: 'L200'
      },
      {
        id: 'li-004',
        description: 'Expert witness consultation',
        type: 'expense',
        quantity: 1,
        rate: 3750,
        amount: 3750,
        date: '2023-12-18'
      }
    ],
    payments: []
  },
  {
    id: 'inv-003',
    invoiceNumber: 'INV-2024-003',
    clientId: 'client-004',
    clientName: 'Innovate Startups LLC',
    matterId: 'matter-005',
    matterTitle: 'Series A Funding Round',
    invoiceDate: '2024-01-18',
    dueDate: '2024-02-17',
    subtotal: 19500,
    taxAmount: 1560,
    totalAmount: 21060,
    paidAmount: 10000,
    balance: 11060,
    status: 'partial',
    paymentTerms: 'Net 30',
    sentDate: '2024-01-18',
    remindersSent: 1,
    currency: 'USD',
    billingPeriod: 'January 2024 (Partial)',
    lineItems: [
      {
        id: 'li-005',
        description: 'Term sheet review and negotiation',
        type: 'time',
        quantity: 20,
        rate: 650,
        amount: 13000,
        attorney: 'Lisa Zhang',
        date: '2024-01-10',
        taskCode: 'L300'
      },
      {
        id: 'li-006',
        description: 'Due diligence preparation',
        type: 'time',
        quantity: 10,
        rate: 650,
        amount: 6500,
        attorney: 'Lisa Zhang',
        date: '2024-01-15',
        taskCode: 'L310'
      }
    ],
    payments: [
      {
        id: 'pay-002',
        invoiceId: 'inv-003',
        clientId: 'client-004',
        amount: 10000,
        paymentDate: '2024-01-25',
        paymentMethod: 'credit_card',
        referenceNumber: 'CC-2024-0125-001',
        appliedBy: 'System',
        appliedDate: '2024-01-25'
      }
    ]
  }
];

export const sampleTimeEntries: TimeEntry[] = [
  {
    id: 'time-001',
    matterId: 'matter-001',
    matterTitle: 'Software Licensing Agreement Review',
    clientId: 'client-001',
    clientName: 'TechCorp Industries',
    attorney: 'Jennifer Walsh',
    date: '2024-01-22',
    hours: 3.5,
    rate: 500,
    amount: 1750,
    description: 'Review vendor proposed amendments to licensing terms',
    taskCode: 'L100',
    billable: true,
    billed: false,
    status: 'approved',
    activityType: 'Document Review'
  },
  {
    id: 'time-002',
    matterId: 'matter-002',
    matterTitle: 'IP Portfolio Management',
    clientId: 'client-001',
    clientName: 'TechCorp Industries',
    attorney: 'Michael Chen',
    date: '2024-01-21',
    hours: 2.25,
    rate: 600,
    amount: 1350,
    description: 'Patent application filing preparation',
    taskCode: 'IP100',
    billable: true,
    billed: false,
    status: 'approved',
    activityType: 'Research'
  },
  {
    id: 'time-003',
    matterId: 'matter-003',
    matterTitle: 'Environmental Compliance Audit',
    clientId: 'client-002',
    clientName: 'Global Manufacturing Co.',
    attorney: 'Sarah Martinez',
    date: '2024-01-20',
    hours: 4.0,
    rate: 450,
    amount: 1800,
    description: 'Site inspection and compliance documentation review',
    taskCode: 'ENV100',
    billable: true,
    billed: false,
    status: 'approved',
    activityType: 'Site Visit'
  },
  {
    id: 'time-004',
    matterId: 'matter-004',
    matterTitle: 'Medical Malpractice Defense',
    clientId: 'client-003',
    clientName: 'HealthFirst Medical Group',
    attorney: 'Robert Taylor',
    date: '2024-01-19',
    hours: 6.0,
    rate: 550,
    amount: 3300,
    description: 'Deposition preparation and witness interview',
    taskCode: 'LIT100',
    billable: true,
    billed: false,
    status: 'approved',
    activityType: 'Deposition'
  },
  {
    id: 'time-005',
    matterId: 'matter-005',
    matterTitle: 'Series A Funding Round',
    clientId: 'client-004',
    clientName: 'Innovate Startups LLC',
    attorney: 'Lisa Zhang',
    date: '2024-01-21',
    hours: 2.75,
    rate: 650,
    amount: 1787.50,
    description: 'Investor agreement negotiations',
    taskCode: 'CORP100',
    billable: true,
    billed: false,
    status: 'submitted',
    activityType: 'Negotiation'
  }
];

export const sampleExpenses: Expense[] = [
  {
    id: 'exp-001',
    matterId: 'matter-003',
    matterTitle: 'Environmental Compliance Audit',
    clientId: 'client-002',
    clientName: 'Global Manufacturing Co.',
    attorney: 'Sarah Martinez',
    date: '2024-01-20',
    amount: 875.50,
    description: 'Travel expenses for site inspection',
    category: 'Travel',
    billable: true,
    billed: false,
    receipt: true,
    vendor: 'United Airlines',
    status: 'approved'
  },
  {
    id: 'exp-002',
    matterId: 'matter-004',
    matterTitle: 'Medical Malpractice Defense',
    clientId: 'client-003',
    clientName: 'HealthFirst Medical Group',
    attorney: 'Robert Taylor',
    date: '2024-01-18',
    amount: 2500.00,
    description: 'Medical expert witness consultation fee',
    category: 'Expert Fees',
    billable: true,
    billed: false,
    receipt: true,
    vendor: 'Dr. James Wilson, MD',
    status: 'approved'
  },
  {
    id: 'exp-003',
    matterId: 'matter-002',
    matterTitle: 'IP Portfolio Management',
    clientId: 'client-001',
    clientName: 'TechCorp Industries',
    attorney: 'Michael Chen',
    date: '2024-01-17',
    amount: 1200.00,
    description: 'USPTO filing fees for patent application',
    category: 'Filing Fees',
    billable: true,
    billed: false,
    receipt: true,
    vendor: 'USPTO',
    status: 'approved'
  }
];

export const sampleAttorneys: Attorney[] = [
  {
    id: 'att-001',
    name: 'Jennifer Walsh',
    email: 'jwalsh@ansalaw.com',
    phone: '(555) 100-0001',
    title: 'Partner',
    department: 'Technology Law',
    practiceAreas: ['Technology Law', 'Contract Law', 'Privacy Law'],
    hourlyRate: 500,
    targetHours: 1800,
    actualHours: 1425,
    realization: 92.5,
    status: 'active',
    hireDate: '2015-03-01',
    barNumber: 'NY123456',
    location: 'New York'
  },
  {
    id: 'att-002',
    name: 'Michael Chen',
    email: 'mchen@ansalaw.com',
    phone: '(555) 100-0002',
    title: 'Senior Associate',
    department: 'Intellectual Property',
    practiceAreas: ['Patent Law', 'Trademark Law', 'IP Litigation'],
    hourlyRate: 600,
    targetHours: 1900,
    actualHours: 1650,
    realization: 88.2,
    status: 'active',
    hireDate: '2018-07-15',
    barNumber: 'CA789012',
    location: 'San Francisco'
  },
  {
    id: 'att-003',
    name: 'Sarah Martinez',
    email: 'smartinez@ansalaw.com',
    phone: '(555) 100-0003',
    title: 'Partner',
    department: 'Environmental Law',
    practiceAreas: ['Environmental Law', 'Regulatory Compliance', 'Energy Law'],
    hourlyRate: 450,
    targetHours: 1750,
    actualHours: 1580,
    realization: 85.7,
    status: 'active',
    hireDate: '2012-09-20',
    barNumber: 'MI345678',
    location: 'Detroit'
  },
  {
    id: 'att-004',
    name: 'Robert Taylor',
    email: 'rtaylor@ansalaw.com',
    phone: '(555) 100-0004',
    title: 'Partner',
    department: 'Litigation',
    practiceAreas: ['Healthcare Litigation', 'Medical Malpractice', 'Professional Liability'],
    hourlyRate: 550,
    targetHours: 1850,
    actualHours: 1720,
    realization: 91.3,
    status: 'active',
    hireDate: '2010-01-10',
    barNumber: 'TX901234',
    location: 'Houston'
  },
  {
    id: 'att-005',
    name: 'Lisa Zhang',
    email: 'lzhang@ansalaw.com',
    phone: '(555) 100-0005',
    title: 'Senior Associate',
    department: 'Corporate',
    practiceAreas: ['Corporate Finance', 'M&A', 'Securities Law'],
    hourlyRate: 650,
    targetHours: 2000,
    actualHours: 1850,
    realization: 89.8,
    status: 'active',
    hireDate: '2017-04-03',
    barNumber: 'CA567890',
    location: 'San Francisco'
  }
];

export const sampleActivities: Activity[] = [
  {
    id: 'act-001',
    type: 'meeting',
    title: 'Client Meeting - Contract Review',
    description: 'Meeting with TechCorp to discuss licensing agreement terms',
    clientId: 'client-001',
    clientName: 'TechCorp Industries',
    matterId: 'matter-001',
    matterTitle: 'Software Licensing Agreement Review',
    attorney: 'Jennifer Walsh',
    date: '2024-01-25',
    duration: 120,
    status: 'scheduled',
    priority: 'high',
    billable: true,
    reminder: '30 minutes',
    location: 'Conference Room A',
    participants: ['Jennifer Walsh', 'Sarah Johnson', 'Michael Roberts']
  },
  {
    id: 'act-002',
    type: 'court',
    title: 'Motion Hearing',
    description: 'Motion to dismiss hearing in medical malpractice case',
    clientId: 'client-003',
    clientName: 'HealthFirst Medical Group',
    matterId: 'matter-004',
    matterTitle: 'Medical Malpractice Defense',
    attorney: 'Robert Taylor',
    date: '2024-02-10',
    duration: 180,
    status: 'scheduled',
    priority: 'urgent',
    billable: true,
    reminder: '1 day',
    location: 'Harris County Courthouse, Room 302',
    participants: ['Robert Taylor', 'Dr. Emily Watson']
  },
  {
    id: 'act-003',
    type: 'call',
    title: 'Investor Call',
    description: 'Conference call with Series A investors',
    clientId: 'client-004',
    clientName: 'Innovate Startups LLC',
    matterId: 'matter-005',
    matterTitle: 'Series A Funding Round',
    attorney: 'Lisa Zhang',
    date: '2024-01-24',
    duration: 60,
    status: 'completed',
    priority: 'high',
    billable: true,
    participants: ['Lisa Zhang', 'Alex Thompson', 'Investment Partners']
  },
  {
    id: 'act-004',
    type: 'research',
    title: 'Environmental Regulation Research',
    description: 'Research new EPA regulations affecting manufacturing',
    clientId: 'client-002',
    clientName: 'Global Manufacturing Co.',
    matterId: 'matter-003',
    matterTitle: 'Environmental Compliance Audit',
    attorney: 'Sarah Martinez',
    date: '2024-01-23',
    duration: 240,
    status: 'completed',
    priority: 'medium',
    billable: true
  },
  {
    id: 'act-005',
    type: 'filing',
    title: 'Patent Application Filing',
    description: 'File continuation patent application with USPTO',
    clientId: 'client-001',
    clientName: 'TechCorp Industries',
    matterId: 'matter-002',
    matterTitle: 'IP Portfolio Management',
    attorney: 'Michael Chen',
    date: '2024-01-26',
    status: 'scheduled',
    priority: 'high',
    billable: true,
    reminder: '2 hours'
  }
];

// Dashboard summary data
export const dashboardData = {
  totalClients: sampleClients.length,
  activeClients: sampleClients.filter(c => c.status === 'active').length,
  overdueClients: sampleClients.filter(c => c.status === 'overdue').length,
  totalOutstanding: sampleClients.reduce((sum, c) => sum + c.openBalance, 0),
  totalBilled: sampleClients.reduce((sum, c) => sum + c.totalBilled, 0),
  activeMatters: sampleMatters.filter(m => m.status === 'active').length,
  totalMatters: sampleMatters.length,
  unbilledTime: sampleTimeEntries.filter(t => !t.billed).reduce((sum, t) => sum + t.amount, 0),
  unbilledExpenses: sampleExpenses.filter(e => !e.billed).reduce((sum, e) => sum + e.amount, 0),
  recentInvoices: sampleInvoices.slice(0, 5),
  upcomingActivities: sampleActivities.filter(a => a.status === 'scheduled').slice(0, 5)
};

export default {
  clients: sampleClients,
  matters: sampleMatters,
  invoices: sampleInvoices,
  timeEntries: sampleTimeEntries,
  expenses: sampleExpenses,
  attorneys: sampleAttorneys,
  activities: sampleActivities,
  dashboard: dashboardData
};