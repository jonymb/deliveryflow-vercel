import { DeliveryUrgency } from "./entities";

export interface PricingStrategy {
  calculate(basePrice: number): number;
}

export class StandardPricingStrategy implements PricingStrategy {
  calculate(basePrice: number): number {
    return basePrice;
  }
}

export class ExpressPricingStrategy implements PricingStrategy {
  calculate(basePrice: number): number {
    return basePrice * 1.35;
  }
}

export class CriticalPricingStrategy implements PricingStrategy {
  calculate(basePrice: number): number {
    return basePrice * 1.75;
  }
}

export class PricingStrategyFactory {
  static create(urgency: DeliveryUrgency): PricingStrategy {
    const strategies: Record<DeliveryUrgency, PricingStrategy> = {
      standard: new StandardPricingStrategy(),
      express: new ExpressPricingStrategy(),
      critical: new CriticalPricingStrategy()
    };

    return strategies[urgency];
  }
}
