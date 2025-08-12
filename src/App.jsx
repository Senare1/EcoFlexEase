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
import AssureDashboard from './v1/pages/assurés/DashBoard'
import Dashboard from './v1/pages/assurés/DashBoard'

const App = () => {

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/forgot' element={<Forgot />} />
        <Route path='/register' element={<Register />} />
        <Route path='/forbidden' element={<Forbidden />} />
        <Route path='*' element={<NotFound />} />
        <Route path='/about' element={<AboutPage />} />

        {/* Protected Routes */}
        <Route path='/gesflo' element={<LayoutPage />}>
          <Route path='home' element={<Home />} />
          <Route path='wallet-analyse' element={<WalletAnalyse />} />
          <Route path='statistics' element={<Statistics />} />
          <Route path='situation-financiere' element={<SituationFinanciere />} />
          <Route path='correspondance' element={<Correspondance />} />

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="vehicules-assures" element={<VehiculeAssurePage />} />
          <Route path="vehicules-non-assures" element={<VehiculeNonAssurePage />} />
          <Route path="vehicules-non-renouveles" element={<VehiculeNonRenouvelePage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App