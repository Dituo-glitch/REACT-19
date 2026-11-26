// Formulario compartido por "Añadir" y "Editar".
// React 19: <form action={...}> + useActionState + useFormStatus.
import { useActionState, useEffect, useRef } from 'react';
import Field from './Field';
import SubmitButton from './SubmitButton';
import { CATEGORIES, todayISO } from '../utils/format';

const toValues = (expense) => ({
  title: expense?.title ?? '',
  amount: expense ? String(expense.amount) : '',
  category: expense?.category ?? CATEGORIES[0],
  date: expense?.date ?? todayISO(),
  note: expense?.note ?? '',
  paid: expense?.paid ?? true,
});

const readValues = (formData) => ({
  title: String(formData.get('title') ?? ''),
  amount: String(formData.get('amount') ?? ''),
  category: String(formData.get('category') ?? ''),
  date: String(formData.get('date') ?? ''),
  note: String(formData.get('note') ?? ''),
  paid: formData.get('paid') === 'on',
});

function validate(values) {
  const errors = {};
  if (values.title.trim().length < 2) {
    errors.title = 'Escribe un concepto de al menos 2 caracteres.';
  }
  const amount = Number(values.amount);
  if (!values.amount.trim() || !Number.isFinite(amount) || amount <= 0) {
    errors.amount = 'Ingresa un monto mayor que 0.';
  }
  if (!CATEGORIES.includes(values.category)) {
    errors.category = 'Elige una categoría.';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) {
    errors.date = 'Elige una fecha válida.';
  }
  return errors;
}

const ExpenseForm = ({ heading, expense, submitLabel, onSave }) => {
  const titleRef = useRef(null);
  const amountRef = useRef(null);
  const dateRef = useRef(null);

  const [state, formAction] = useActionState(
    async (_previous, formData) => {
      const values = readValues(formData);
      const errors = validate(values);
      if (Object.keys(errors).length > 0) {
        return { values, errors, formError: null };
      }
      try {
        await onSave({
          title: values.title.trim(),
          amount: Number(values.amount),
          category: values.category,
          date: values.date,
          note: values.note.trim(),
          paid: values.paid,
        });
        return { values, errors: {}, formError: null };
      } catch (error) {
        return { values, errors: {}, formError: error.message };
      }
    },
    { values: toValues(expense), errors: {}, formError: null }
  );

  // Lleva el foco al primer campo con error
  useEffect(() => {
    if (state.errors.title) titleRef.current?.focus();
    else if (state.errors.amount) amountRef.current?.focus();
    else if (state.errors.date) dateRef.current?.focus();
  }, [state]);

  const { values, errors } = state;

  return (
    <section className="bg-brand-50 min-h-screen">
      <div className="container m-auto max-w-2xl py-16">
        <div className="bg-white px-6 py-8 mb-4 shadow-md rounded-md border border-black m-4 md:m-0">
          {/* noValidate: la validación la hace la Action, no el navegador */}
          <form action={formAction} noValidate>
            <h1 className="text-3xl text-center font-semibold mb-6">{heading}</h1>

            {state.formError && (
              <p className="bg-danger-100 text-danger-700 p-3 rounded mb-4" role="alert">
                {state.formError}
              </p>
            )}

            <Field
              label="Concepto"
              id="title"
              ref={titleRef}
              error={errors.title}
              type="text"
              placeholder="Ej: Mercado de la semana"
              defaultValue={values.title}
            />

            <Field
              label="Monto (en pesos, COP)"
              id="amount"
              ref={amountRef}
              error={errors.amount}
              type="number"
              step="any"
              min="0"
              inputMode="decimal"
              placeholder="Ej: 50000"
              defaultValue={values.amount}
            />

            <Field
              label="Categoría"
              id="category"
              as="select"
              error={errors.category}
              defaultValue={values.category}
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </Field>

            <Field
              label="Fecha"
              id="date"
              ref={dateRef}
              error={errors.date}
              type="date"
              defaultValue={values.date}
            />

            <Field
              label="Nota (opcional)"
              id="note"
              as="textarea"
              rows="3"
              placeholder="Algún detalle que quieras recordar"
              defaultValue={values.note}
            />

            <label className="flex items-center gap-2 mb-6 font-bold text-neutral-700">
              <input
                type="checkbox"
                name="paid"
                defaultChecked={values.paid}
                className="h-4 w-4"
              />
              Ya está pagado
            </label>

            <SubmitButton>{submitLabel}</SubmitButton>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ExpenseForm;
