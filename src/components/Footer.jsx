import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <Link className="brand brand--footer" to="/">
            зелёный
            <span className="brand__caption">Вещи, к которым привыкаешь.</span>
          </Link>
          <p className="site-footer__note">
            Учебный магазин. Товары, цены и условия
            <br />
            приведены для демонстрации.
          </p>
        </div>
        <nav className="site-footer__nav" aria-label="Разделы магазина">
          <Link to="/catalog">Каталог товаров</Link>
          <Link to="/favorites">Избранное</Link>
          <Link to="/cart">Корзина</Link>
        </nav>
        <div className="site-footer__nav">
          <Link to="/contacts">Контакты и доставка ↗</Link>
          <Link to="/order">Форма заявки ↗</Link>
          <span>КР №5 · React SPA · 2026</span>
        </div>
      </div>
      <div className="container site-footer__bottom">
        Киселев Максим Андреевич · ЭФБО-01-25
        <span>Сделано для учебной практики</span>
      </div>
    </footer>
  );
}
