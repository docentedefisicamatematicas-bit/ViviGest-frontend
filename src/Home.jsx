import { Link } from 'react-router-dom'
import { Brand } from './components/Brand'
import { Icon } from './components/Icon'
const benefits = [
  [
    'building',
    'Todo el conjunto en un solo lugar',
    'Unidades, propietarios y zonas comunes organizados con claridad.',
  ],
  [
    'calendar',
    'Reservas sin complicaciones',
    'Consulta espacios disponibles y lleva el control de cada reserva.',
  ],
  [
    'tools',
    'Operación coordinada',
    'Asigna tareas al equipo y da seguimiento al trabajo cotidiano.',
  ],
]
export function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f8fc] text-[#16213E]">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Brand />
        <Link
          className="rounded-xl bg-[#0A2463] px-5 py-2.5 text-sm font-bold text-white"
          to="/login"
        >
          Ingresar
        </Link>
      </nav>
      <section className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C8D3ED] bg-white px-3 py-1.5 text-xs font-extrabold uppercase tracking-[.12em] text-[#0A2463]">
            <Icon name="spark" className="size-4" />
            Comunidades que funcionan mejor
          </div>
          <h1 className="text-[clamp(3rem,7vw,5.8rem)] font-extrabold leading-[.94] tracking-[-.065em]">
            Tu comunidad, <span className="text-[#0A2463]">más cerca.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#65738e]">
            Simplificamos la administración de conjuntos residenciales para que cada persona sepa
            qué pasa, qué sigue y cómo participar.
          </p>
          <div className="mt-9 flex gap-3">
            <Link
              className="inline-flex h-13 items-center gap-2 rounded-xl bg-[#0A2463] px-6 font-bold text-white"
              to="/login"
            >
              Ingresar a ViviGest <Icon name="arrow" />
            </Link>
            <a
              className="inline-flex h-13 items-center rounded-xl border border-[#cdd5e5] bg-white px-6 font-bold"
              href="#beneficios"
            >
              Conocer más
            </a>
          </div>
        </div>
        <div className="relative min-h-[470px]">
          <div className="absolute inset-10 rounded-full bg-[#C8D3ED]" />
          <div className="absolute inset-x-3 top-16 rounded-[2rem] border border-white bg-white/95 p-7 shadow-[0_30px_80px_rgba(10,36,99,.16)]">
            <p className="text-xs font-bold uppercase tracking-[.12em] text-[#8a96ad]">
              Vista general
            </p>
            <h2 className="mt-1 text-xl font-extrabold">Buen día, comunidad</h2>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                ['Unidades', '128', 'building'],
                ['Residentes', '304', 'people'],
                ['Reservas', '08', 'calendar'],
                ['Tareas', '12', 'clipboard'],
              ].map(([label, value, icon]) => (
                <div className="rounded-2xl bg-[#f7f8fc] p-4" key={label}>
                  <Icon name={icon} className="mb-4 size-5 text-[#0A2463]" />
                  <p className="text-2xl font-extrabold">{value}</p>
                  <p className="text-xs text-[#738099]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#071A3F] py-20 text-white" id="beneficios">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 className="text-4xl font-extrabold tracking-[-.045em]">
            Menos trámites. Más tranquilidad.
          </h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {benefits.map(([icon, title, text]) => (
              <article
                className="rounded-2xl border border-white/10 bg-white/[.06] p-6"
                key={title}
              >
                <Icon name={icon} className="mb-7 size-7 text-[#AFC5F5]" />
                <h3 className="font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/60">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
export default Home;
