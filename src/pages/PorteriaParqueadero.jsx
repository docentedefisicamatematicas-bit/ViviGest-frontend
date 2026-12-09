import MenuPorteria from '../components/MenuPorteria'

// Las bahías: [código, estado, colores]
const bahias = [
  ['V-01', 'Libre', 'bg-green-100 text-green-800'],
  ['V-02', 'Ocupada', 'bg-red-100 text-red-800'],
  ['V-03', 'Libre', 'bg-green-100 text-green-800'],
  ['V-04', 'Libre', 'bg-green-100 text-green-800'],
  ['V-05', 'Ocupada', 'bg-red-100 text-red-800'],
  ['V-06', 'Libre', 'bg-green-100 text-green-800'],
  ['V-07', 'Ocupada', 'bg-red-100 text-red-800'],
  ['V-08', 'Libre', 'bg-green-100 text-green-800'],
]

// Vehículos dentro: [placa, tipo, bahía, destino, hora de entrada]
const vehiculos = [
  ['KLM 482', 'Carro', 'V-02', 'Torre 1 - 302', '9:34 a. m.'],
  ['QWE 19F', 'Moto', 'V-05', 'Torre 2 - 504', '10:10 a. m.'],
  ['TYU 551', 'Carro', 'V-07', 'Torre 3 - 201', '11:02 a. m.'],
]

function PorteriaParqueadero() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuPorteria />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Parqueadero de visitantes</h1>
        <p className="mt-1 text-[#65738e]">Asigna bahías y controla cuánto tiempo lleva cada vehículo.</p>

        {/* El mapa de bahías */}
        <div className="mt-8 rounded-xl bg-white p-6">
          <div className="grid grid-cols-4 gap-3">
            {bahias.map(([codigo, estado, colores]) => (
              <div key={codigo} className={'rounded-xl p-4 text-center font-bold ' + colores}>
                {codigo}
                <p className="text-sm font-normal">{estado}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-4 text-sm">
            <span className="text-green-800">Verde: libre</span>
            <span className="text-red-800">Rojo: ocupada</span>
          </div>
        </div>

        {/* Formulario: asignar bahía */}
        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Asignar bahía</h2>
          <label className="flex flex-col gap-1 font-bold">
            Placa
            <input type="text" placeholder="ABC 123" className="rounded-lg border p-3 font-normal uppercase" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Tipo
            <select className="rounded-lg border p-3 font-normal">
              <option>Carro</option>
              <option>Moto</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Torre y apartamento destino
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Bahía
            <select className="rounded-lg border p-3 font-normal" required>
              <option value="">Selecciona una bahía libre</option>
              <option>V-01</option>
              <option>V-03</option>
              <option>V-04</option>
              <option>V-06</option>
              <option>V-08</option>
            </select>
          </label>
          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Asignar bahía</button>
        </form>

        {/* Tabla: vehículos dentro */}
        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Vehículos dentro</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Placa</th>
                <th>Tipo</th>
                <th>Bahía</th>
                <th>Destino</th>
                <th>Entrada</th>
              </tr>
            </thead>
            <tbody>
              {vehiculos.map(([placa, tipo, bahia, destino, hora]) => (
                <tr key={placa} className="border-b">
                  <td className="py-3 font-bold">{placa}</td>
                  <td>{tipo}</td>
                  <td>{bahia}</td>
                  <td>{destino}</td>
                  <td>{hora}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default PorteriaParqueadero
