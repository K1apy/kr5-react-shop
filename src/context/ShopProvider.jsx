import { useCallback, useEffect, useState } from "react";
import { getProducts } from "../api/productsApi";
import { calculateTotals, MAX_QUANTITY } from "../utils/productUtils";
import {
  normalizeShopState,
  readShopState,
  SHOP_STORAGE_KEY,
  writeShopState,
} from "../utils/storage";
import { ShopContext } from "./ShopContext";

export default function ShopProvider({ children }) {
  const [initial] = useState(readShopState);
  const [stored, setStored] = useState(initial.state);
  const [storageAvailable, setStorageAvailable] = useState(initial.available);
  const [resource, setResource] = useState({
    version: -1,
    products: [],
    status: "loading",
    error: "",
  });
  const [requestVersion, setRequestVersion] = useState(0);
  const [notice, setNotice] = useState(null);
  const notify = useCallback((text) => setNotice({ text }), []);
  const reloadProducts = useCallback(
    () => setRequestVersion((value) => value + 1),
    [],
  );
  const products = resource.products;
  const status =
    resource.version === requestVersion ? resource.status : "loading";
  const error = status === "error" ? resource.error : "";

  useEffect(() => {
    const controller = new AbortController();
    getProducts({ signal: controller.signal })
      .then((data) => {
        if (controller.signal.aborted) return;
        setStored((current) => normalizeShopState(current, data));
        setResource({
          version: requestVersion,
          products: data,
          status: "ready",
          error: "",
        });
      })
      .catch((failure) => {
        if (failure.name === "AbortError" || controller.signal.aborted) return;
        setResource((current) => ({
          ...current,
          version: requestVersion,
          status: "error",
          error: failure.message,
        }));
      });
    return () => controller.abort();
  }, [requestVersion]);

  useEffect(() => {
    let active = true;
    Promise.resolve(writeShopState(stored)).then((available) => {
      if (active) setStorageAvailable(available);
    });
    return () => {
      active = false;
    };
  }, [stored]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 6000);
    return () => clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    const receive = (event) => {
      if (event.key !== SHOP_STORAGE_KEY && event.key !== null) return;
      const saved = readShopState();
      const next = normalizeShopState(
        saved.state,
        status === "ready" ? products : undefined,
      );
      setStored((current) =>
        JSON.stringify(current) === JSON.stringify(next) ? current : next,
      );
      setStorageAvailable(saved.available);
    };
    window.addEventListener("storage", receive);
    return () => window.removeEventListener("storage", receive);
  }, [products, status]);

  function addToCart(id) {
    const product = products.find((entry) => entry.id === id);
    if (status !== "ready") {
      notify("Дождитесь загрузки каталога.");
      return;
    }
    if (!product?.isAvailable) {
      notify("Этого товара сейчас нет в наличии.");
      return;
    }
    if (stored.cart.find((item) => item.id === id)?.quantity >= MAX_QUANTITY) {
      notify("Можно выбрать не больше 10 штук одного товара.");
      return;
    }
    setStored((current) => {
      const exists = current.cart.some((item) => item.id === id);
      const cart = exists
        ? current.cart.map((item) =>
            item.id === id
              ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + 1) }
              : item,
          )
        : [...current.cart, { id, quantity: 1 }];
      return { ...current, cart };
    });
    notify(`Добавлено в корзину: ${product.title}.`);
  }
  function setQuantity(id, quantity) {
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > MAX_QUANTITY
    ) {
      notify("Количество должно быть целым числом от 1 до 10.");
      return false;
    }
    setStored((current) => ({
      ...current,
      cart: current.cart.map((item) =>
        item.id === id ? { ...item, quantity } : item,
      ),
    }));
    return true;
  }
  function removeFromCart(id) {
    setStored((current) => ({
      ...current,
      cart: current.cart.filter((item) => item.id !== id),
    }));
    notify("Товар удалён из корзины.");
  }
  function clearCart() {
    setStored((current) => ({ ...current, cart: [], promo: "" }));
    notify("Корзина очищена.");
  }
  function toggleFavorite(id) {
    const product = products.find((entry) => entry.id === id);
    if (!product) return;
    const wasSelected = stored.favorites.includes(id);
    setStored((current) => ({
      ...current,
      favorites: current.favorites.includes(id)
        ? current.favorites.filter((value) => value !== id)
        : [...current.favorites, id],
    }));
    notify(
      `${wasSelected ? "Убрано из избранного" : "В избранном"}: ${product.title}.`,
    );
  }
  function setPromo(value) {
    setStored((current) => ({
      ...current,
      promo: value === "GREEN10" ? value : "",
    }));
  }

  const totals = calculateTotals(products, stored.cart, stored.promo);
  const value = {
    products,
    status,
    error,
    reloadProducts,
    storageAvailable,
    ...stored,
    totals,
    addToCart,
    setQuantity,
    removeFromCart,
    clearCart,
    toggleFavorite,
    setPromo,
    notify,
  };
  return (
    <ShopContext.Provider value={value}>
      {children}
      <div
        className="container site-status"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {notice?.text}
      </div>
    </ShopContext.Provider>
  );
}
