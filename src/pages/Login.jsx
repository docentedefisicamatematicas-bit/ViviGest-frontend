import { Link } from 'react-router-dom'
import { Brand } from '../components/Brand'

function Login() {
  return (
    <div className="grid min-h-screen md:grid-cols-2">

      {/* Columna izquierda: el formulario */}
      <div className="bg-[#F4F6F8] p-8">
        <Brand />

        <div className="mx-auto mt-24 flex max-w-md flex-col gap-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0A2463]">Bienvenido de nuevo</p>
          <h1 className="text-3xl font-bold text-[#0A2463]">Ingresa a tu comunidad</h1>
          <p className="mb-4 text-[#65738e]">Accede a ViviGest con la cuenta que te dio la administración.</p>

          <label className="font-bold">Correo electrónico</label>
          <input type="email" placeholder="nombre@correo.com" className="rounded-lg border bg-white p-3" />

          <label className="font-bold">Contraseña</label>
          <input type="password" placeholder="Tu contraseña" className="rounded-lg border bg-white p-3" />

          <p className="text-right text-sm font-bold text-[#0A2463]">¿Olvidaste tu contraseña?</p>

          <Link to="/admin" className="rounded-lg bg-[#0A2463] p-3 text-center font-bold text-white">
            Ingresar
          </Link>

          {/* Vista de prueba: un enlace para entrar a cada perfil */}
          <p className="mt-4 text-center text-sm text-[#65738e]">Vista de prueba: entrar como</p>
          <div className="grid grid-cols-3 gap-2">
            <Link to="/admin" className="rounded-lg border bg-white p-2 text-center text-sm font-bold text-[#0A2463]">Administrador</Link>
            <Link to="/porteria" className="rounded-lg border bg-white p-2 text-center text-sm font-bold text-[#0A2463]">Portería</Link>
            <Link to="/residente" className="rounded-lg border bg-white p-2 text-center text-sm font-bold text-[#0A2463]">Residente</Link>
          </div>

          <p className="mt-4 rounded-lg bg-[#E8EDFA] p-3 text-center text-sm text-[#0A2463]">
            Las cuentas son creadas por la administración.
          </p>
        </div>
      </div>

      {/* Columna derecha: el panel azul */}
      <div className="hidden items-end bg-[#0A2463] p-16 md:flex">
        <p className="text-4xl font-bold text-white">
          "Administrar una comunidad también es cuidar a quienes la hacen hogar."
        </p>
      </div>

    </div>
  )
}

export default Login
