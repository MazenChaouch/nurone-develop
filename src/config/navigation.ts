export type NavItem = {
  label: string;
  href:  string;
  external?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "Home",         href: "#" },
  { label: "Labs",         href: "/labs/foundation" },
  { label: "The System",  href: "/the-system" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "How it works", href: "#how-it-works" },
  { label: "FAQ",          href: "#faq" },
  { label: "Blog",         href: "/blog" },
];

export const footerNav: Record<string, NavItem[]> = {
  Product: [
    { label: "Features",   href: "#features" },
    { label: "Pricing",    href: "#pricing" },
    { label: "Changelog",  href: "/changelog" },
    { label: "Roadmap",    href: "/roadmap" },
  ],
  Company: [
    { label: "About",    href: "/about" },
    { label: "Blog",     href: "/blog" },
    { label: "Careers",  href: "/careers" },
    { label: "Contact",  href: "/contact" },
  ],
  Legal: [
    { label: "Privacy",  href: "/privacy" },
    { label: "Terms",    href: "/terms" },
    { label: "Cookies",  href: "/cookies" },
  ],
};
