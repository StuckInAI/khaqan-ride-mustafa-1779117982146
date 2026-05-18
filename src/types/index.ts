export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  icon: string;
  tag?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  avatar: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type City = {
  name: string;
  country: string;
};

export type Feature = {
  title: string;
  description: string;
  icon: string;
};

export type AppStep = {
  step: number;
  title: string;
  description: string;
};
