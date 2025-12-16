export interface ContactFormData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface RegistrationFormData {
  name: string;
  email: string;
  phone: string;
  experience?: string;
  sessionPreference: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}
