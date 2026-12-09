import MenuResidente from '../components/MenuResidente'

// Zonas: [nombre, capacidad, horario]
const zonas = [
  ['Salón comunal', '60 personas', '8:00 a. m. - 10:00 p. m.'],
  ['Zona BBQ', '20 personas', '10:00 a. m. - 8:00 p. m.'],
  ['Cancha múltiple', '16 personas', '6:00 a. m. - 9:00 p. m.'],
  ['Piscina', '30 personas', '9:00 a. m. - 6:00 p. m.'],
]

// Mis reservas: [zona, fecha, horario, estado]
const reservas = [
  ['Zona BBQ', '27 dic 2026', '2:00 p. m. - 6:00 p. m.', 'Pendiente'],
  ['Salón comunal', '15 nov 2026', '4:00 p. m. - 9:00 p. m.', 'Aprobada'],
]

function ResidenteZonas() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuResidente />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Zonas comunes</h1>
        <p className="mt-1 text-[#65738e]">Consulta las zonas y solicita una reserva.</p>

        <p className="mt-6 rounded-lg bg-green-50 p-4 font-bold text-green-800">Tu apartamento está al día y puede solicitar reservas.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {zonas.map(([nombre, capacidad, horario]) => (
            <div key={nombre} className="rounded-xl bg-white p-6">
              <h2 className="text-lg font-bold">{nombre}</h2>
              <p className="text-sm text-[#65738e]">{capacidad}</p>
              <p className="text-sm text-[#65738e]">{horario}</p>
            </div>
          ))}
        </div>

        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Solicitar reserva</h2>
          <label className="flex flex-col gap-1 font-bold">
            Zona común
            <select className="rounded-lg border p-3 font-normal" required>
              <option value="">Selecciona</option>
              <option>Salón comunal</option>
              <option>Zona BBQ</option>
              <option>Cancha múltiple</option>
              <option>Piscina</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Fecha
            <input type="date" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Hora de inicio
            <input type="time" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Hora de fin
            <input type="time" className="rounded-lg border p-3 font-normal" required />
          </label>
          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Enviar solicitud</button>
        </form>

        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Mis reservas</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Zona</th>
                <th>Fecha</th>
                <th>Horario</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {reservas.map(([zona, fecha, horario, estado]) => (
                <tr key={zona + fecha} className="border-b">
                  <td className="py-3">{zona}</td>
                  <td>{fecha}</td>
                  <td>{horario}</td>
                  <td>{estado}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default ResidenteZonas
