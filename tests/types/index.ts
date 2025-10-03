/**
 * Common Type Definitions
 */

export interface UserData {
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  day: string;
  month: string;
  year: string;
  company: string;
  address: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ProductData {
  id: number;
  name: string;
  price: string;
  category: string;
  brand: string;
}

