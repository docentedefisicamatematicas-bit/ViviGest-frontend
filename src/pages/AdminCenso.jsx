import MenuAdmin from '../components/MenuAdmin'

// Solicitudes de integrantes nuevos: [nombre, documento, apartamento]
const solicitudes = [
  ['Valentina Gómez Ríos', 'TI 1.020.556.871', 'Torre 1 - Apto 302'],
  ['Felipe Ríos Molina', 'CC 1.014.223.390', 'Torre 2 - Apto 502'],
]

function AdminCenso() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuAdmin />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Censo</h1>
        <p className="mt-1 text-[#65738e]">Integrantes nuevos que esperan aprobación.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {solicitudes.map(([nombre, documento, apartamento]) => (
            <div key={documento} className="rounded-xl bg-white p-6">
              <h2 className="text-lg font-bold">{nombre}</h2>
              <p className="text-[#65738e]">{documento}</p>
              <p className="text-[#65738e]">{apartamento}</p>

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

export default AdminCenso
