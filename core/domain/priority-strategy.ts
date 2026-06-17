import { DeliveryUrgency } from "./entities";

export interface DeliveryPriorityStrategy {
  calculate(): number;
}

export class StandardPriorityStrategy implements DeliveryPriorityStrategy {
  calculate(): number {
    return 1;
  }
}

export class ExpressPriorityStrategy implements DeliveryPriorityStrategy {
  calculate(): number {
    return 2;
  }
}

export class CriticalPriorityStrategy implements DeliveryPriorityStrategy {
  calculate(): number {
    return 3;
  }
}

export class DeliveryPriorityFactory {
  static create(urgency: DeliveryUrgency): DeliveryPriorityStrategy {
    const strategies: Record<DeliveryUrgency, DeliveryPriorityStrategy> = {
      standard: new StandardPriorityStrategy(),
      express: new ExpressPriorityStrategy(),
      critical: new CriticalPriorityStrategy()
    };

    return strategies[urgency];
  }
}
