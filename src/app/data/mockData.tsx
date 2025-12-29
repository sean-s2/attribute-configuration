import { TestIdentity } from '../components/types';

export const MOCK_IDENTITIES: TestIdentity[] = [
  {
    // Identity 1: Standard FTE in North America
    id: 'emp001',
    name: 'John Doe',
    attributes: {
      firstname: 'John',
      lastname: 'Doe',
      identityType: 'FTE',
      division: 'North America',
      email: 'john.doe@company.com',
      
      // Mapped attributes
      department: 'Engineering',
      title: 'Senior Software Engineer',
      manager: 'sarah.johnson@company.com',
      phone: '+1-415-555-0123',
      mobile: '+1-415-555-0124',
      description: 'Senior engineer focusing on backend systems',
      office: 'San Francisco HQ'
    }
  },
  
  {
    // Identity 2: Contractor in North America
    id: 'ctr001',
    name: 'Jane Smith',
    attributes: {
      firstname: 'Jane',
      lastname: 'Smith',
      identityType: 'Contractor',
      division: 'North America',
      email: 'jane.smith@company.com',
      
      // Mapped attributes
      department: 'Marketing',
      title: 'Marketing Consultant',
      manager: 'david.lee@company.com',
      phone: '+1-212-555-0234',
      mobile: '+1-212-555-0235',
      description: 'Contract marketing specialist for Q1-Q2 campaigns',
      office: 'New York Office'
    }
  },
  
  {
    // Identity 3: FTE in Europe (long name for truncation testing)
    id: 'emp002',
    name: 'Christopher Anderson',
    attributes: {
      firstname: 'Christopher',
      lastname: 'Anderson',
      identityType: 'FTE',
      division: 'Europe',
      email: 'christopher.anderson@company.com',
      
      // Mapped attributes
      department: 'Sales',
      title: 'Sales Director',
      manager: 'emma.wilson@company.com',
      phone: '+44-20-7123-4567',
      mobile: '+44-77-1234-5678',
      description: 'Leading EMEA sales operations',
      office: 'London Office'
    }
  },
  
  {
    // Identity 4: Contractor in South America
    id: 'ctr002',
    name: 'Maria Garcia',
    attributes: {
      firstname: 'Maria',
      lastname: 'Garcia',
      identityType: 'Contractor',
      division: 'South America',
      email: 'maria.garcia@company.com',
      
      // Mapped attributes
      department: 'Engineering',
      title: 'DevOps Engineer',
      manager: 'carlos.rodriguez@company.com',
      phone: '+55-11-3456-7890',
      mobile: '+55-11-9876-5432',
      description: 'Infrastructure and deployment automation specialist',
      office: 'São Paulo Office'
    }
  },
  
  {
    // Identity 5: FTE with short name (APAC)
    id: 'emp003',
    name: 'Alex Chen',
    attributes: {
      firstname: 'Alex',
      lastname: 'Chen',
      identityType: 'FTE',
      division: 'APAC',
      email: 'alex.chen@company.com',
      
      // Mapped attributes
      department: 'IT',
      title: 'IT Support Specialist',
      manager: 'robert.kim@company.com',
      phone: '+65-6789-1234',
      mobile: '+65-9876-5432',
      description: 'End user support and helpdesk management',
      office: 'Singapore Office'
    }
  },
  
  {
    // Identity 6: Senior leadership
    id: 'emp004',
    name: 'Sarah Johnson',
    attributes: {
      firstname: 'Sarah',
      lastname: 'Johnson',
      identityType: 'FTE',
      division: 'North America',
      email: 'sarah.johnson@company.com',
      
      // Mapped attributes
      department: 'Engineering',
      title: 'VP of Engineering',
      manager: 'ceo@company.com',
      phone: '+1-415-555-0111',
      mobile: '+1-415-555-0112',
      description: 'Executive leadership for all engineering teams',
      office: 'San Francisco HQ'
    }
  }
];

export const AVAILABLE_INPUTS = [
  { value: 'identity.firstname', label: 'First Name', category: 'Identity' },
  { value: 'identity.lastname', label: 'Last Name', category: 'Identity' },
  { value: 'identity.email', label: 'Email', category: 'Identity' },
  { value: 'identity.name', label: 'Full Name', category: 'Identity' },
  { value: 'identity.identityType', label: 'Identity Type', category: 'Identity' },
  { value: 'identity.department', label: 'Department', category: 'Identity' },
  { value: 'identity.division', label: 'Division', category: 'Identity' },
  { value: 'identity.title', label: 'Title', category: 'Identity' },
  { value: 'identity.manager', label: 'Manager', category: 'Identity' },
  { value: 'identity.phone', label: 'Phone', category: 'Identity' },
  { value: 'identity.mobile', label: 'Mobile', category: 'Identity' },
  { value: 'identity.description', label: 'Description', category: 'Identity' },
  { value: 'identity.office', label: 'Office', category: 'Identity' },
  { value: 'ad.username', label: 'AD Username', category: 'Active Directory' },
  { value: 'ad.domain', label: 'AD Domain', category: 'Active Directory' },
  { value: 'okta.username', label: 'Okta Username', category: 'Okta' },
  { value: 'okta.email', label: 'Okta Email', category: 'Okta' },
];

export const AVAILABLE_APPS = [
  'Active Directory',
  'Okta',
  'Azure AD',
  'Salesforce',
  'Workday'
];
