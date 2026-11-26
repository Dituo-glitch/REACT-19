import { CATEGORIES, formatMoney } from '../utils/format';
import { useSettings } from '../context/SettingsContext';
import { useMoney } from '../hooks/useMoney';

const sum = (list) => list.reduce((acc, e) => acc + e.amount, 0);

function rateNote(currency, rates, ratesInfo) {
  // Ej: "1 USD ≈ $4.000 COP"
  const oneUnit = formatMoney(1 / rates[currency], 'COP');
  const date = ratesInfo.date ? new Date(ratesInfo.date) : null;
  const when =
    ratesInfo.source === 'live' && date && !Number.isNaN(date.getTime())
      ? `tasa del ${date.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' })}`
      : 'tasa aproximada (sin conexión)';
  return `Los montos se guardan en pesos y se convierten al mostrarlos. 1 ${currency} ≈ ${oneUnit} (${when}).`;
}

const Summary = ({ expenses }) => {
  const { currency, rates, ratesInfo } = useSettings();
  const money = useMoney();

  const total = sum(expenses);
  const paid = sum(expenses.filter((e) => e.paid));
  const pending = total - paid;

  const byCategory = CATEGORIES.map((category) => ({
    category,
    total: sum(expenses.filter((e) => e.category === category)),
  }))
    .filter((item) => item.total > 0)
    .sort((a, b) => b.total - a.total);
  const max = byCategory[0]?.total ?? 0;

  return (
    <div className="mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-neutral-600">Total</p>
          <p className="text-2xl font-bold" data-testid="total">
            {money(total)}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-neutral-600">Pagado</p>
          <p className="text-2xl font-bold text-success-700" data-testid="paid">
            {money(paid)}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-4">
          <p className="text-neutral-600">Pendiente</p>
          <p className="text-2xl font-bold text-warning-700" data-testid="pending">
            {money(pending)}
          </p>
        </div>
      </div>

      {currency !== 'COP' && (
        <p className="text-sm text-neutral-600 mb-4" data-testid="rate-note">
          {rateNote(currency, rates, ratesInfo)}
        </p>
      )}

      {byCategory.length > 0 && (
        <div className="bg-white rounded-xl shadow-md p-4">
          <h2 className="font-bold mb-3">Por categoría</h2>
          <ul className="space-y-2">
            {byCategory.map((item) => (
              <li key={item.category} className="text-sm">
                <div className="flex justify-between mb-1">
                  <span>{item.category}</span>
                  <span>{money(item.total)}</span>
                </div>
                <div className="h-2 bg-neutral-100 rounded-full">
                  <div
                    className="h-2 bg-brand-500 rounded-full"
                    style={{ width: `${(item.total / max) * 100}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Summary;
