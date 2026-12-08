import { useEffect, useRef } from "react";
export default function DeliveryModal() {
  const dialog = useRef(null);
  const opener = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    const keys = (event) => {
      if (event.key !== "Tab") return;
      const buttons = element.querySelectorAll("button");
      const first = buttons[0],
        last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    element.addEventListener("keydown", keys);
    return () => element.removeEventListener("keydown", keys);
  }, []);
  return (
    <>
      <button
        className="text-button"
        type="button"
        ref={opener}
        onClick={() => dialog.current.showModal()}
      >
        Условия получения
      </button>
      <dialog
        className="modal"
        ref={dialog}
        aria-labelledby="delivery-title"
        onClose={() => opener.current?.focus()}
        onClick={(event) => {
          if (event.target !== dialog.current) return;
          const bounds = dialog.current.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            dialog.current.close();
        }}
      >
        <form method="dialog">
          <button
            className="modal__close"
            aria-label="Закрыть условия получения"
            autoFocus
          >
            ×
          </button>
        </form>
        <p className="eyebrow">Условия учебного магазина</p>
        <h2 id="delivery-title">Как получить заказ</h2>
        <p>
          Самовывоз бесплатный, доставка — 300 ₽. Промокод уменьшает стоимость
          товаров, доставка считается отдельно.
        </p>
        <p className="modal__note">
          Это учебный сценарий. Реальной оплаты и отправки товаров нет.
        </p>
        <form method="dialog">
          <button className="button">Понятно</button>
        </form>
      </dialog>
    </>
  );
}
