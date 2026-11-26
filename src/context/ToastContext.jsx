// src/context/ToastContext.jsx
// Avisos (toasts) propios, sin librerías externas.
import { createContext, use, useRef, useState } from 'react';

const ToastContext = createContext({ showToast: () => {} });

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const nextId = useRef(0);

  const showToast = (message, type = 'success') => {
    const id = ++nextId.current;
    setToasts((current) => [...current, { id, message, type }]);
    setTimeout(() => {
      setToasts((current) => current.filter((t) => t.id !== id));
    }, 3000);
  };

  return (
    <ToastContext value={{ showToast }}>
      {children}
      <div
        className="fixed top-4 right-4 z-50 space-y-2"
        role="status"
        aria-live="polite"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-4 py-3 rounded-lg shadow-lg text-white font-medium ${
              toast.type === 'error' ? 'bg-danger-600' : 'bg-success-600'
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </ToastContext>
  );
}

export const useToast = () => use(ToastContext);
