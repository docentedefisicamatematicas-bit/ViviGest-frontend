import MenuAdmin from '../components/MenuAdmin'

// Pagos reportados: [apartamento, valor, método, referencia, comprobante, estado]
const pagos = [
  ['Torre 1 - Apto 302', '$ 240.000', 'Transferencia', 'TRF-889120', 'recibo-302.pdf', 'Pendiente de revisión'],
  ['Torre 2 - Apto 502', '$ 275.000', 'PSE', 'PSE-4410937', 'pse-502.png', 'Pendiente de revisión'],
]

function AdminCobros() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuAdmin />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Cobros y pagos</h1>
        <p className="mt-1 text-[#65738e]">Genera cobros y aprueba los pagos reportados.</p>

        {/* Formulario para generar un cobro */}
        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Generar cobro</h2>

          <label className="flex flex-col gap-1 font-bold">
            Apartamento
            <input type="text" placeholder="Torre 1 - Apto 302" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Concepto
            <select className="rounded-lg border p-3 font-normal">
              <option>Cuota ordinaria</option>
              <option>Cuota extraordinaria</option>
              <option>Multa</option>
              <option>Parqueadero</option>
              <option>Intereses de mora</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Periodo
            <input type="month" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Valor
            <input type="number" placeholder="240000" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Fecha de emisión
            <input type="date" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Fecha de vencimiento
            <input type="date" className="rounded-lg border p-3 font-normal" required />
          </label>

          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Generar cobro</button>
        </form>

        {/* Tabla de pagos reportados */}
        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Pagos por revisar</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Apartamento</th>
                <th>Valor</th>
                <th>Método</th>
                <th>Referencia</th>
                <th>Comprobante</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {pagos.map(([apartamento, valor, metodo, referencia, comprobante, estado]) => (
                <tr key={referencia} className="border-b">
                  <td className="py-3">{apartamento}</td>
                  <td className="font-bold">{valor}</td>
                  <td>{metodo}</td>
                  <td>{referencia}</td>
                  <td className="text-[#0A2463] underline">{comprobante}</td>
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

export default AdminCobros
