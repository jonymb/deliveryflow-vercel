import { DeliveryOrder, User } from "../domain/entities";

const USERS_KEY = "deliveryflow:users";
const DELIVERIES_KEY = "deliveryflow:deliveries";

const read = <T>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;

  const value = localStorage.getItem(key);

  if (!value) return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

const write = <T>(key: string, value: T): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
};

export const storage = {
  getUsers: () => read<User[]>(USERS_KEY, []),
  setUsers: (users: User[]) => write(USERS_KEY, users),
  getDeliveries: () => read<DeliveryOrder[]>(DELIVERIES_KEY, []),
  setDeliveries: (deliveries: DeliveryOrder[]) => write(DELIVERIES_KEY, deliveries),
  clear: () => {
    localStorage.removeItem(USERS_KEY);
    localStorage.removeItem(DELIVERIES_KEY);
    localStorage.removeItem("deliveryflow:currentUser");
  }
};
