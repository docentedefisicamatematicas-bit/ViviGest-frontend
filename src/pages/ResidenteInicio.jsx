import { Link } from 'react-router-dom'
import MenuResidente from '../components/MenuResidente'
import { Icon } from '../components/Icon'

// El resumen: [texto, valor, detalle, ícono]
const resumen = [
  ['Paquetes pendientes', '2', 'Listos para retirar', 'package'],
  ['Próxima reserva', 'Sáb 27 dic', 'Zona BBQ · 2:00 p. m.', 'calendar'],
  ['Saldo pendiente', '$ 285.000', 'Vence el 10 de enero', 'money'],
  ['Comunicados nuevos', '3', 'Uno de prioridad alta', 'megaphone'],
]

// Últimos comunicados: [título, fecha]
const comunicados = [
  ['Corte de agua programado', '3 dic 2026'],
  ['Asamblea general de propietarios', '1 dic 2026'],
  ['Horario de la piscina en diciembre', '28 nov 2026'],
]

function ResidenteInicio() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuResidente />

      <main className="flex-1 p-8">
        <p className="text-sm font-bold uppercase tracking-widest text-[#65738e]">Torre 1 · Apartamento 302</p>
        <h1 className="text-3xl font-bold text-[#0A2463]">Hola, María</h1>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {resumen.map(([texto, valor, detalle, icono]) => (
            <div key={texto} className="rounded-xl bg-white p-6 shadow-sm">
              <Icon name={icono} className="size-6 text-[#0A2463]" />
              <p className="mt-4 text-sm text-[#65738e]">{texto}</p>
              <p className="text-2xl font-bold">{valor}</p>
              <p className="text-sm text-[#65738e]">{detalle}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl bg-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Últimos comunicados</h2>
            <Link to="/residente/comunicados" className="font-bold text-[#0A2463]">Ver todos</Link>
          </div>
          <ul className="mt-4">
            {comunicados.map(([titulo, fecha]) => (
              <li key={titulo} className="flex justify-between border-b py-3">
                <span>{titulo}</span>
                <span className="text-sm text-[#65738e]">{fecha}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  )
}

export default ResidenteInicio
