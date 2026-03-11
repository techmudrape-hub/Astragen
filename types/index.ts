// Service-related interfaces
export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  services: Service[];
}

export interface ServicesData {
  categories: ServiceCategory[];
}

// Component props interfaces
export interface HeroSectionProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  overlay?: boolean;
}

export interface ServiceCardProps {
  service: Service;
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormProps {
  onSubmit?: (data: ContactFormData) => Promise<void>;
}

// Navbar and Footer interfaces
export interface NavItem {
  label: string;
  href: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

// Business model interfaces
export interface RevenueModel {
  title: string;
  description: string;
  features: string[];
}
