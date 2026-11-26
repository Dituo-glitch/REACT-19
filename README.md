# Mis Gastos (React 19)

App de gastos personales hecha con **React 19**, Vite, Tailwind y json-server.
Reutiliza las ideas de React Jobs (rutas, formularios, CRUD, avisos) y las rehace con las novedades de React 19.

## Cómo correrla
```
npm install
npm run server   # API en http://localhost:3000
npm run dev      # web en http://localhost:5173
```
Si tu API usa otra URL, copia `.env.example` a `.env` y cambia `VITE_API_URL`.

## Monedas
Los gastos se guardan siempre en **pesos (COP)**. El selector de la barra superior (COP, USD, EUR) solo cambia cómo se muestran: cada monto se convierte con la tasa del día, consultada una vez a `open.er-api.com` (gratis, sin clave) y guardada 12 horas. Sin internet se usan tasas aproximadas (`FALLBACK_RATES` en `src/utils/format.js`). El formulario siempre recibe el monto en pesos.

## Colores
Todos los colores salen de `tailwind.config.js` (paleta roja por defecto): `brand` (principal), `success` (pagado), `warning` (pendiente), `danger` (borrar y errores) y `neutral` (grises). Cambia solo esas líneas para cambiar la paleta. Los colores de cada categoría están en `CATEGORY_STYLES` (`src/utils/format.js`).

## Páginas
- `/` Lista de gastos con resumen, filtros (categoría, mes, búsqueda), pagar y borrar
- `/add` Añadir gasto
- `/edit/:id` Editar gasto

## Novedades de React 19 y dónde verlas

| Novedad | Qué hace aquí | Archivo |
|---|---|---|
| **Actions** (`<form action={...}>`) | El formulario y los botones de pagar/borrar usan funciones como `action` | `ExpenseForm.jsx`, `ExpenseItem.jsx` |
| **`useActionState`** | Valida, guarda y devuelve errores y valores sin `useState` por campo | `ExpenseForm.jsx` |
| **`useFormStatus`** | El botón sabe si el formulario se está enviando | `SubmitButton.jsx` |
| **`useOptimistic`** | Pagar y borrar se ven al instante; si la API falla, se revierte solo | `ExpensesView.jsx` |
| **`use()` + `<Suspense>`** | Carga de datos sin `useEffect` ni estado "loading" | `ExpensesPage.jsx`, `EditExpensePage.jsx` |
| **`use(Contexto)` y contexto como proveedor** | Moneda y avisos: `<SettingsContext value=...>` sin `.Provider` | `SettingsContext.jsx`, `ToastContext.jsx` |
| **`ref` como prop** | `Field` recibe `ref` sin `forwardRef`; se usa para enfocar el primer error | `Field.jsx`, `ExpenseForm.jsx` |
| **Metadatos en componentes** | `<title>` y `<meta>` dentro de cada página; React los sube al `<head>` | `ExpensesPage.jsx`, `EditExpensePage.jsx` |
| `useDeferredValue` y `startTransition` tras `await` | Búsqueda fluida y actualización de estado después de la API | `ExpensesView.jsx` |

## Estructura
```
src/
  api/         llamadas a la API y caché de promesas para use()
  components/  Navbar, formulario, lista, resumen, filtros...
  context/     moneda y avisos
  pages/       Expenses, Add, Edit, NotFound
  hooks/       useMoney (convierte y formatea montos)
  utils/       categorías, tasas de respaldo y formato de dinero/fecha
data/db.json   datos de ejemplo (14 gastos)
```
