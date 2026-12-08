import { useEffect, useState } from "react";
import { CATEGORIES } from "../utils/productUtils";
export default function CatalogControls({
  filters,
  onChange,
  onReset,
  favoritesOnly = false,
}) {
  const [open, setOpen] = useState(false);
  const set = (key, value) =>
    onChange((current) => ({ ...current, [key]: value }));
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const resize = () => setOpen(false);
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);
  return (
    <aside className="catalog-filters">
      <div className="catalog-filters__head">
        <div>
          <p className="eyebrow">Подбор вещей</p>
          <h2>Что ищем?</h2>
        </div>
        <button
          className="filters-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="filter-options"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Скрыть" : "Показать"}
        </button>
      </div>
      <div
        className={`catalog-filters__body${open ? " is-open" : ""}`}
        id="filter-options"
      >
        <form
          className="catalog-filters__form"
          onReset={(event) => {
            event.preventDefault();
            onReset();
          }}
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
            const target = document.getElementById("catalog-results-title");
            target?.focus();
            target?.scrollIntoView({ block: "start" });
          }}
        >
          <label htmlFor="filter-search">Название товара</label>
          <input
            id="filter-search"
            name="search"
            type="search"
            maxLength="80"
            placeholder="Например, бутылка"
            value={filters.search}
            onChange={(event) => set("search", event.target.value)}
          />
          <label htmlFor="filter-category">Категория</label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(event) => set("category", event.target.value)}
          >
            <option value="all">Все категории</option>
            {Object.entries(CATEGORIES).map(([id, title]) => (
              <option key={id} value={id}>
                {title}
              </option>
            ))}
          </select>
          <label htmlFor="filter-sort">Сначала показать</label>
          <select
            id="filter-sort"
            value={filters.sort}
            onChange={(event) => set("sort", event.target.value)}
          >
            <option value="featured">По умолчанию</option>
            <option value="price-asc">Дешевле</option>
            <option value="price-desc">Дороже</option>
            <option value="title">По названию А–Я</option>
          </select>
          <fieldset className="catalog-filters__group">
            <legend>Стоимость</legend>
            {[
              ["any", "Любая"],
              ["low", "До 1 000 ₽"],
              ["high", "Больше 1 000 ₽"],
            ].map(([value, title]) => (
              <label htmlFor={`price-${value}`} key={value}>
                <input
                  id={`price-${value}`}
                  name="price"
                  type="radio"
                  checked={filters.price === value}
                  onChange={() => set("price", value)}
                />{" "}
                {title}
              </label>
            ))}
          </fieldset>
          <fieldset className="catalog-filters__group">
            <legend>Дополнительно</legend>
            <label htmlFor="filter-available">
              <input
                id="filter-available"
                type="checkbox"
                checked={filters.available}
                onChange={(event) => set("available", event.target.checked)}
              />{" "}
              Только в наличии
            </label>
            {!favoritesOnly && (
              <label htmlFor="filter-favorites">
                <input
                  id="filter-favorites"
                  type="checkbox"
                  checked={filters.favorites}
                  onChange={(event) => set("favorites", event.target.checked)}
                />{" "}
                Только избранное
              </label>
            )}
          </fieldset>
          <div className="catalog-filters__actions">
            <button className="button button--small" type="submit">
              К результатам ↓
            </button>
            <button className="text-button" type="reset">
              Сбросить
            </button>
          </div>
          <p className="catalog-filters__note">
            Список меняется сразу при вводе и выборе условий.
          </p>
        </form>
      </div>
    </aside>
  );
}
