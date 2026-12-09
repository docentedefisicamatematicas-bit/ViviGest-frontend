import MenuAdmin from '../components/MenuAdmin'

// Datos de ejemplo: [zona, apartamento, fecha, horario, estado]
const reservas = [
  ['Salón comunal', 'Torre 1 - Apto 302', '27 dic 2026', '2:00 p. m. - 6:00 p. m.', 'Pendiente'],
  ['Zona BBQ', 'Torre 2 - Apto 502', '28 dic 2026', '12:00 m. - 4:00 p. m.', 'Pendiente'],
  ['Cancha', 'Torre 1 - Apto 101', '20 dic 2026', '9:00 a. m. - 11:00 a. m.', 'Aprobada'],
]

function AdminReservas() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuAdmin />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Reservas</h1>
        <p className="mt-1 text-[#65738e]">Solicitudes de los residentes para usar las zonas comunes.</p>

        <div className="mt-8 flex flex-col gap-4">
          {reservas.map(([zona, apartamento, fecha, horario, estado]) => (
            <div key={zona + fecha} className="rounded-xl bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold">{zona}</h2>
                <span className="rounded-full bg-[#FFF3CD] px-3 py-1 text-sm">{estado}</span>
              </div>
              <p className="mt-2 text-[#65738e]">{apartamento} · {fecha} · {horario}</p>

              <label className="mt-4 flex flex-col gap-1 font-bold">
                Motivo (obligatorio si se rechaza)
                <textarea className="rounded-lg border p-3 font-normal" rows="2"></textarea>
              </label>

              <div className="mt-4 flex gap-3">
                <button className="rounded-lg bg-green-700 px-5 py-2 font-bold text-white">Aprobar</button>
                <button className="rounded-lg bg-red-700 px-5 py-2 font-bold text-white">Rechazar</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default AdminReservas
