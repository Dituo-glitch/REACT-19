// src/api/expenses.js
export const API_BASE =
  import.meta.env.VITE_API_URL || 'http://localhost:3000/expenses';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

async function request(url, options) {
  let res;
  try {
    res = await fetch(url, options);
  } catch {
    throw new ApiError(
      'No se pudo conectar con la API. ¿Está corriendo "npm run server"?',
      0
    );
  }
  if (!res.ok) {
    throw new ApiError(`Error de la API (${res.status})`, res.status);
  }
  return res.json();
}

const JSON_HEADERS = { 'Content-Type': 'application/json' };

// Caché de promesas: `use()` necesita la MISMA promesa en cada render.
let listCache = null;
const itemCache = new Map();

export function invalidateCache() {
  listCache = null;
  itemCache.clear();
}

export function fetchExpenses() {
  listCache ??= request(`${API_BASE}?_sort=date,id&_order=desc,desc`).catch(
    (error) => {
      listCache = null;
      throw error;
    }
  );
  return listCache;
}

export function fetchExpense(id) {
  if (!itemCache.has(id)) {
    itemCache.set(
      id,
      request(`${API_BASE}/${encodeURIComponent(id)}`).catch((error) => {
        itemCache.delete(id);
        throw error;
      })
    );
  }
  return itemCache.get(id);
}

export async function createExpense(expense) {
  const saved = await request(API_BASE, {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(expense),
  });
  invalidateCache();
  return saved;
}

export async function updateExpense(id, expense) {
  const saved = await request(`${API_BASE}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: JSON_HEADERS,
    body: JSON.stringify({ ...expense, id }),
  });
  invalidateCache();
  return saved;
}

export async function deleteExpense(id) {
  await request(`${API_BASE}/${encodeURIComponent(id)}`, { method: 'DELETE' });
  invalidateCache();
}
