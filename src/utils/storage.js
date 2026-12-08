import { MAX_QUANTITY } from "./productUtils";
export const SHOP_STORAGE_KEY = "green-shop-v5";
export const DRAFT_STORAGE_KEY = "green-shop-v5-draft";
export const emptyShopState = () => ({ cart: [], favorites: [], promo: "" });

export function normalizeShopState(value, products) {
  if (!value || typeof value !== "object" || Array.isArray(value))
    return emptyShopState();
  const known = products
    ? new Map(products.map((product) => [product.id, product]))
    : null;
  const validId = (id) =>
    Number.isSafeInteger(id) && id > 0 && (!known || known.has(id));
  const quantities = new Map();
  if (Array.isArray(value.cart)) {
    value.cart.slice(0, 100).forEach((item) => {
      if (
        !item ||
        !validId(item.id) ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1
      )
        return;
      if (known && !known.get(item.id).isAvailable) return;
      quantities.set(
        item.id,
        Math.min(MAX_QUANTITY, item.quantity + (quantities.get(item.id) || 0)),
      );
    });
  }
  const favorites = Array.isArray(value.favorites)
    ? [...new Set(value.favorites.slice(0, 100).filter(validId))]
    : [];
  return {
    cart: Array.from(quantities, ([id, quantity]) => ({ id, quantity })),
    favorites,
    promo: value.promo === "GREEN10" ? "GREEN10" : "",
  };
}

export function readShopState() {
  try {
    const raw = localStorage.getItem(SHOP_STORAGE_KEY);
    try {
      return {
        state: normalizeShopState(raw ? JSON.parse(raw) : null),
        available: true,
      };
    } catch {
      return { state: emptyShopState(), available: true };
    }
  } catch {
    return { state: emptyShopState(), available: false };
  }
}
export function writeShopState(state) {
  try {
    localStorage.setItem(SHOP_STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
export function readOrderDraft() {
  try {
    const value = JSON.parse(localStorage.getItem(DRAFT_STORAGE_KEY) || "null");
    if (!value || value.save !== true) return null;
    const text = (key, length) =>
      typeof value[key] === "string" ? value[key].slice(0, length) : "";
    return {
      name: text("name", 80),
      email: text("email", 120),
      phone: text("phone", 30),
      topic: ["order", "question", "care"].includes(value.topic)
        ? value.topic
        : "",
      comment: text("comment", 1000),
      delivery: value.delivery === "courier" ? "courier" : "pickup",
    };
  } catch {
    return null;
  }
}
export function writeOrderDraft(values) {
  try {
    const { name, email, phone, topic, comment, delivery } = values;
    localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({
        save: true,
        name,
        email,
        phone,
        topic,
        comment,
        delivery,
      }),
    );
    return true;
  } catch {
    return false;
  }
}
export function clearOrderDraft() {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
