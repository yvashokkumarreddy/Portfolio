export interface NavItem {
  label: string;
  path: string;
  shortcut?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';
