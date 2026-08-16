export interface DeliverableItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
  iconName: string;
  image?: string;
}

export interface TransformationItem {
  id: string;
  name: string;
  age: number;
  city: string;
  result: string;
  duration: string;
  testimonial: string;
  tag: string;
  beforeImg: string;
  afterImg: string;
}

export interface PressArticle {
  id: string;
  portal: string;
  logoText: string;
  headline: string;
  badge: string;
  link: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  popular?: boolean;
  installments: string;
  pricePerMonth: string;
  totalCash: string;
  period: string;
  features: string[];
  ctaText: string;
  checkoutUrl: string;
}
