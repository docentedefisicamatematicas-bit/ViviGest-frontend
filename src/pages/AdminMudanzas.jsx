import MenuAdmin from '../components/MenuAdmin'

// Solicitudes: [apartamento, tipo, fecha, franja, estado]
const mudanzas = [
  ['Torre 3 - Apto 704', 'Salida', '29 dic 2026', '8:00 a. m. - 12:00 m.', 'Pendiente'],
  ['Torre 1 - Apto 210', 'Entrada', '2 ene 2027', '12:00 m. - 4:00 p. m.', 'Pendiente'],
]

function AdminMudanzas() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuAdmin />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Mudanzas</h1>
        <p className="mt-1 text-[#65738e]">Solo se aprueban si el apartamento está a paz y salvo.</p>

        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Apartamento</th>
                <th>Tipo</th>
                <th>Fecha</th>
                <th>Franja</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {mudanzas.map(([apartamento, tipo, fecha, franja, estado]) => (
                <tr key={apartamento + fecha} className="border-b">
                  <td className="py-3 font-bold">{apartamento}</td>
                  <td>{tipo}</td>
                  <td>{fecha}</td>
                  <td>{franja}</td>
                  <td>{estado}</td>
                  <td className="flex gap-2 py-3">
                    <button className="rounded-lg bg-green-700 px-3 py-1 text-sm font-bold text-white">Aprobar</button>
                    <button className="rounded-lg bg-red-700 px-3 py-1 text-sm font-bold text-white">Rechazar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default AdminMudanzas
