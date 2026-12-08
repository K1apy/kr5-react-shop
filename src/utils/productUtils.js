export const CATEGORIES = {
  everyday: "В дорогу",
  home: "Для дома",
  outdoor: "На природу",
};
export const MAX_QUANTITY = 10;
const formatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});
export const money = (value) => formatter.format(value);
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`;
export const normalizeText = (value) =>
  value.trim().toLocaleLowerCase("ru").replaceAll("ё", "е");

export function selectProducts(products, filters, favorites = []) {
  const search = normalizeText(filters.search);
  const filtered = products.filter(
    (product) =>
      normalizeText(product.title).includes(search) &&
      (filters.category === "all" || product.category === filters.category) &&
      (filters.price === "any" ||
        (filters.price === "low" && product.price <= 1000) ||
        (filters.price === "high" && product.price > 1000)) &&
      (!filters.available || product.isAvailable) &&
      (!filters.favorites || favorites.includes(product.id)),
  );
  const sorted = [...filtered];
  if (filters.sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (filters.sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  if (filters.sort === "title")
    sorted.sort((a, b) => a.title.localeCompare(b.title, "ru"));
  return sorted;
}

export function calculateTotals(products, cart, promo, delivery = "pickup") {
  const lines = cart.flatMap((item) => {
    const product = products.find(
      (entry) => entry.id === item.id && entry.isAvailable,
    );
    return product ? [{ product, quantity: item.quantity }] : [];
  });
  const subtotal = lines.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const count = lines.reduce((sum, item) => sum + item.quantity, 0);
  const discount = promo === "GREEN10" ? Math.round(subtotal * 0.1) : 0;
  const shipping = count > 0 && delivery === "courier" ? 300 : 0;
  return {
    lines,
    subtotal,
    count,
    discount,
    shipping,
    total: subtotal - discount + shipping,
  };
}
