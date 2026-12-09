import MenuResidente from '../components/MenuResidente'

// Comunicados: [título, fecha, prioridad, colores, texto]
const comunicados = [
  ['Corte de agua programado', '3 dic 2026', 'Alta', 'bg-red-100 text-red-800', 'El sábado 6 de diciembre no habrá agua de 8:00 a. m. a 2:00 p. m. por mantenimiento del tanque.'],
  ['Asamblea general de propietarios', '1 dic 2026', 'Media', 'bg-[#FFF3CD] text-[#16213E]', 'La asamblea será el 14 de diciembre a las 9:00 a. m. en el salón comunal.'],
  ['Horario de la piscina en diciembre', '28 nov 2026', 'Baja', 'bg-[#E8EDFA] text-[#0A2463]', 'Durante diciembre la piscina abre de martes a domingo, de 9:00 a. m. a 6:00 p. m.'],
]

function ResidenteComunicados() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuResidente />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Comunicados</h1>
        <p className="mt-1 text-[#65738e]">Información oficial de la administración.</p>

        <div className="mt-8 flex flex-col gap-4">
          {comunicados.map(([titulo, fecha, prioridad, colores, texto]) => (
            <article key={titulo} className="rounded-xl bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold">{titulo}</h2>
                <span className={'rounded-full px-3 py-1 text-sm font-bold ' + colores}>Prioridad {prioridad}</span>
              </div>
              <p className="text-sm text-[#65738e]">{fecha}</p>
              <p className="mt-3">{texto}</p>
            </article>
          ))}
        </div>
      </main>
    </div>
  )
}

export default ResidenteComunicados
