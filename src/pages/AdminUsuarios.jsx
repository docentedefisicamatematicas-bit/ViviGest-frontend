import MenuAdmin from '../components/MenuAdmin'

// Datos de ejemplo: [nombre, documento, correo, teléfono, rol]
const usuarios = [
  ['Mariana Gómez Rojas', 'CC 1.032.456.789', 'mariana.gomez@email.com', '315 620 1843', 'Residente'],
  ['Óscar Hernando Ruiz', 'CC 79.884.120', 'porteria@vivigest.demo', '310 455 2290', 'Portero'],
  ['Jorge Ramírez León', 'CC 80.112.734', 'admin@vivigest.demo', '300 918 4471', 'Administrador'],
]

function AdminUsuarios() {
  return (
    <div className="flex min-h-screen bg-[#F4F6F8]">
      <MenuAdmin />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0A2463]">Usuarios</h1>
        <p className="mt-1 text-[#65738e]">Personas con cuenta en SIGER y ViviGest.</p>

        <div className="mt-8 overflow-x-auto rounded-xl bg-white p-6">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-sm text-[#65738e]">
                <th className="py-2">Nombre</th>
                <th>Documento</th>
                <th>Correo</th>
                <th>Teléfono</th>
                <th>Rol</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map(([nombre, documento, correo, telefono, rol]) => (
                <tr key={correo} className="border-b">
                  <td className="py-3 font-bold">{nombre}</td>
                  <td>{documento}</td>
                  <td>{correo}</td>
                  <td>{telefono}</td>
                  <td>
                    <span className="rounded-full bg-[#E8EDFA] px-3 py-1 text-sm text-[#0A2463]">{rol}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <form className="mt-8 grid gap-4 rounded-xl bg-white p-6 md:grid-cols-2">
          <h2 className="text-xl font-bold md:col-span-2">Crear usuario</h2>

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
            Correo
            <input type="email" className="rounded-lg border p-3 font-normal" required />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Teléfono
            <input type="tel" className="rounded-lg border p-3 font-normal" />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Rol
            <select className="rounded-lg border p-3 font-normal">
              <option>Residente</option>
              <option>Portero</option>
              <option>Administrador</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Apartamento (si es residente)
            <input type="text" placeholder="Torre 1 - Apto 302" className="rounded-lg border p-3 font-normal" />
          </label>
          <label className="flex flex-col gap-1 font-bold">
            Vínculo con el apartamento
            <select className="rounded-lg border p-3 font-normal">
              <option>Propietario</option>
              <option>Arrendatario</option>
            </select>
          </label>

          <button className="rounded-lg bg-[#0A2463] p-3 font-bold text-white md:col-span-2">Crear usuario</button>
        </form>
      </main>
    </div>
  )
}

export default AdminUsuarios
