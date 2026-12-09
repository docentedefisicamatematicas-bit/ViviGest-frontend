import MenuResidente from '../components/MenuResidente'
import { Icon } from '../components/Icon'

// Mis paquetes: [empresa, guía, llegó, código de retiro]
const paquetes = [
  ['Servientrega', 'SV-889213', 'Hoy, 10:20 a. m.', '4821'],
  ['MercadoLibre', 'ML-551027', 'Ayer, 4:05 p. m.', '7390'],
]

function ResidentePaquetes() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuResidente />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Mis paquetes</h1>
        <p className="mt-1 text-[#65738e]">Lo que llegó a portería y el código para retirarlo.</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {paquetes.map(([empresa, guia, llego, codigo]) => (
            <div key={guia} className="flex items-center gap-4 rounded-xl bg-white p-6">
              <Icon name="qr" className="size-16 shrink-0 text-[#0A2463]" />
              <div>
                <p className="font-bold">{empresa}</p>
                <p className="text-sm text-[#65738e]">Guía {guia} · {llego}</p>
                <p className="mt-2 font-mono text-2xl font-bold tracking-widest">{codigo}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Autorizar a otra persona */}
        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Autorizar a otra persona</h2>
          <p className="text-[#65738e] md:col-span-2">Si no puedes bajar, otra persona puede retirar el paquete con su documento.</p>
          <label className="flex flex-col gap-1 font-bold">
            Nombre completo
            <input type="text" className="rounded-lg border p-3 font-normal" required />
          </label>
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
            Relación
            <input type="text" placeholder="Familiar, amigo..." className="rounded-lg border p-3 font-normal" />
          </label>
          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Confirmar autorización</button>
        </form>
      </main>
    </div>
  )
}

export default ResidentePaquetes
