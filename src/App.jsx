import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import LayoutPage from './v1/pages/commons/LayoutPage'
import Login from './v1/pages/commons/Login'
import Forgot from './v1/pages/commons/Forgot'
import Register from './v1/pages/commons/Register'
import SituationFinanciere from './v1/pages/commons/SituationFinanciere'
import Correspondance from './v1/pages/commons/Correspondance'
import NotFound from './v1/pages/commons/NotFound'
import Forbidden from './v1/pages/commons/Forbidden'
import Home from './v1/pages/commons/Home'
import WalletAnalyse from './v1/pages/commons/WalletAnalyse'
import Statistics from './v1/pages/commons/Statistics'
import AboutPage from './v1/pages/commons/AboutPage'
import VehiculeAssurePage from './v1/pages/assurés/vehicules/VehiculeAssurePage'
import VehiculeNonAssurePage from './v1/pages/assurés/vehicules/VehiculeNonAssurePage'
import VehiculeNonRenouvelePage from './v1/pages/assurés/vehicules/VehiculeNonRenouvelePage'
import Dashboard from './v1/pages/assurés/DashBoard'
import SinistreParVehiculePage from './v1/pages/assurés/sinistres/SinistreParVehiculePage'
import SinistreParConducteurPage from './v1/pages/assurés/sinistres/SinistreParConducteurPage'
import DeclarationPage from './v1/pages/assurés/sinistres/DeclarationPage'
import DemandeEnCours from './v1/pages/assurés/avenants/DemandeEnCours'
import SinistreEnCoursPage from './v1/pages/assurés/sinistres/SinistreEnCourPage'
import AvenantImpayePage from './v1/pages/assurés/avenants/AvenantImpayePage'
import { AuthProvider } from './v1/components/contexts/AuthContext'
import PrivateLogin from './v1/routes/PrivateLogin'
import PrivateRoute from './v1/routes/PrivateRoute'
import Demo from './v1/components/layout/Demo'
import TransmissionCourrierPage from './v1/pages/assurés/sinistres/TransmissionCourrierPage..jsx'
import FinanceDash from './v1/pages/assurés/finances/FinanceDash.jsx'
import SupportPage from './v1/pages/commons/SupportPage.jsx'
import { adminRoutes, assuresRoutes } from './v1/utils/routes.js'
import AdminHome from './v1/pages/admin/AdminHome.jsx'
import UserPage from './v1/pages/admin/users/UserPage.jsx'
import ResourcePage from './v1/pages/admin/ressources/ResourcePage.jsx'
import LogPage from './v1/pages/admin/logs/LogPage.jsx'

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route element={<PrivateLogin />} >
            <Route path="/" element={<Login />} />
          </Route>
          <Route path='/demo' element={<Demo />} />
          <Route path='/forgot-password' element={<Forgot />} />
          <Route path='/register' element={<Register />} />
          <Route path='/forbidden' element={<Forbidden />} />
          <Route path='*' element={<NotFound />} />
          <Route path='/about' element={<AboutPage />} />
          <Route path='/support' element={<SupportPage />} />

          {/* Routes pour admin */}
          <Route path='/admins' element={<LayoutPage routes={adminRoutes}/>}>
            <Route path='home' element={<AdminHome />} />
            <Route path='home'>
              <Route path="dashboard" element={<Dashboard />} />  
            </Route>
            <Route path='users' element={<UserPage />} />
            <Route path='ressources' element={<ResourcePage />} />
            <Route path='logs' element={<LogPage />} />
            
          </Route>

          {/* Protected Routes */}
          <Route element={<PrivateRoute allowedRoles={["assure"]} />}>
            <Route path='/gesflo' element={<LayoutPage routes={assuresRoutes}/>}>
              <Route path='home' element={<Home />} />
              <Route path='home'>
                <Route path="dashboard" element={<Dashboard />} />
              </Route>
              
              <Route path='wallet-analyse' element={<WalletAnalyse />} />
              {/* Sous routes de wallet-analyse */}
              <Route path='wallet-analyse' >
                <Route path='vehicules-assures' element={<VehiculeAssurePage />} />
                <Route path='vehicules-non-assures' element={<VehiculeNonAssurePage />} />
                <Route path='vehicules-non-renouveles' element={<VehiculeNonRenouvelePage />} />
                <Route path='sinistres-par-vehicule' element={<SinistreParVehiculePage />} />
                <Route path='sinistres-par-conducteur' element={<SinistreParConducteurPage />} />
                <Route path='sinistres-en-cours' element={<SinistreEnCoursPage />} />
              </Route>

              <Route path='statistics' element={<Statistics />} />
              {/* Sous routes de statistics */}
                <Route path='statistics'>
                  <Route path='dash' element={<Statistics />} />
                </Route>
              <Route path='situation-financiere' element={<SituationFinanciere />} />
              {/* Sous routes de situation-financiere */}
                <Route path='situation-financiere'>
                  <Route path='solde-compte-primes' element={<FinanceDash />} />
                  <Route path='solde-par-avenant' element={<AvenantImpayePage />} />
                </Route>
              
              <Route path='correspondance' element={<Correspondance />} />
              {/* Sous routes de correspondance */}
                <Route path='correspondance'>
                  <Route path='declaration-sinistre' element={<DeclarationPage />} />
                  <Route path='transmission-de-courriers' element={<TransmissionCourrierPage />} />
                  <Route path='incorporation' element={<DemandeEnCours selectedNature='incorporation'/>} />
                  <Route path='retrait' element={<DemandeEnCours selectedNature='retrait'/>} />
                  <Route path='renouvellement' element={<DemandeEnCours selectedNature='renouvellement'/>} />
                </Route>

            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App