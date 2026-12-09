import MenuPorteria from '../components/MenuPorteria'

// Personas dentro del conjunto: [nombre, tipo, destino, hora, estado]
const adentro = [
  ['Juan Sebastián López', 'Visitante', 'Torre 1 - 302', '3:42 p. m.', 'Esperando aprobación'],
  ['Carlos Pérez', 'Domiciliario', 'Torre 2 - 504', '3:50 p. m.', 'Adentro'],
  ['Laura Gómez', 'Invitado', 'Torre 3 - 201', '2:15 p. m.', 'Adentro'],
]

function PorteriaAcceso() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuPorteria />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Control de acceso</h1>
        <p className="mt-1 text-[#65738e]">Valida invitaciones y registra quién entra al conjunto.</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          {/* Validar invitación */}
          <form className="flex flex-col gap-4 rounded-xl bg-white p-6">
            <h2 className="text-xl font-bold">Validar invitación</h2>
            <label className="flex flex-col gap-1 font-bold">
              Código QR
              <input type="text" placeholder="Escribe o escanea el código" className="rounded-lg border p-3 font-normal" required />
            </label>
            <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white">Validar código</button>
          </form>

          {/* Registro express de domiciliario */}
          <form className="flex flex-col gap-4 rounded-xl bg-white p-6">
            <h2 className="text-xl font-bold">Domiciliario</h2>
            <label className="flex flex-col gap-1 font-bold">
              Empresa
              <select className="rounded-lg border p-3 font-normal">
                <option>Rappi</option>
                <option>Didi</option>
                <option>Farmacia</option>
                <option>Otra</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Torre y apartamento
              <input type="text" placeholder="Torre 2 - 504" className="rounded-lg border p-3 font-normal" required />
            </label>
            <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white">Registrar ingreso</button>
          </form>
        </div>

        {/* Visita no anunciada */}
        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Visita no anunciada</h2>
          <p className="text-[#65738e] md:col-span-2">El residente recibe el aviso y aprueba o rechaza la entrada desde su cuenta.</p>
          <label className="flex flex-col gap-1 font-bold">
            Tipo de documento
            <select className="rounded-lg border p-3 font-normal">
              <option>Cédula de ciudadanía</option>
              <option>Cédula de extranjería</option>
              <option>Pasaporte</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Número de documento
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Nombre
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Torre y apartamento
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Placa (si viene en carro)
            <input type="text" placeholder="ABC 123" className="rounded-lg border p-3 font-normal" />
          </label>
          <button className="self-end rounded-lg bg-[#0A2463] p-3 font-bold text-white">Anunciar al residente</button>
        </form>

        {/* Tabla: personas dentro */}
        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Personas dentro del conjunto</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Nombre</th>
                <th>Tipo</th>
                <th>Destino</th>
                <th>Hora de entrada</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {adentro.map(([nombre, tipo, destino, hora, estado]) => (
                <tr key={nombre} className="border-b">
                  <td className="py-3">{nombre}</td>
                  <td>{tipo}</td>
                  <td>{destino}</td>
                  <td>{hora}</td>
                  <td><span className="rounded-full bg-[#E8EDFA] px-3 py-1 text-sm">{estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default PorteriaAcceso
