export interface ContactRequest {
  name: string;
  email: string;
  service: string;
  message: string;
}

export type ContactStatus = 'idle' | 'sending' | 'sent' | 'failed';

export interface ContactState {
  status: ContactStatus;
}