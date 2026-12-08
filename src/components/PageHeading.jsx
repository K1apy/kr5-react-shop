import { Link } from "react-router-dom";
import { useEffect } from "react";
export default function PageHeading({ eyebrow, title, children, breadcrumb }) {
  useEffect(() => {
    document.title = `${title} — Зелёный магазин`;
  }, [title]);
  return (
    <>
      {breadcrumb && (
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <ol className="breadcrumbs__list">
            <li>
              <Link to="/">Главная</Link>
            </li>
            <li aria-current="page">{breadcrumb}</li>
          </ol>
        </nav>
      )}
      <section className="page-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </section>
    </>
  );
}
