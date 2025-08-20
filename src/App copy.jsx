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
import TransmissionCourrierPage from './v1/pages/assurés/sinistres/TransmissionCourrierPage.jsx'

const App = () => {

  const WalletAnalyseSubRoutes = () => (
    <Routes>
    <Route path='wallet-analyse'>
      <Route path="vehicules-assures" element={<VehiculeAssurePage />} />
      <Route path="vehicules-non-assures" element={<VehiculeNonAssurePage />} />
      <Route path="vehicules-non-renouveles" element={<VehiculeNonRenouvelePage />} />
      <Route path="sinistres-par-vehicule" element={<SinistreParVehiculePage />} />
      <Route path="sinistres-par-conducteur" element={<SinistreParConducteurPage />} />
      <Route path="sinistres-en-cours" element={<SinistreEnCoursPage />} />
    </Route>
    </Routes>
  )

  const CorrespondanceSubRoutes = () => (
    <Routes>
    <Route path='correspondance'>
      {/* <Route path='declaration-sinistre' element={<div>Ok declaration</div>} />
      <Route path='transmission-de-courriers' element={<div>Test transmission</div>} /> */}
      <Route path='declaration-sinistre' element={<DeclarationPage />} />
              <Route path='transmission-de-courriers' element={<TransmissionCourrierPage />} />
      <Route path='incorporation' element={<DemandeEnCours />} />
      <Route path='retrait' element={<DemandeEnCours />} />
      <Route path='renouvellement' element={<DemandeEnCours />} />
    </Route>
    </Routes>
  )

  const SituationFinanciereSubRoutes = () => (
    <Routes>
    <Route path='situation-financiere'>
      <Route path='solde-par-avenant' element={<AvenantImpayePage />} />
      <Route path='solde-compte-primes' element={<AvenantImpayePage />} />
    </Route>
    </Routes>
  )

  const StatisticSubRoutes = () => (
    <Route path='statistics'>
      <Route path='dash' element={<Statistics />} />
    </Route>
  )


  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route element={<PrivateLogin />} >
            <Route path="/" element={<Login />} />
          </Route>
          <Route path='/demo' element={<Demo />} />
          <Route path='/forgot' element={<Forgot />} />
          <Route path='/register' element={<Register />} />
          <Route path='/forbidden' element={<Forbidden />} />
          <Route path='*' element={<NotFound />} />
          <Route path='/about' element={<AboutPage />} />

          {/* Protected Routes */}
          {/* <Route element={<PrivateRoute allowedRoles={["assure"]} />}> */}
            <Route path='/gesflo' element={<LayoutPage />}>
              <Route path='home' element={<Home />} />
              
              <Route path='wallet-analyse' element={<WalletAnalyse />} >
                <Route path='vehicules-assures' element={<VehiculeAssurePage />} />
                <Route path='vehicules-non-assures' element={<VehiculeNonAssurePage />} />
                <Route path='vehicules-non-renouveles' element={<VehiculeNonRenouvelePage />} />
                <Route path='sinistres-par-vehicule' element={<SinistreParVehiculePage />} />
                <Route path='sinistres-par-conducteur' element={<SinistreParConducteurPage />} />
                <Route path='sinistres-en-cours' element={<SinistreEnCoursPage />} />
              </Route>
              <Route path='statistics' element={<Statistics />} >
                <Route path='dash' element={<Statistics />} />
              </Route>
              <Route path='situation-financiere' element={<SituationFinanciere />} >
                <Route path='solde-par-avenant' element={<AvenantImpayePage />} />
                <Route path='solde-compte-primes' element={<AvenantImpayePage />} />
              </Route>
              <Route path='correspondance' element={<Correspondance />} >
                <Route path='incorporation' element={<DemandeEnCours />} />
                <Route path='retrait' element={<DemandeEnCours />} />
                <Route path='renouvellement' element={<DemandeEnCours />} />
                <Route path='declaration-sinistre' element={<DeclarationPage />} />
                <Route path='transmission-de-courriers' element={<TransmissionCourrierPage />} />
              </Route>
              {/* <Route path='correspondance/declaration-sinistre' element={<DeclarationPage />} />
              <Route path='correspondance/transmission-de-courriers' element={<TransmissionCourrierPage />} />
              */}
              {/* <Route path="*" element={<WalletAnalyseSubRoutes />} />
              <Route path="*" element={<CorrespondanceSubRoutes />} />
              <Route path="*" element={<SituationFinanciereSubRoutes />} />
              <Route path="*" element={<StatisticSubRoutes />} /> */}

              <Route path="dashboard" element={<Dashboard />} />
            </Route>
          {/* </Route> */}
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App