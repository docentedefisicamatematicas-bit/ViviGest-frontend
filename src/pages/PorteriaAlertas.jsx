import MenuPorteria from '../components/MenuPorteria'
import { Icon } from '../components/Icon'

// Historial: [fecha, apartamento, tipo, quién atendió]
const historial = [
  ['1 dic 2026', 'Torre 1 - 101', 'Intrusión', 'Óscar Ruiz'],
  ['24 nov 2026', 'Torre 3 - 201', 'Médica', 'Pedro Díaz'],
]

function PorteriaAlertas() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuPorteria />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Alertas de pánico</h1>
        <p className="mt-1 text-[#65738e]">Atiende y documenta las emergencias reportadas.</p>

        {/* La alerta activa */}
        <div className="mt-8 rounded-xl border-2 border-red-700 bg-white p-6">
          <div className="flex items-center gap-3">
            <Icon name="alert" className="size-8 text-red-700" />
            <h2 className="text-2xl font-bold text-red-700">Emergencia médica</h2>
          </div>

          <div className="mt-4 grid gap-2 md:grid-cols-3">
            <p><span className="font-bold">Residente:</span> Diana Marcela Ríos, Torre 2 - 401</p>
            <p><span className="font-bold">Teléfono:</span> 310 555 2040</p>
            <p><span className="font-bold">Hora:</span> 3:58 p. m.</p>
          </div>

          <button className="mt-6 rounded-lg bg-red-700 px-5 py-3 font-bold text-white">Atender emergencia</button>

          <label className="mt-6 flex flex-col gap-1 font-bold">
            Reseña de atención
            <textarea rows="3" placeholder="Qué se hizo y quién atendió" className="rounded-lg border p-3 font-normal"></textarea>
          </label>
          <button className="mt-4 rounded-lg bg-[#0A2463] px-5 py-3 font-bold text-white">Cerrar emergencia</button>
        </div>

        {/* Historial */}
        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">Historial de alertas</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Fecha</th>
                <th>Apartamento</th>
                <th>Tipo</th>
                <th>Atendió</th>
              </tr>
            </thead>
            <tbody>
              {historial.map(([fecha, apto, tipo, atendio]) => (
                <tr key={fecha + apto} className="border-b">
                  <td className="py-3">{fecha}</td>
                  <td>{apto}</td>
                  <td>{tipo}</td>
                  <td>{atendio}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default PorteriaAlertas
