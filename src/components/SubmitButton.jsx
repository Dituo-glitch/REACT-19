import { useFormStatus } from 'react';
import { ClipLoader } from 'react-spinners';

export default function SubmitButton({ children = 'Guardar', ...props }) {
  const { pending } = useFormStatus();
  
  return (
    <button
      type="submit"
      disabled={props.disabled || pending}
      className="w-full px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
    >
      {pending ? (
        <ClipLoader size={20} color="#fff" />
      ) : (
        <span>{children}</span>
      )}
    </button>
  );
}