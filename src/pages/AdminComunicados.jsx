import MenuAdmin from '../components/MenuAdmin'

// Comunicados publicados: [título, categoría, prioridad, fecha]
const comunicados = [
  ['Suspensión temporal del servicio de agua', 'Corte de servicios', 'Alta', '18 dic 2026'],
  ['Asamblea general extraordinaria', 'Asamblea', 'Media', '15 dic 2026'],
  ['Actualización del reglamento de parqueaderos', 'Aviso general', 'Normal', '10 dic 2026'],
]

function AdminComunicados() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuAdmin />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Comunicados</h1>
        <p className="mt-1 text-[#65738e]">Avisos para todo el conjunto o para una torre.</p>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <form className="flex flex-col gap-4 rounded-xl bg-white p-6">
            <h2 className="text-xl font-bold">Nuevo comunicado</h2>

            <label className="flex flex-col gap-1 font-bold">
              Título
              <input type="text" className="rounded-lg border p-3 font-normal" required />
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Categoría
              <select className="rounded-lg border p-3 font-normal">
                <option>Corte de servicios</option>
                <option>Mantenimiento</option>
                <option>Asamblea</option>
                <option>Aviso general</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Prioridad
              <select className="rounded-lg border p-3 font-normal">
                <option>Alta</option>
                <option>Media</option>
                <option>Normal</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Contenido
              <textarea className="rounded-lg border p-3 font-normal" rows="5" required></textarea>
            </label>
            <label className="flex flex-col gap-1 font-bold">
              Destinatarios
              <select className="rounded-lg border p-3 font-normal">
                <option>Todo el conjunto</option>
                <option>Torre 1</option>
                <option>Torre 2</option>
                <option>Torre 3</option>
              </select>
            </label>

            <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white">Publicar</button>
          </form>

          <div className="flex flex-col gap-3">
            {comunicados.map(([titulo, categoria, prioridad, fecha]) => (
              <article key={titulo} className="rounded-xl bg-white p-5">
                <p className="text-sm text-[#65738e]">{categoria} · {fecha}</p>
                <h3 className="mt-1 font-bold">{titulo}</h3>
                <p className="mt-2 text-sm">Prioridad: {prioridad}</p>
              </article>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminComunicados
