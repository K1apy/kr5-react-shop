import { useState } from "react";
import { useShop } from "../hooks/useShop";
import { selectProducts } from "../utils/productUtils";
import PageHeading from "../components/PageHeading";
import CatalogControls from "../components/CatalogControls";
import ProductList from "../components/ProductList";
import LoadingState from "../components/LoadingState";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

export default function CatalogPage({ favoritesOnly = false }) {
  const { products, status, error, reloadProducts, favorites } = useShop();
  const defaults = () => ({
    search: "",
    category: "all",
    price: "any",
    sort: "featured",
    available: false,
    favorites: favoritesOnly,
  });
  const [filters, setFilters] = useState(defaults);
  const selected = selectProducts(products, filters, favorites);
  const reset = () => setFilters(defaults());
  return (
    <>
      <PageHeading
        eyebrow={favoritesOnly ? "Сохраните на потом" : "Для небольших перемен"}
        title={favoritesOnly ? "Ваше избранное" : "Вещи с продолжением"}
        breadcrumb={favoritesOnly ? "Избранное" : "Каталог"}
      >
        {favoritesOnly
          ? "Здесь собраны вещи, которые вы отметили сердечком."
          : "Выбирайте то, чем будете пользоваться каждый день."}
      </PageHeading>
      <div className="catalog-layout">
        <CatalogControls
          filters={filters}
          onChange={setFilters}
          onReset={reset}
          favoritesOnly={favoritesOnly}
        />
        <section
          className="catalog-products"
          aria-labelledby="catalog-results-title"
        >
          <div className="catalog-products__intro">
            <span role="status" aria-live="polite" aria-atomic="true">
              {status === "ready"
                ? `Показано товаров: ${selected.length} из ${products.length}`
                : "Загружаем подборку"}
            </span>
            <span>Избранное: {favorites.length}</span>
          </div>
          <h2
            className="visually-hidden"
            id="catalog-results-title"
            tabIndex="-1"
          >
            Результаты подбора
          </h2>
          {status === "loading" && <LoadingState cards />}
          {status === "error" && (
            <ErrorState message={error} onRetry={reloadProducts} />
          )}
          {status === "ready" && !products.length && (
            <EmptyState
              title="Каталог пока пуст"
              action={reloadProducts}
              actionText="Обновить каталог"
            >
              Источник данных вернул пустой список. Можно попробовать загрузить
              его ещё раз.
            </EmptyState>
          )}
          {status === "ready" && products.length > 0 && selected.length > 0 && (
            <ProductList products={selected} catalog />
          )}
          {status === "ready" &&
            products.length > 0 &&
            selected.length === 0 &&
            (favoritesOnly && favorites.length === 0 ? (
              <EmptyState
                title="В избранном пока ничего нет"
                to="/catalog"
                actionText="Выбрать вещи ↗"
              >
                Нажмите сердечко на понравившемся товаре. Он появится здесь.
              </EmptyState>
            ) : (
              <EmptyState
                title="Ничего не нашлось"
                action={reset}
                actionText="Сбросить все условия"
              >
                Попробуйте другое название, категорию или стоимость. Все условия
                применяются вместе.
              </EmptyState>
            ))}
        </section>
      </div>
    </>
  );
}
