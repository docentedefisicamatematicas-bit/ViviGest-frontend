import MenuAdmin from '../components/MenuAdmin'
import { Icon } from '../components/Icon'

// Los números del resumen: [texto, valor, ícono]
const resumen = [
  ['Apartamentos', '144', 'home'],
  ['Residentes', '386', 'people'],
  ['Reservas pendientes', '8', 'calendar'],
  ['Pagos por revisar', '12', 'money'],
  ['Cartera en mora', '$ 28.450.000', 'alert'],
  ['Alertas del mes', '6', 'bell'],
]

function AdminInicio() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuAdmin />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Panel administrativo</h1>
        <p className="mt-1 text-[#65738e]">Resumen del conjunto Altos del Nogal.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {resumen.map(([texto, valor, icono]) => (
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

export default AdminInicio
