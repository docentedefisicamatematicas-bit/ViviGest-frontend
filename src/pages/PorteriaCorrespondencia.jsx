import MenuPorteria from '../components/MenuPorteria'

// Paquetes pendientes: [apartamento, empresa, guía, tipo, código de retiro]
const pendientes = [
  ['Torre 1 - 302', 'Servientrega', 'SV-889213', 'Caja', '4821'],
  ['Torre 2 - 504', 'MercadoLibre', 'ML-551027', 'Sobre', '7390'],
  ['Torre 3 - 201', 'DHL', 'DH-110482', 'Caja', '2615'],
]

function PorteriaCorrespondencia() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuPorteria />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Correspondencia</h1>
        <p className="mt-1 text-[#65738e]">Registra los paquetes que llegan y controla su entrega.</p>

        {/* Formulario: registrar paquete */}
        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Registrar paquete</h2>

          <label className="flex flex-col gap-1 font-bold">
            Torre y apartamento
            <select className="rounded-lg border p-3 font-normal" required>
              <option value="">Selecciona</option>
              <option>Torre 1 - 302</option>
              <option>Torre 2 - 504</option>
              <option>Torre 3 - 201</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Empresa de mensajería
            <select className="rounded-lg border p-3 font-normal" required>
              <option value="">Selecciona</option>
              <option>Servientrega</option>
              <option>DHL</option>
              <option>MercadoLibre</option>
              <option>Otra</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Número de guía
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Tipo de paquete
            <select className="rounded-lg border p-3 font-normal">
              <option>Caja</option>
              <option>Sobre</option>
              <option>Comida</option>
              <option>Domicilio</option>
            </select>
          </label>

          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Registrar paquete</button>
        </form>

        {/* Tabla: paquetes pendientes */}
        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Paquetes pendientes</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Apartamento</th>
                <th>Empresa</th>
                <th>Guía</th>
                <th>Tipo</th>
                <th>Código</th>
              </tr>
            </thead>
            <tbody>
              {pendientes.map(([apto, empresa, guia, tipo, codigo]) => (
                <tr key={guia} className="border-b">
                  <td className="py-3">{apto}</td>
                  <td>{empresa}</td>
                  <td>{guia}</td>
                  <td>{tipo}</td>
                  <td className="font-mono font-bold">{codigo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Formulario: confirmar entrega */}
        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-3">
          <h2 className="text-xl font-bold md:col-span-3">Confirmar entrega</h2>
          <label className="flex flex-col gap-1 font-bold">
            Código de retiro
            <input type="text" maxLength="4" placeholder="4821" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Quién recibe
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Documento
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <button className="rounded-lg bg-green-700 p-3 font-bold text-white md:col-span-3">Marcar como entregado</button>
        </form>
      </main>
    </div>
  )
}

export default PorteriaCorrespondencia
