export interface CompanyAddress {
    addressType: 'Headquarters' | 'Office' | 'Other';
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
    isPrimary: boolean;
  }
  
  export interface CompanyContact {
    contactName: string;
    designation?: string;
    email: string;
    phoneNumber: string;
    isPrimary: boolean;
  }
  
  export interface PersonalInfo {
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
    companyName: string;
  }
  
  export interface CompanyDetails {
    description: string;
    industry: string;
    websiteUrl: string;
    foundedYear: number | string;
    companySize: '1-10' | '11-50' | '51-200' | '201-500' | '501-1000' | '1001-5000' | '5001-10000' | '10000+';
    logoUrl: string;
  }
  
  export interface CompanyRegistrationState {
    step: number;
    personalInfo: PersonalInfo;
    companyDetails: CompanyDetails;
    addresses: CompanyAddress[];
    contacts: CompanyContact[];
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
    isRegistered: boolean;
    registeredEmail: string | null;
    showEmailModal: boolean;
    verificationOtp: string;
  }
  
  export const companySizeOptions = [
    '1-10',
    '11-50',
    '51-200',
    '201-500',
    '501-1000',
    '1001-5000',
    '5001-10000',
    '10000+'
  ] as const;
  
  export const addressTypeOptions = ['Headquarters', 'Office', 'Other'] as const;
  
  export const industries = [
    'Information Technology',
    'Finance',
    'Healthcare',
    'Manufacturing',
    'Retail',
    'Education',
    'Real Estate',
    'Hospitality',
    'Automotive',
    'Construction',
    'Media & Entertainment',
    'Telecommunications',
    'Transportation',
    'Energy',
    'Agriculture',
    'Pharmaceuticals',
    'Biotechnology',
    'E-commerce',
    'Consulting',
    'Other'
  ];