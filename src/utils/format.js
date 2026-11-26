// src/utils/format.js
export const CATEGORIES = [
  'Comida',
  'Transporte',
  'Hogar',
  'Salud',
  'Ocio',
  'Educación',
  'Otros',
];

// Clases completas (Tailwind no detecta clases armadas con texto dinámico)
export const CATEGORY_STYLES = {
  Comida: 'bg-orange-100 text-orange-800',
  Transporte: 'bg-amber-100 text-amber-800',
  Hogar: 'bg-rose-100 text-rose-800',
  Salud: 'bg-red-100 text-red-800',
  Ocio: 'bg-pink-100 text-pink-800',
  Educación: 'bg-fuchsia-100 text-fuchsia-800',
  Otros: 'bg-stone-100 text-stone-700',
};

export const CURRENCIES = ['COP', 'USD', 'EUR'];

// Tasas de respaldo (aproximadas): cuánto vale 1 COP en cada moneda.
// Se usan solo si no se puede consultar la tasa en línea.
export const FALLBACK_RATES = { COP: 1, USD: 0.00025, EUR: 0.00022 };

// Los montos se guardan SIEMPRE en COP; aquí se convierten para mostrarlos.
export function formatMoney(amountCOP, currency = 'COP', rates = FALLBACK_RATES) {
  const value = amountCOP * (rates[currency] ?? 1);
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'COP' ? 0 : 2,
  }).format(value);
}

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Fecha de hoy en formato AAAA-MM-DD (hora local)
export const todayISO = () => new Date().toLocaleDateString('en-CA');
