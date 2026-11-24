import { ClipLoader } from 'react-spinners'

export default function Spinner({ message = 'Cargando...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <ClipLoader color="#f97316" size={40} />
      <p className="mt-4 text-gray-600">{message}</p>
    </div>
  )
}