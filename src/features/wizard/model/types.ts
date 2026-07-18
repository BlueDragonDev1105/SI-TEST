export type ServiceItem = { name: string; quantity: number; notes: string };
export type FormValues = {
  fullName: string;
  contactNumber: string;
  email: string;
  services: ServiceItem[];
};
export type Draft = {
  schemaVersion: number;
  currentStep: number;
  values: FormValues;
  savedAt: string;
};
export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'failure';
export type HydrationStatus = 'loading' | 'ready';
