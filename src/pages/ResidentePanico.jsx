import MenuResidente from '../components/MenuResidente'

function ResidentePanico() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuResidente />

      <main className="flex flex-1 flex-col items-center p-8 text-center">
        <h1 className="text-3xl font-bold text-[#0A2463]">Botón de pánico</h1>
        <p className="mt-1 max-w-md text-[#65738e]">Úsalo solo en una emergencia. Portería recibe tu nombre, torre y apartamento.</p>

        <label className="mt-8 flex w-full max-w-xs flex-col gap-1 text-left font-bold">
          Tipo de emergencia
          <select className="rounded-lg border bg-white p-3 font-normal">
            <option>Médica</option>
            <option>Intrusión</option>
            <option>Incendio</option>
            <option>Otra</option>
          </select>
        </label>

        <button className="mt-10 size-56 rounded-full bg-red-700 text-6xl font-bold text-white shadow-xl hover:bg-red-800">
          SOS
        </button>

        <p className="mt-8 text-sm text-[#65738e]">En Figma el botón se mantiene presionado 2 segundos para evitar alertas por error. Eso necesita useState y se agrega después.</p>
      </main>
    </div>
  )
}

export default ResidentePanico
