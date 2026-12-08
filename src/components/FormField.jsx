export default function FormField({
  as: Control = "input",
  label,
  error,
  hint,
  wide = false,
  children,
  ...props
}) {
  const describedBy =
    [hint && `${props.id}-hint`, error && `${props.id}-error`]
      .filter(Boolean)
      .join(" ") || undefined;
  return (
    <div
      className={`order-form__field${wide ? " order-form__field--wide" : ""}`}
    >
      <label htmlFor={props.id}>
        {label}
        {props.required ? " *" : ""}
      </label>
      <Control
        {...props}
        className={error ? "is-invalid" : ""}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
      >
        {children}
      </Control>
      {hint && <small id={`${props.id}-hint`}>{hint}</small>}
      {error && (
        <small className="field-error" id={`${props.id}-error`}>
          {error}
        </small>
      )}
    </div>
  );
}
