export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingTier {
  name: string;
  subtitle: string;
  price: string;
  features: PricingFeature[];
  isPopular?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  iconName: string;
}

export interface PainPoint {
  title: string;
  description: string;
  iconName: string;
}