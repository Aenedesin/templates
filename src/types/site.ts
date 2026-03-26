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
  featured: boolean;
  active: boolean;
};

export type GalleryImage = {
  src: string;
  alt: string;
};

export type Testimonial = {
  name: string;
  comment: string;
  rating: 1 | 2 | 3 | 4 | 5;
  avatar?: string;
};

export type WhatsAppConfig = {
  number: string;
  defaultMessage: string;
};

export type SiteConfig = {
  businessName: string;
  category: string;
  logo: {
    wordmarkTop: string;
    wordmarkBottom: string;
    imageSrc?: string;
    imageAlt?: string;
  };
  navItems: NavItem[];
  badges: string[];
  hoursLabel: string;
  addressLabel: string;
  email: string;
  socials: SocialLinks;
  hero: {
    title: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    image: { src: string; alt: string };
  };
  about: {
    title: string;
    description: string;
    bullets: string[];
    image: { src: string; alt: string };
  };
  finalCta: {
    title: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  reservation: {
    title: string;
    subtitle: string;
    barbers: { id: string; name: string }[];
  };
  footer: {
    blurb: string;
  };
};
