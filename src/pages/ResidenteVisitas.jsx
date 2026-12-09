import MenuResidente from '../components/MenuResidente'

// Historial: [visitante, fecha, respuesta]
const historial = [
  ['Laura Gómez', '2 dic 2026', 'Aprobada'],
  ['Domicilio Rappi', '30 nov 2026', 'Aprobada'],
  ['Vendedor de seguros', '28 nov 2026', 'Rechazada'],
]

function ResidenteVisitas() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuResidente />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Visitas por aprobar</h1>
        <p className="mt-1 text-[#65738e]">Personas que llegaron sin invitación y esperan en portería.</p>

        {/* La visita en espera */}
        <div className="mt-8 rounded-xl border-l-8 border-[#0A2463] bg-white p-6">
          <p className="text-sm font-bold uppercase tracking-widest text-[#65738e]">En portería desde las 3:42 p. m.</p>
          <h2 className="mt-1 text-2xl font-bold">Juan Sebastián López</h2>
          <p className="text-[#65738e]">Cédula 1.020.456.789 · Llegó a pie</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="rounded-lg bg-green-700 px-5 py-3 font-bold text-white">Aprobar ingreso</button>
            <button className="rounded-lg bg-red-700 px-5 py-3 font-bold text-white">Rechazar</button>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Historial de visitas</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Visitante</th>
                <th>Fecha</th>
                <th>Respuesta</th>
              </tr>
            </thead>
            <tbody>
              {historial.map(([visitante, fecha, respuesta]) => (
                <tr key={visitante} className="border-b">
                  <td className="py-3">{visitante}</td>
                  <td>{fecha}</td>
                  <td>{respuesta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default ResidenteVisitas
