import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useShop } from "../hooks/useShop";
import { prepareOrder } from "../api/ordersApi";
import { calculateTotals, money } from "../utils/productUtils";
import { TOPICS, validateOrder } from "../utils/formValidation";
import {
  clearOrderDraft,
  readOrderDraft,
  writeOrderDraft,
} from "../utils/storage";
import PageHeading from "../components/PageHeading";
import FormField from "../components/FormField";
import OrderSummary from "../components/OrderSummary";

const emptyForm = (hasCart = false) => ({
  name: "",
  email: "",
  phone: "",
  topic: hasCart ? "order" : "",
  comment: "",
  agreement: false,
  delivery: "pickup",
});

export default function OrderPage() {
  const shop = useShop();
  const [params] = useSearchParams();
  const [draft] = useState(readOrderDraft);
  const [values, setValues] = useState(() => {
    const initial = {
      ...emptyForm(shop.cart.length > 0),
      ...draft,
      agreement: false,
    };
    const requested = params.get("topic");
    if (Object.hasOwn(TOPICS, requested)) initial.topic = requested;
    return initial;
  });
  const [saveDraft, setSaveDraft] = useState(Boolean(draft));
  const [draftProblem, setDraftProblem] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [status, setStatus] = useState("idle");
  const [submissionError, setSubmissionError] = useState("");
  const [result, setResult] = useState(null);
  const summary = useRef(null);
  const success = useRef(null);
  const request = useRef(null);
  const signature = JSON.stringify({ cart: shop.cart, promo: shop.promo });
  const requestSignature = useRef(signature);
  const pending = status === "pending";
  const validationContext = {
    cartCount: shop.totals.count,
    productsReady: shop.status === "ready",
  };
  const errors = attempted ? validateOrder(values, validationContext) : {};

  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (
      request.current &&
      !request.current.signal.aborted &&
      requestSignature.current !== signature &&
      values.topic === "order"
    )
      request.current.abort("cart-changed");
  }, [signature, values.topic]);
  useEffect(() => {
    if (result) success.current?.focus();
  }, [result]);

  function update(event) {
    const { name, type, value, checked } = event.target;
    const next = { ...values, [name]: type === "checkbox" ? checked : value };
    setValues(next);
    if (saveDraft)
      setDraftProblem(
        writeOrderDraft(next)
          ? ""
          : "Не удалось сохранить черновик. Поля остаются доступны на этой странице.",
      );
    setResult(null);
    setSubmissionError("");
  }
  function toggleDraft(checked) {
    setSaveDraft(checked);
    if (checked)
      setDraftProblem(
        writeOrderDraft(values)
          ? ""
          : "Не удалось сохранить черновик. Поля остаются доступны на этой странице.",
      );
    else {
      clearOrderDraft();
      setDraftProblem("");
    }
  }
  function reset() {
    request.current?.abort();
    request.current = null;
    clearOrderDraft();
    setSaveDraft(false);
    setValues(emptyForm(shop.cart.length > 0));
    setAttempted(false);
    setStatus("idle");
    setSubmissionError("");
    setResult(null);
    setDraftProblem("");
  }
  async function submit(event) {
    event.preventDefault();
    if (pending || request.current) return;
    const nextErrors = validateOrder(values, validationContext);
    setAttempted(true);
    setResult(null);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => summary.current?.focus());
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    requestSignature.current = signature;
    const totals = calculateTotals(
      shop.products,
      shop.cart,
      shop.promo,
      values.delivery,
    );
    const snapshot = {
      name: values.name.trim(),
      topic: TOPICS[values.topic],
      comment: values.comment.trim(),
      total: values.topic === "order" ? totals.total : null,
      selection: totals.lines
        .map(({ product, quantity }) => `${product.title} × ${quantity}`)
        .join(", "),
    };
    setStatus("pending");
    setAttempted(false);
    setSubmissionError("");
    try {
      await prepareOrder(values, { signal: controller.signal });
      if (controller.signal.aborted) return;
      clearOrderDraft();
      setSaveDraft(false);
      setDraftProblem("");
      setValues(emptyForm(shop.cart.length > 0));
      setStatus("success");
      setResult(snapshot);
    } catch (failure) {
      if (controller.signal.aborted) {
        if (controller.signal.reason === "cart-changed") {
          setStatus("idle");
          setSubmissionError(
            "Состав или скидка корзины изменились. Проверьте сумму и подготовьте заявку ещё раз.",
          );
        }
        return;
      }
      if (failure.name === "AbortError") return;
      setStatus("error");
      setSubmissionError("Не удалось подготовить заявку. Попробуйте ещё раз.");
    } finally {
      if (request.current === controller) request.current = null;
    }
  }

  const fieldId = (name) => `order-${name === "cart" ? "topic" : name}`;
  return (
    <>
      <PageHeading
        eyebrow="Завершаем выбор"
        title="Подготовить заявку"
        breadcrumb="Заявка"
      >
        Выберите тему и заполните контакты. Поля со звёздочкой обязательны.
      </PageHeading>
      <div className="order-layout">
        <form
          className="order-form"
          noValidate
          onSubmit={submit}
          onReset={(event) => {
            event.preventDefault();
            reset();
          }}
          aria-busy={pending}
        >
          {Object.keys(errors).length > 0 && (
            <div
              className="form-errors"
              role="alert"
              tabIndex="-1"
              ref={summary}
            >
              <p>Проверьте заполнение полей:</p>
              <ul>
                {Object.entries(errors).map(([name, text]) => (
                  <li key={name}>
                    <button
                      className="error-link"
                      type="button"
                      onClick={() =>
                        document.getElementById(fieldId(name))?.focus()
                      }
                    >
                      {text}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <fieldset className="order-form__group" disabled={pending}>
            <legend>
              <span>01</span> Ваши контакты
            </legend>
            <div className="order-form__grid">
              <FormField
                id="order-name"
                name="name"
                label="Имя"
                required
                type="text"
                minLength="2"
                maxLength="80"
                autoComplete="given-name"
                value={values.name}
                onChange={update}
                error={errors.name}
                wide
              />
              <FormField
                id="order-email"
                name="email"
                label="Электронная почта"
                required
                type="email"
                maxLength="120"
                autoComplete="email"
                value={values.email}
                onChange={update}
                error={errors.email}
              />
              <FormField
                id="order-phone"
                name="phone"
                label="Телефон"
                required
                type="tel"
                inputMode="tel"
                maxLength="30"
                autoComplete="tel"
                value={values.phone}
                onChange={update}
                error={errors.phone}
                hint="11 цифр с 7 или 8: например, +7 (900) 123-45-67."
              />
            </div>
          </fieldset>
          <fieldset className="order-form__group" disabled={pending}>
            <legend>
              <span>02</span> Тема и пожелания
            </legend>
            <FormField
              as="select"
              id="order-topic"
              name="topic"
              label="Тема заявки"
              required
              value={values.topic}
              onChange={update}
              error={errors.topic || errors.cart}
            >
              <option value="">Выберите тему</option>
              {Object.entries(TOPICS).map(([id, title]) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </FormField>
            {values.topic === "order" && (
              <fieldset className="delivery-options">
                <legend>Способ получения</legend>
                <div className="order-form__delivery">
                  <label htmlFor="delivery-pickup">
                    <input
                      id="delivery-pickup"
                      name="delivery"
                      type="radio"
                      value="pickup"
                      checked={values.delivery === "pickup"}
                      onChange={update}
                    />{" "}
                    Самовывоз · бесплатно
                  </label>
                  <label htmlFor="delivery-courier">
                    <input
                      id="delivery-courier"
                      name="delivery"
                      type="radio"
                      value="courier"
                      checked={values.delivery === "courier"}
                      onChange={update}
                    />{" "}
                    Доставка · 300 ₽
                  </label>
                </div>
              </fieldset>
            )}
            <FormField
              as="textarea"
              id="order-comment"
              name="comment"
              label="Комментарий"
              rows="4"
              maxLength="1000"
              value={values.comment}
              onChange={update}
              error={errors.comment}
            />
          </fieldset>
          <label className="order-form__agreement" htmlFor="order-agreement">
            <input
              id="order-agreement"
              name="agreement"
              type="checkbox"
              required
              checked={values.agreement}
              onChange={update}
              disabled={pending}
              aria-invalid={errors.agreement ? true : undefined}
              aria-describedby={
                errors.agreement ? "agreement-error" : undefined
              }
            />
            <span>Согласен на учебную проверку заполненных полей. *</span>
          </label>
          {errors.agreement && (
            <small className="field-error" id="agreement-error">
              {errors.agreement}
            </small>
          )}
          <label className="draft-option" htmlFor="save-draft">
            <input
              id="save-draft"
              type="checkbox"
              checked={saveDraft}
              disabled={pending || !shop.storageAvailable}
              onChange={(event) => toggleDraft(event.target.checked)}
              aria-describedby="draft-hint"
            />
            <span>Сохранять черновик в этом браузере</span>
          </label>
          <p className="order-form__note" id="draft-hint">
            Сохраняются контакты и текст формы только при включённом флажке.
            Согласие не запоминается. После очистки или успешной подготовки
            черновик удаляется.
          </p>
          {draftProblem && (
            <p className="field-error" role="status">
              {draftProblem}
            </p>
          )}
          <p className="order-form__note">
            Учебная заявка: данные не отправляются на сервер. Можно использовать
            вымышленные контакты.
          </p>
          <div className="order-form__actions">
            <button className="button" type="submit" disabled={pending}>
              {pending ? "Подготавливаем…" : "Подготовить заявку ↗"}
            </button>
            <button className="text-button" type="reset">
              {pending ? "Отменить и очистить" : "Очистить форму"}
            </button>
          </div>
          <p className="form-progress" role="status">
            {pending ? "Проверяем и подготавливаем данные…" : submissionError}
          </p>
        </form>
        <OrderSummary
          delivery={values.delivery}
          isOrder={values.topic === "order"}
        />
      </div>
      {result && (
        <section
          className="form-success"
          tabIndex="-1"
          ref={success}
          role="status"
        >
          <h2>Заявка подготовлена</h2>
          <p>{result.name}, поля заполнены корректно.</p>
          <p>Тема: {result.topic}.</p>
          {result.total !== null && (
            <>
              <p>{result.selection}</p>
              <p className="success-total">
                Итого с получением: {money(result.total)}.
              </p>
            </>
          )}
          {result.comment && <p>Комментарий: {result.comment}</p>}
          <p>
            Это учебная имитация. Данные не отправлялись, реальный заказ не
            создан. Контакты и комментарий в форме очищены, сохранённый черновик
            удалён.
          </p>
        </section>
      )}
    </>
  );
}
