const API_URL = 'http://localhost:5000/expenses';

export const getExpenses = async (filters = {}) => {
  const qs = new URLSearchParams(filters).toString();
  const res = await fetch(`${API_URL}?${qs}`);
  if (!res.ok) throw new Error('Error al cargar gastos');
  return res.json();
};

export const getExpense = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  if (!res.ok) throw new Error('Gasto no encontrado');
  return res.json();
};

export const addExpense = async (newExpense) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newExpense)
  });
  if (!res.ok) throw new Error('Error al crear gasto');
  return res.json();
};

export const updateExpenseStatus = async (id, status) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  if (!res.ok) throw new Error('Error al actualizar estado');
  return res.json();
};

export const updateExpense = async (id, data) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error('Error al actualizar gasto');
  return res.json();
};

export const deleteExpense = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE'
  });
  if (!res.ok) throw new Error('Error al eliminar gasto');
  return res.json();
};