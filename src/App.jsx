import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Home.jsx'
import Login from './pages/Login.jsx'
import AdminInicio from './pages/AdminInicio.jsx'
import AdminApartamentos from './pages/AdminApartamentos.jsx'
import AdminUsuarios from './pages/AdminUsuarios.jsx'
import AdminEmpleados from './pages/AdminEmpleados.jsx'
import AdminReservas from './pages/AdminReservas.jsx'
import AdminCobros from './pages/AdminCobros.jsx'
import AdminComunicados from './pages/AdminComunicados.jsx'
import AdminCenso from './pages/AdminCenso.jsx'
import AdminMudanzas from './pages/AdminMudanzas.jsx'
import AdminBloqueados from './pages/AdminBloqueados.jsx'
import PorteriaInicio from './pages/PorteriaInicio.jsx'
import PorteriaCorrespondencia from './pages/PorteriaCorrespondencia.jsx'
import PorteriaAcceso from './pages/PorteriaAcceso.jsx'
import PorteriaParqueadero from './pages/PorteriaParqueadero.jsx'
import PorteriaAlertas from './pages/PorteriaAlertas.jsx'
import ResidenteInicio from './pages/ResidenteInicio.jsx'
import ResidentePaquetes from './pages/ResidentePaquetes.jsx'
import ResidenteInvitaciones from './pages/ResidenteInvitaciones.jsx'
import ResidenteVisitas from './pages/ResidenteVisitas.jsx'
import ResidenteZonas from './pages/ResidenteZonas.jsx'
import ResidenteFinanzas from './pages/ResidenteFinanzas.jsx'
import ResidenteComunicados from './pages/ResidenteComunicados.jsx'
import ResidentePanico from './pages/ResidentePanico.jsx'
import ResidentePerfil from './pages/ResidentePerfil.jsx'
import ResidenteMudanzas from './pages/ResidenteMudanzas.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      {/* Perfil administrador (SIGER) */}
      <Route path="/admin" element={<AdminInicio />} />
      <Route path="/admin/apartamentos" element={<AdminApartamentos />} />
      <Route path="/admin/usuarios" element={<AdminUsuarios />} />
      <Route path="/admin/empleados" element={<AdminEmpleados />} />
      <Route path="/admin/reservas" element={<AdminReservas />} />
      <Route path="/admin/cobros" element={<AdminCobros />} />
      <Route path="/admin/comunicados" element={<AdminComunicados />} />
      <Route path="/admin/censo" element={<AdminCenso />} />
      <Route path="/admin/mudanzas" element={<AdminMudanzas />} />
      <Route path="/admin/bloqueados" element={<AdminBloqueados />} />

      {/* Perfil portería (SIGER) */}
      <Route path="/porteria" element={<PorteriaInicio />} />
      <Route path="/porteria/correspondencia" element={<PorteriaCorrespondencia />} />
      <Route path="/porteria/acceso" element={<PorteriaAcceso />} />
      <Route path="/porteria/parqueadero" element={<PorteriaParqueadero />} />
      <Route path="/porteria/alertas" element={<PorteriaAlertas />} />

      {/* Perfil residente (ViviGest) */}
      <Route path="/residente" element={<ResidenteInicio />} />
      <Route path="/residente/paquetes" element={<ResidentePaquetes />} />
      <Route path="/residente/invitaciones" element={<ResidenteInvitaciones />} />
      <Route path="/residente/visitas" element={<ResidenteVisitas />} />
      <Route path="/residente/zonas" element={<ResidenteZonas />} />
      <Route path="/residente/finanzas" element={<ResidenteFinanzas />} />
      <Route path="/residente/comunicados" element={<ResidenteComunicados />} />
      <Route path="/residente/panico" element={<ResidentePanico />} />
      <Route path="/residente/perfil" element={<ResidentePerfil />} />
      <Route path="/residente/mudanzas" element={<ResidenteMudanzas />} />
    </Routes>
  )
}

export default App
