export interface NavItem {
  id: string;
  label: string;
  href: string;
  target: string;
  children: NavItem[];
}

export interface SiteBrand {
  name: string;
  logo: { url: string; alt: string; width: number; height: number } | null;
}

export interface NavbarSettings {
  downloadLabel: string;
  downloadUrl: string;
}

export interface MegaHeaderProps {
  items: NavItem[];
  brand: SiteBrand;
  navSettings: NavbarSettings;
}
