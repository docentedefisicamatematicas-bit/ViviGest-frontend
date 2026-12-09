import { Link } from 'react-router-dom'
import MenuPorteria from '../components/MenuPorteria'
import { Icon } from '../components/Icon'

// Los contadores: [texto, valor, ícono]
const contadores = [
  ['Paquetes por entregar', '14', 'package'],
  ['Visitantes dentro', '9', 'people'],
  ['Domiciliarios dentro', '3', 'user'],
  ['Bahías libres', '5 de 16', 'car'],
  ['Alertas activas', '1', 'alert'],
]

function PorteriaInicio() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuPorteria />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Panel de portería</h1>
        <p className="mt-1 text-[#65738e]">Estado del conjunto en este momento.</p>

        {/* Aviso de la alerta activa */}
        <div className="mt-8 flex flex-wrap items-center gap-4 rounded-xl border-l-8 border-red-700 bg-red-50 p-6">
          <Icon name="alert" className="size-8 text-red-700" />
          <div>
            <p className="font-bold text-red-700">Alerta médica · Torre 2 - 401</p>
            <p className="text-sm text-[#65738e]">Diana Marcela Ríos · Hace 2 minutos</p>
          </div>
          <Link to="/porteria/alertas" className="ml-auto rounded-lg bg-red-700 px-5 py-2 font-bold text-white">
            Atender
          </Link>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {contadores.map(([texto, valor, icono]) => (
            <div key={texto} className="rounded-xl bg-white p-6 shadow-sm">
              <Icon name={icono} className="size-6 text-[#0A2463]" />
              <p className="mt-4 text-3xl font-bold">{valor}</p>
              <p className="text-sm text-[#65738e]">{texto}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default PorteriaInicio
