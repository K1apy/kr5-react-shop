import { CATEGORIES } from "../utils/productUtils";
const apiBase = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
const mockUrl = `${import.meta.env.BASE_URL}products.json`;

function validateProducts(value) {
  if (!Array.isArray(value))
    throw new Error("В ответе каталога должен быть список товаров.");
  const ids = new Set();
  value.forEach((product) => {
    if (
      !product ||
      !Number.isSafeInteger(product.id) ||
      product.id < 1 ||
      ids.has(product.id) ||
      typeof product.title !== "string" ||
      !product.title.trim() ||
      !Object.hasOwn(CATEGORIES, product.category) ||
      typeof product.price !== "number" ||
      !Number.isFinite(product.price) ||
      product.price < 0 ||
      typeof product.isAvailable !== "boolean" ||
      typeof product.image !== "string" ||
      !/^[a-z0-9-]+$/.test(product.image) ||
      typeof product.alt !== "string" ||
      typeof product.description !== "string" ||
      typeof product.care !== "string" ||
      typeof product.badge !== "string" ||
      typeof product.featured !== "boolean" ||
      !Array.isArray(product.specs) ||
      product.specs.some(
        (pair) =>
          !Array.isArray(pair) ||
          pair.length !== 2 ||
          pair.some((entry) => typeof entry !== "string"),
      ) ||
      (product.oldPrice !== null &&
        (typeof product.oldPrice !== "number" ||
          !Number.isFinite(product.oldPrice) ||
          product.oldPrice < 0))
    ) {
      throw new Error("В каталоге обнаружены некорректные данные товара.");
    }
    if (
      new Set(product.specs.map(([label]) => label)).size !==
      product.specs.length
    )
      throw new Error("Названия характеристик товара должны быть уникальными.");
    ids.add(product.id);
  });
  return value;
}

async function requestJson(url, signal, allowMissing = false) {
  let response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error(
      "Не удалось загрузить данные. Проверьте соединение и повторите попытку.",
    );
  }
  if (allowMissing && response.status === 404) return null;
  if (!response.ok)
    throw new Error("Источник данных временно недоступен. Попробуйте ещё раз.");
  try {
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error(
      "Не удалось прочитать данные каталога: ожидается корректный JSON.",
    );
  }
}
export async function getProducts({ signal } = {}) {
  return validateProducts(
    await requestJson(apiBase ? `${apiBase}/products` : mockUrl, signal),
  );
}
export async function getProductById(productId, { signal } = {}) {
  const id = Number(productId);
  if (!Number.isSafeInteger(id) || id < 1) return null;
  if (apiBase) {
    const value = await requestJson(
      `${apiBase}/products/${encodeURIComponent(id)}`,
      signal,
      true,
    );
    return value ? validateProducts([value])[0] : null;
  }
  const products = await getProducts({ signal });
  return products.find((product) => product.id === id) || null;
}
