// React 19: `ref` es una prop normal (ya no hace falta forwardRef).
const Field = ({
  label,
  id,
  error,
  ref,
  as: Component = 'input',
  className = '',
  ...props
}) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-neutral-700 font-bold mb-2">
      {label}
    </label>
    <Component
      id={id}
      name={id}
      ref={ref}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${id}-error` : undefined}
      className={`border border-black rounded w-full py-2 px-3 ${className}`}
      {...props}
    />
    {error && (
      <p id={`${id}-error`} className="text-danger-600 text-sm mt-1">
        {error}
      </p>
    )}
  </div>
);

export default Field;
