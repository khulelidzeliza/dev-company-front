export interface CompanyInfo {
  name: string;
  email: string;
  phone: string;
  links: SocialLink[];
}

export interface SocialLink {
  label: string;
  url: string;
}