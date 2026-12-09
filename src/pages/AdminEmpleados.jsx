import MenuAdmin from '../components/MenuAdmin'

// Datos de ejemplo: [nombre, documento, contrato, EPS, caja, pensión]
const empleados = [
  ['Óscar Hernando Ruiz', 'CC 79.884.120', 'CT-2026-014', 'Sura', 'Compensar', 'Colpensiones'],
  ['Luz Dary Peña', 'CC 52.301.887', 'CT-2026-021', 'Sanitas', 'Cafam', 'Porvenir'],
]

function AdminEmpleados() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuAdmin />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Empleados</h1>
        <p className="mt-1 text-[#65738e]">Personal del conjunto y su afiliación.</p>

        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Nombre</th>
                <th>Documento</th>
                <th>Contrato</th>
                <th>EPS</th>
                <th>Caja de compensación</th>
                <th>Pensión</th>
              </tr>
            </thead>
            <tbody>
              {empleados.map(([nombre, documento, contrato, eps, caja, pension]) => (
                <tr key={contrato} className="border-b">
                  <td className="py-3 font-bold">{nombre}</td>
                  <td>{documento}</td>
                  <td>{contrato}</td>
                  <td>{eps}</td>
                  <td>{caja}</td>
                  <td>{pension}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Agregar empleado</h2>

          <label className="flex flex-col gap-1 font-bold">
            Nombre completo
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Documento
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Número de contrato
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            EPS
            <input type="text" className="rounded-lg border p-3 font-normal" />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Caja de compensación
            <input type="text" className="rounded-lg border p-3 font-normal" />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Fondo de pensión
            <input type="text" className="rounded-lg border p-3 font-normal" />
          </label>

          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Agregar empleado</button>
        </form>
      </main>
    </div>
  )
}

export default AdminEmpleados
