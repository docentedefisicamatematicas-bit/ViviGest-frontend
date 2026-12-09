import MenuResidente from '../components/MenuResidente'

// Resumen: [texto, valor]
const resumen = [
  ['Saldo pendiente', '$ 285.000'],
  ['Fecha límite', '10 ene 2027'],
  ['Estado', 'Al día'],
]

// Cobros: [concepto, periodo, valor, estado]
const cobros = [
  ['Administración', 'Enero 2027', '$ 285.000', 'Por pagar'],
  ['Administración', 'Diciembre 2026', '$ 285.000', 'Pagado'],
  ['Parqueadero', 'Diciembre 2026', '$ 60.000', 'Pagado'],
]

function ResidenteFinanzas() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuResidente />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Mis finanzas</h1>
        <p className="mt-1 text-[#65738e]">Consulta tus cobros, reporta pagos y pide tu paz y salvo.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {resumen.map(([texto, valor]) => (
            <div key={texto} className="rounded-xl bg-white p-6">
              <p className="text-sm text-[#65738e]">{texto}</p>
              <p className="text-2xl font-bold text-[#0A2463]">{valor}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Cobros</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Concepto</th>
                <th>Periodo</th>
                <th>Valor</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {cobros.map(([concepto, periodo, valor, estado]) => (
                <tr key={concepto + periodo} className="border-b">
                  <td className="py-3">{concepto}</td>
                  <td>{periodo}</td>
                  <td>{valor}</td>
                  <td>{estado}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Reportar pago */}
        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Reportar pago</h2>
          <label className="flex flex-col gap-1 font-bold">
            Cobro a pagar
            <select className="rounded-lg border p-3 font-normal" required>
              <option value="">Selecciona</option>
              <option>Administración · Enero 2027</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Fecha de pago
            <input type="date" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Valor pagado
            <input type="number" placeholder="285000" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Método de pago
            <select className="rounded-lg border p-3 font-normal">
              <option>Transferencia</option>
              <option>PSE</option>
              <option>Efectivo</option>
              <option>Tarjeta</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Referencia
            <input type="text" className="rounded-lg border p-3 font-normal" />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Comprobante
            <input type="file" className="rounded-lg border p-3 font-normal" required />
          </label>
          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Reportar pago</button>
        </form>

        {/* Paz y salvo */}
        <form className="mt-8 flex flex-wrap items-end gap-4 rounded-xl bg-white p-6">
          <label className="flex flex-1 flex-col gap-1 font-bold">
            Solicitar paz y salvo para
            <select className="rounded-lg border p-3 font-normal">
              <option>Venta</option>
              <option>Arriendo</option>
              <option>Mudanza</option>
              <option>Trámite notarial</option>
            </select>
          </label>
          <button className="rounded-lg border-2 border-[#0A2463] px-5 py-3 font-bold text-[#0A2463]">Solicitar paz y salvo</button>
        </form>
      </main>
    </div>
  )
}

export default ResidenteFinanzas
