// Devuelve una función que muestra un monto (guardado en COP)
// en la moneda elegida, usando la tasa actual.
import { useSettings } from '../context/SettingsContext';
import { formatMoney } from '../utils/format';

export function useMoney() {
  const { currency, rates } = useSettings();
  return (amountCOP) => formatMoney(amountCOP, currency, rates);
}
