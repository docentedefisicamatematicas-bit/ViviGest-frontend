import { Link } from 'react-router-dom'
import { Brand } from './Brand'
import { Icon } from './Icon'

// Las opciones del menú del residente: [dirección, texto, ícono]
const opciones = [
  ['/residente', 'Inicio', 'home'],
  ['/residente/paquetes', 'Mis paquetes', 'package'],
  ['/residente/invitaciones', 'Invitaciones', 'qr'],
  ['/residente/visitas', 'Visitas por aprobar', 'people'],
  ['/residente/zonas', 'Zonas comunes', 'calendar'],
  ['/residente/finanzas', 'Mis finanzas', 'money'],
  ['/residente/comunicados', 'Comunicados', 'megaphone'],
  ['/residente/mudanzas', 'Mudanzas', 'arrow'],
  ['/residente/perfil', 'Mi perfil', 'user'],
]

function MenuResidente() {
  return (
    <aside className="w-64 shrink-0 bg-white p-6">
      <Brand />
      <p className="mt-2 text-xs font-bold uppercase tracking-widest text-[#65738e]">ViviGest · Residente</p>

      <nav className="mt-8 flex flex-col gap-1">
        {opciones.map(([ruta, texto, icono]) => (
          <Link key={ruta} to={ruta} className="flex items-center gap-3 rounded-lg px-3 py-2 text-[#16213E] hover:bg-[#F4F6F8]">
            <Icon name={icono} className="size-5 text-[#0A2463]" />
            {texto}
          </Link>
        ))}
      </nav>

      <Link to="/residente/panico" className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-red-700 p-3 font-bold text-white">
        <Icon name="alert" className="size-5" />
        Botón de pánico
      </Link>

      <Link to="/login" className="mt-4 flex items-center gap-3 rounded-lg px-3 py-2 text-red-700 hover:bg-red-50">
        <Icon name="logout" className="size-5" />
        Cerrar sesión
      </Link>
    </aside>
  )
}

export default MenuResidente
