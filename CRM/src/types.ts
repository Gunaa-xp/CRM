export interface Customer {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  stage: 'Lead' | 'Prospect' | 'Customer' | 'Lost';
  owner: string;
  value: number;
  createdDate: string;
}

export interface CustomerFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  stage: Customer['stage'];
  owner: string;
  value: number;
}