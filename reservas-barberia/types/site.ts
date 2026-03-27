export type NavItem = {
  label: string;
  href: string;
};

export type SocialLinks = {
  instagramHandle?: string;
  instagramUrl?: string;
  tiktokHandle?: string;
  tiktokUrl?: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: string;
  image: string;
  featured?: boolean;
  active?: boolean;
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export type Testimonial = {
  id: string;
  name: string;
  comment: string;
  rating: 1 | 2 | 3 | 4 | 5;
  avatar?: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type Benefit = {
  id: string;
  title: string;
  description: string;
  icon: "coffee" | "sparkles" | "calendar" | "badge-check";
};

export type WhatsAppConfig = {
  number: string;
  defaultMessage: string;
};

export type SiteConfig = {
  businessName: string;
  categoryLabel: string;
  logo: {
    wordmarkTop: string;
    wordmarkBottom: string;
  };
  hoursLabel: string;
  addressLabel: string;
  email: string;
  socials: SocialLinks;
  navItems: NavItem[];
  hero: {
    title: string;
    subtitleLines: string[];
    image: { src: string; alt: string };
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  about: {
    title: string;
    description: string;
  };
  finalCta: {
    title: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  footer: {
    blurb: string;
  };
};
