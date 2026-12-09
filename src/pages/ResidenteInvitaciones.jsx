import MenuResidente from '../components/MenuResidente'
import { Icon } from '../components/Icon'

// Mis invitaciones: [invitado, fecha, acceso, código]
const invitaciones = [
  ['Laura Gómez', '5 dic 2026, 2:00 p. m.', 'Peatonal', 'VG-4821'],
  ['Andrés Mora', '7 dic 2026, 7:30 p. m.', 'Vehicular', 'VG-5530'],
]

function ResidenteInvitaciones() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuResidente />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Invitaciones</h1>
        <p className="mt-1 text-[#65738e]">Genera un código de entrada para tus visitantes.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">

          <form className="grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2 lg:col-span-2">
            <h2 className="text-xl font-bold md:col-span-2">Invitar visitante</h2>
            <label className="flex flex-col gap-1 font-bold">
              Nombre del invitado
              <input type="text" className="rounded-lg border p-3 font-normal" required />
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Número de documento
              <input type="text" className="rounded-lg border p-3 font-normal" required />
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Fecha de visita
              <input type="date" className="rounded-lg border p-3 font-normal" required />
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Hora
              <input type="time" className="rounded-lg border p-3 font-normal" required />
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Tipo de acceso
              <select className="rounded-lg border p-3 font-normal">
                <option>Peatonal</option>
                <option>Vehicular</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Placa (si es vehicular)
              <input type="text" placeholder="ABC 123" className="rounded-lg border p-3 font-normal uppercase" />
            </label>
            <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Generar invitación</button>
          </form>

          {/* La tarjeta de la invitación */}
          <div className="flex flex-col items-center rounded-xl bg-[#0A2463] p-6 text-center text-white">
            <p className="text-sm font-bold uppercase tracking-widest">Invitación ViviGest</p>
            <Icon name="qr" className="my-6 size-32" />
            <p className="font-mono text-2xl font-bold">VG-4821</p>
            <p className="mt-2 text-sm">Laura Gómez · 5 dic, 2:00 p. m.</p>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Mis invitaciones</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Invitado</th>
                <th>Fecha</th>
                <th>Acceso</th>
                <th>Código</th>
              </tr>
            </thead>
            <tbody>
              {invitaciones.map(([invitado, fecha, acceso, codigo]) => (
                <tr key={codigo} className="border-b">
                  <td className="py-3">{invitado}</td>
                  <td>{fecha}</td>
                  <td>{acceso}</td>
                  <td className="font-mono font-bold">{codigo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default ResidenteInvitaciones
