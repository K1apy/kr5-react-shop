import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useShop } from "../hooks/useShop";
import Header from "./Header";
import Footer from "./Footer";
export default function Layout() {
  const main = useRef(null);
  const location = useLocation();
  const previousPath = useRef(location.pathname);
  const { storageAvailable } = useShop();
  useEffect(() => {
    if (previousPath.current === location.pathname) return;
    previousPath.current = location.pathname;
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });
  }, [location.pathname]);
  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
          main.current?.scrollIntoView();
        }}
      >
        Перейти к содержимому
      </a>
      <Header key={location.pathname} />
      {!storageAvailable && (
        <p className="container storage-notice" role="status">
          Сохранение в браузере недоступно. Корзина работает в памяти этой
          вкладки.
        </p>
      )}
      <main className="container" id="main" tabIndex="-1" ref={main}>
        <Outlet />
      </main>
      <Footer />
      <button
        className="back-to-top"
        type="button"
        aria-label="Вернуться наверх"
        onClick={() => window.scrollTo({ top: 0, behavior: "auto" })}
      >
        ↑
      </button>
    </div>
  );
}
