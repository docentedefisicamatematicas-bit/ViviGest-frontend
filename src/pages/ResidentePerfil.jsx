import MenuResidente from '../components/MenuResidente'

// Mis datos: [dato, valor]
const datos = [
  ['Nombre', 'María Fernanda Gómez'],
  ['Documento', 'CC 52.318.904'],
  ['Contacto', '311 555 0192 · maria@correo.com'],
  ['Apartamento', 'Torre 1 - 302 · Propietaria'],
]

// Mi hogar: [nombre, documento, estado]
const hogar = [
  ['Andrés Gómez', 'CC 1.020.334.118', 'Aprobado'],
  ['Sofía Gómez', 'TI 1.031.552.009', 'Pendiente'],
]

// Mis vehículos: [placa, tipo, marca, color]
const vehiculos = [
  ['FTR 438', 'Carro', 'Mazda', 'Gris'],
]

function ResidentePerfil() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuResidente />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Mi perfil</h1>
        <p className="mt-1 text-[#65738e]">Tu información, tu hogar y tus vehículos.</p>

        {/* Mis datos */}
        <div className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          {datos.map(([dato, valor]) => (
            <div key={dato}>
              <p className="text-sm text-[#65738e]">{dato}</p>
              <p className="font-bold">{valor}</p>
            </div>
          ))}
        </div>

        {/* Mi hogar */}
        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Mi hogar</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Nombre</th>
                <th>Documento</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {hogar.map(([nombre, documento, estado]) => (
                <tr key={documento} className="border-b">
                  <td className="py-3">{nombre}</td>
                  <td>{documento}</td>
                  <td>{estado}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="mt-4 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Agregar integrante del hogar</h2>
          <label className="flex flex-col gap-1 font-bold">
            Nombres
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Apellidos
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Número de documento
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Teléfono
            <input type="tel" className="rounded-lg border p-3 font-normal" />
          </label>
          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Enviar solicitud</button>
        </form>

        {/* Mis vehículos */}
        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Mis vehículos</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Placa</th>
                <th>Tipo</th>
                <th>Marca</th>
                <th>Color</th>
              </tr>
            </thead>
            <tbody>
              {vehiculos.map(([placa, tipo, marca, color]) => (
                <tr key={placa} className="border-b">
                  <td className="py-3 font-bold">{placa}</td>
                  <td>{tipo}</td>
                  <td>{marca}</td>
                  <td>{color}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="mt-4 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Registrar vehículo</h2>
          <label className="flex flex-col gap-1 font-bold">
            Placa
            <input type="text" className="rounded-lg border p-3 font-normal uppercase" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Tipo
            <select className="rounded-lg border p-3 font-normal">
              <option>Carro</option>
              <option>Moto</option>
              <option>Bicicleta o eléctrico</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Marca
            <input type="text" className="rounded-lg border p-3 font-normal" />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Color
            <input type="text" className="rounded-lg border p-3 font-normal" />
          </label>
          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Registrar vehículo</button>
        </form>
      </main>
    </div>
  )
}

export default ResidentePerfil
