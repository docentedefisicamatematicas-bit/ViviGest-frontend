import MenuResidente from '../components/MenuResidente'

// Mis solicitudes: [tipo, fecha, franja, estado]
const solicitudes = [
  ['Salida', '5 jul 2026', '8:00 a 12:00', 'Rechazada'],
  ['Entrada', '20 dic 2026', '12:00 a 4:00', 'Pendiente'],
]

function ResidenteMudanzas() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuResidente />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Mudanzas</h1>
        <p className="mt-1 text-[#65738e]">Solicita con anticipación la entrada o salida de una mudanza.</p>

        <p className="mt-6 rounded-lg bg-green-50 p-4 font-bold text-green-800">Tu apartamento está habilitado para solicitar mudanzas.</p>

        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-3">
          <h2 className="text-xl font-bold md:col-span-3">Solicitar mudanza</h2>
          <label className="flex flex-col gap-1 font-bold">
            Tipo
            <select className="rounded-lg border p-3 font-normal">
              <option>Entrada</option>
              <option>Salida</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Fecha
            <input type="date" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Franja horaria
            <select className="rounded-lg border p-3 font-normal">
              <option>8:00 a 12:00</option>
              <option>12:00 a 4:00</option>
            </select>
          </label>
          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-3">Enviar solicitud</button>
        </form>

        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Mis solicitudes</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Tipo</th>
                <th>Fecha</th>
                <th>Franja</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map(([tipo, fecha, franja, estado]) => (
                <tr key={tipo + fecha} className="border-b">
                  <td className="py-3">{tipo}</td>
                  <td>{fecha}</td>
                  <td>{franja}</td>
                  <td>{estado}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default ResidenteMudanzas
