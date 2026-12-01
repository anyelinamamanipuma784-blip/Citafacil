export default function Textarea({
  id,
  label,
  error,
  className = "",
  ...props
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-marron"
      >
        {label}
      </label>
      <textarea
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-xl border bg-crema px-4 py-3 text-marron placeholder:text-marron-suave/60 focus:outline-none focus:ring-2 focus:ring-dorado ${
          error ? "border-red-600" : "border-beige-medio"
        }`}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}