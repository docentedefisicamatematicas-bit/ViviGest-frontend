import { Link } from 'react-router-dom'
import { Brand } from './Brand'
import { Icon } from './Icon'

// Las opciones del menú de portería: [dirección, texto, ícono]
const opciones = [
  ['/porteria', 'Inicio', 'home'],
  ['/porteria/correspondencia', 'Correspondencia', 'package'],
  ['/porteria/acceso', 'Control de acceso', 'qr'],
  ['/porteria/parqueadero', 'Parqueadero', 'car'],
  ['/porteria/alertas', 'Alertas de pánico', 'bell'],
]

function MenuPorteria() {
  return (
    <aside className="w-64 shrink-0 bg-white p-6">
      <Brand />
      <p className="mt-2 text-xs font-bold uppercase tracking-widest text-[#65738e]">SIGER · Portería</p>

      <nav className="mt-8 flex flex-col gap-1">
        {opciones.map(([ruta, texto, icono]) => (
          <Link key={ruta} to={ruta} className="flex items-center gap-3 rounded-lg px-3 py-2 text-[#16213E] hover:bg-[#F4F6F8]">
            <Icon name={icono} className="size-5 text-[#0A2463]" />
            {texto}
          </Link>
        ))}
      </nav>

      <Link to="/login" className="mt-8 flex items-center gap-3 rounded-lg px-3 py-2 text-red-700 hover:bg-red-50">
        <Icon name="logout" className="size-5" />
        Cerrar sesión
      </Link>
    </aside>
  )
}

export default MenuPorteria
