/**
 * Premium subscription facade (monthly / yearly). The plan is RevenueCat on
 * top of App Store and Google Play billing; it needs store accounts and a
 * development build, so until then this stub reports that nothing is for sale.
 */
export type PremiumPeriod = 'monthly' | 'yearly';

export interface PremiumProduct {
  id: string;
  period: PremiumPeriod;
  priceLabel: string;
}

export interface SubscriptionProvider {
  isPremium(): Promise<boolean>;
  getProducts(): Promise<PremiumProduct[]>;
  purchase(productId: string): Promise<boolean>;
  restore(): Promise<boolean>;
}

const unavailable: SubscriptionProvider = {
  isPremium: async () => false,
  getProducts: async () => [],
  purchase: async () => false,
  restore: async () => false,
};

let provider: SubscriptionProvider = unavailable;

export function setSubscriptionProvider(next: SubscriptionProvider) {
  provider = next;
}

export const subscriptions = {
  isPremium: () => provider.isPremium(),
  getProducts: () => provider.getProducts(),
  purchase: (productId: string) => provider.purchase(productId),
  restore: () => provider.restore(),
};
