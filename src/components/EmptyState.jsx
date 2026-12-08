import { Link } from "react-router-dom";
export default function EmptyState({
  title,
  children,
  action,
  to,
  actionText = "Перейти в каталог ↗",
}) {
  return (
    <section className="empty-state">
      <span className="empty-state__symbol" aria-hidden="true">
        ⌕
      </span>
      <h2>{title}</h2>
      <p>{children}</p>
      {action && (
        <button className="button" type="button" onClick={action}>
          {actionText}
        </button>
      )}
      {to && (
        <Link className="button" to={to}>
          {actionText}
        </Link>
      )}
    </section>
  );
}
