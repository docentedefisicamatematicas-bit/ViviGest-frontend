import MenuAdmin from '../components/MenuAdmin'

// Visitantes bloqueados: [nombre, documento, observación]
const bloqueados = [
  ['Ricardo Salinas', 'CC 1.098.776.120', 'Daños en zona BBQ, julio 2026'],
  ['Persona sin identificar', 'CC 80.441.902', 'Intento de ingreso con invitación falsa'],
]

function AdminBloqueados() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuAdmin />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Visitantes bloqueados</h1>
        <p className="mt-1 text-[#65738e]">Personas que no tienen permitido el ingreso.</p>

        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Nombre</th>
                <th>Documento</th>
                <th>Observación</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {bloqueados.map(([nombre, documento, observacion]) => (
                <tr key={documento} className="border-b">
                  <td className="py-3 font-bold text-red-700">{nombre}</td>
                  <td>{documento}</td>
                  <td>{observacion}</td>
                  <td>
                    <button className="rounded-lg border px-3 py-1 text-sm font-bold">Quitar bloqueo</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-3">
          <h2 className="text-xl font-bold md:col-span-3">Bloquear a una persona</h2>

          <label className="flex flex-col gap-1 font-bold">
            Nombre
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Documento
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Observación
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>

          <button className="rounded-lg bg-red-700 p-3 font-bold text-white md:col-span-3">Bloquear</button>
        </form>
      </main>
    </div>
  )
}

export default AdminBloqueados
