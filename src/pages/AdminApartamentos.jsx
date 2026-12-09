import MenuAdmin from '../components/MenuAdmin'

// Datos de ejemplo: [torre, número, tipo, coeficiente, estado]
const apartamentos = [
  ['1', '101', 'Apartamento', '0,6944', 'Activo'],
  ['1', '302', 'Apartamento', '0,6944', 'Activo'],
  ['2', '502', 'Apartamento', '0,7120', 'Activo'],
  ['3', 'L-01', 'Local', '1,2500', 'Inactivo'],
]

function AdminApartamentos() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuAdmin />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Apartamentos</h1>
        <p className="mt-1 text-[#65738e]">Unidades del conjunto y su estado.</p>

        {/* Tabla de apartamentos */}
        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Torre</th>
                <th>Número</th>
                <th>Tipo</th>
                <th>Coeficiente</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {apartamentos.map(([torre, numero, tipo, coeficiente, estado]) => (
                <tr key={torre + numero} className="border-b">
                  <td className="py-3">{torre}</td>
                  <td>{numero}</td>
                  <td>{tipo}</td>
                  <td>{coeficiente}</td>
                  <td>{estado}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Formulario para crear un apartamento */}
        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Crear apartamento</h2>

          <label className="flex flex-col gap-1 font-bold">
            Torre
            <input type="number" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Número
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Tipo
            <select className="rounded-lg border p-3 font-normal">
              <option>Apartamento</option>
              <option>Local</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Coeficiente
            <input type="text" placeholder="0,6944" className="rounded-lg border p-3 font-normal" />
          </label>

          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Guardar apartamento</button>
        </form>
      </main>
    </div>
  )
}

export default AdminApartamentos
