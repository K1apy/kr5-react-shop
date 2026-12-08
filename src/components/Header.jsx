import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useShop } from "../hooks/useShop";
import { asset } from "../utils/productUtils";

export default function Header() {
  const { totals, favorites } = useShop();
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const button = useRef(null);
  const nav = useRef(null);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const resize = () => {
      const restore =
        !media.matches && nav.current?.contains(document.activeElement);
      setOpen(false);
      if (restore) button.current?.focus();
    };
    media.addEventListener("change", resize);
    return () => media.removeEventListener("change", resize);
  }, []);
  useEffect(() => {
    if (!open) return;
    const outside = (event) => {
      if (!header.current?.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("click", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  const linkClass = ({ isActive }) =>
    `site-nav__link${isActive ? " site-nav__link--active" : ""}`;
  return (
    <>
      <div className="announcement">
        Меньше одноразового. Больше любимых вещей.
      </div>
      <header className="site-header" ref={header}>
        <div className="container site-header__inner">
          <Link className="brand" to="/">
            <img
              className="brand__icon"
              src={asset("images/favicon.svg")}
              alt=""
              width="40"
              height="40"
            />
            <span>
              зелёный
              <span className="brand__caption">магазин повседневных вещей</span>
            </span>
          </Link>
          <button
            className="menu-toggle"
            type="button"
            ref={button}
            aria-controls="site-navigation"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle__icon" aria-hidden="true">
              ☰
            </span>
            <span>Меню</span>
          </button>
          <nav
            className={`site-nav${open ? " is-open" : ""}`}
            id="site-navigation"
            aria-label="Основная навигация"
            ref={nav}
          >
            <ul className="site-nav__list">
              <li>
                <NavLink className={linkClass} to="/" end>
                  Главная
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/catalog">
                  Каталог
                </NavLink>
              </li>
              <li className="site-nav__favorites">
                <NavLink className={linkClass} to="/favorites">
                  Избранное{" "}
                  <span className="nav-counter" aria-hidden="true">
                    {favorites.length}
                  </span>
                </NavLink>
              </li>
              <li>
                <NavLink
                  className={linkClass}
                  to="/cart"
                  aria-label={`Корзина, товаров: ${totals.count}`}
                >
                  Корзина{" "}
                  <span
                    className="nav-counter"
                    data-cart-count
                    aria-hidden="true"
                  >
                    {totals.count}
                  </span>
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/order">
                  Заявка
                </NavLink>
              </li>
              <li>
                <NavLink className={linkClass} to="/contacts">
                  Контакты
                </NavLink>
              </li>
            </ul>
          </nav>
          <Link
            className="site-header__action"
            to="/favorites"
            aria-label={`Избранное, товаров: ${favorites.length}`}
          >
            Избранное{" "}
            <span data-favorites-count aria-hidden="true">
              {favorites.length}
            </span>
          </Link>
        </div>
      </header>
    </>
  );
}
