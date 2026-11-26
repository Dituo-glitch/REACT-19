// src/context/SettingsContext.jsx
// React 19: el contexto se usa directamente como proveedor (sin ".Provider")
// y se lee con `use(Contexto)`.
import { createContext, use, useEffect, useState } from 'react';
import { FALLBACK_RATES } from '../utils/format';

// Servicio gratuito y sin clave: devuelve cuánto vale 1 COP en otras monedas
const RATES_URL = 'https://open.er-api.com/v6/latest/COP';
const MAX_AGE_MS = 12 * 60 * 60 * 1000; // la tasa guardada vale 12 horas

const FALLBACK_INFO = { rates: FALLBACK_RATES, source: 'fallback', date: null };

function readCachedRates() {
  try {
    const cached = JSON.parse(localStorage.getItem('rates'));
    if (cached?.rates && Date.now() - cached.ts < MAX_AGE_MS) return cached;
  } catch {
    /* sin caché: se consulta de nuevo */
  }
  return null;
}

const SettingsContext = createContext({
  currency: 'COP',
  setCurrency: () => {},
  rates: FALLBACK_RATES,
  ratesInfo: FALLBACK_INFO,
});

export function SettingsProvider({ children }) {
  const [currency, setCurrencyState] = useState(() => {
    try {
      return localStorage.getItem('currency') || 'COP';
    } catch {
      return 'COP';
    }
  });
  const [ratesInfo, setRatesInfo] = useState(
    () => readCachedRates() ?? FALLBACK_INFO
  );

  const setCurrency = (value) => {
    setCurrencyState(value);
    try {
      localStorage.setItem('currency', value);
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
  };

  // Consulta la tasa una sola vez al abrir la app (si no hay una guardada reciente)
  useEffect(() => {
    if (ratesInfo.source === 'live') return;
    let cancelled = false;

    fetch(RATES_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Tasa no disponible');
        return res.json();
      })
      .then((data) => {
        if (data.result !== 'success') throw new Error('Tasa no disponible');
        const info = {
          rates: { COP: 1, USD: data.rates.USD, EUR: data.rates.EUR },
          source: 'live',
          date: data.time_last_update_utc,
          ts: Date.now(),
        };
        try {
          localStorage.setItem('rates', JSON.stringify(info));
        } catch {
          /* sin almacenamiento: no pasa nada */
        }
        if (!cancelled) setRatesInfo(info);
      })
      .catch(() => {
        /* sin internet: se siguen usando las tasas de respaldo */
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SettingsContext
      value={{ currency, setCurrency, rates: ratesInfo.rates, ratesInfo }}
    >
      {children}
    </SettingsContext>
  );
}

export const useSettings = () => use(SettingsContext);
