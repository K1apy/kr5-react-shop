import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi";
import { useShop } from "../hooks/useShop";
import { CATEGORIES, money } from "../utils/productUtils";
import PageHeading from "../components/PageHeading";
import ProductImage from "../components/ProductImage";
import ProductSpecs from "../components/ProductSpecs";
import FavoriteButton from "../components/FavoriteButton";
import AddToCartButton from "../components/AddToCartButton";
import DeliveryModal from "../components/DeliveryModal";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

export default function ProductPage() {
  const { productId } = useParams();
  const shop = useShop();
  const [resource, setResource] = useState({
    key: "",
    product: null,
    error: "",
  });
  const [attempt, setAttempt] = useState(0);
  const key = `${productId}:${attempt}`;
  const status =
    resource.key !== key ? "loading" : resource.error ? "error" : "ready";
  const product = resource.key === key ? resource.product : null;
  const error = resource.error;
  useEffect(() => {
    const controller = new AbortController();
    getProductById(productId, { signal: controller.signal })
      .then((data) => {
        if (controller.signal.aborted) return;
        setResource({
          key: `${productId}:${attempt}`,
          product: data,
          error: "",
        });
      })
      .catch((failure) => {
        if (failure.name === "AbortError" || controller.signal.aborted) return;
        setResource({
          key: `${productId}:${attempt}`,
          product: null,
          error: failure.message,
        });
      });
    return () => controller.abort();
  }, [productId, attempt]);
  const retry = () => {
    setAttempt((value) => value + 1);
    shop.reloadProducts();
  };
  return (
    <>
      <PageHeading
        eyebrow="Рассмотрим поближе"
        title={
          status === "ready"
            ? product?.title || "Товар не найден"
            : "Описание товара"
        }
        breadcrumb="О товаре"
      >
        Материалы, размеры и уход — всё в одном месте.
      </PageHeading>
      <Link className="text-link product-back" to="/catalog">
        ← Назад в каталог
      </Link>
      {status === "loading" && <LoadingState />}
      {status === "error" && <ErrorState message={error} onRetry={retry} />}
      {status === "ready" && !product && (
        <EmptyState title="Такой вещи нет в каталоге" to="/catalog">
          Возможно, ссылка устарела. Посмотрите доступные товары.
        </EmptyState>
      )}
      {status === "ready" && product && (
        <article className="product-detail" data-product-id={product.id}>
          <div className="product-detail__visual">
            <ProductImage
              product={product}
              eager
              className="product-detail__image"
              sizes="(min-width: 1280px) 570px, (min-width: 768px) 45vw, 95vw"
            />
            <span className="product-card__badge">{product.badge}</span>
            <FavoriteButton
              product={product}
              selected={shop.favorites.includes(product.id)}
              onToggle={() => shop.toggleFavorite(product.id)}
            />
          </div>
          <div className="product-detail__content">
            <p className="eyebrow">{CATEGORIES[product.category]}</p>
            <h2>О вещи</h2>
            <p>{product.description}</p>
            <p
              className={`availability${product.isAvailable ? "" : " availability--missing"}`}
            >
              {product.isAvailable ? "В наличии" : "Нет в наличии"}
            </p>
            <p className="product-detail__price">
              {money(product.price)}
              {product.oldPrice !== null && (
                <del>{money(product.oldPrice)}</del>
              )}
            </p>
            <div className="product-detail__actions">
              <AddToCartButton
                product={product}
                ready={shop.status === "ready"}
                onAdd={() => shop.addToCart(product.id)}
              />
              <DeliveryModal />
              <Link className="text-link" to="/cart">
                Перейти в корзину ↗
              </Link>
            </div>
            {shop.status === "error" && (
              <ErrorState
                message="Для работы корзины повторите загрузку общего каталога."
                onRetry={shop.reloadProducts}
              />
            )}
            <ProductSpecs product={product} />
            <section className="product-care">
              <h3>Как ухаживать</h3>
              <p>{product.care}</p>
            </section>
          </div>
        </article>
      )}
    </>
  );
}
