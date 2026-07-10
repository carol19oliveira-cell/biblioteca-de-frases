export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimony {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  topic: string; // 'Evolução musical', 'Novas ideias', 'Facilidade de estudo'
}

export interface BonusItem {
  id: string;
  title: string;
  description: string;
  value: string;
  badge: string;
  iconName: string;
}

export interface CarouselItem {
  id: string;
  title: string;
  description: string;
  image: string;
  type: string; // 'members', 'organization', 'phrases', 'content'
}

export interface NotificationItem {
  name: string;
  location: string;
  product: string;
  timeAgo: string;
}
