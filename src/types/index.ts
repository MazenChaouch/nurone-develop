// ─── UI component types ───────────────────────────────────────────────────────

export type Size    = "xs" | "sm" | "md" | "lg" | "xl";
export type Variant = "primary" | "ghost" | "glass" | "outline" | "destructive" | "link";

export interface WithClassName {
  className?: string;
}

export interface WithChildren {
  children: React.ReactNode;
}

// ─── Section types ────────────────────────────────────────────────────────────

export interface SectionProps extends WithClassName, WithChildren {
  id?: string;
}

export interface StatItem {
  value:  string;
  label:  string;
  suffix?: string;
}

export interface ProcessStep {
  step:        number;
  title:       string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer:   string;
}

export interface Testimonial {
  name:    string;
  role:    string;
  company: string;
  content: string;
  avatar?: string;
}
