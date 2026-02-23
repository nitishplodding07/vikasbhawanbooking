export interface MenuItemConfig {
  text: string;
  icon: string;
  path: string;
}

export interface MenuSectionConfig {
  label: string;
  items: MenuItemConfig[];
}

/** Public site nav links (for Navbar) */
export interface PublicNavLink {
  label: string;
  path: string;
}

export const publicNavLinks: PublicNavLink[] = [
  { label: "Public Calendar", path: "/availability" },
  { label: "Guidelines", path: "/guidelines" },
  { label: "Tariff", path: "/tariff" },
];

export const adminMenuSections: MenuSectionConfig[] = [
  {
    label: "Main",
    items: [
      { text: "Dashboard", icon: "lucide:layout-dashboard", path: "/dashboard" },
    ],
  },
  
];
