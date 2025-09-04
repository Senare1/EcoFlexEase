import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import LayoutPage from './v1/pages/commons/LayoutPage'
import Login from './v1/pages/commons/Login'
import Forgot from './v1/pages/commons/Forgot'
import Register from './v1/pages/commons/Register'
import NotFound from './v1/pages/commons/NotFound'
import Forbidden from './v1/pages/commons/Forbidden'
import AboutPage from './v1/pages/commons/AboutPage'
import { AuthProvider } from './v1/components/contexts/AuthContext'
import PrivateLogin from './v1/routes/PrivateLogin'
import PrivateRoute from './v1/routes/PrivateRoute'
import Demo from './v1/components/layout/Demo'

import SupportPage from './v1/pages/commons/SupportPage.jsx'
import {  grantRoutes } from './v1/utils/routes.js'
import GrantHome from './v1/pages/grant/GrantHome.jsx'
import StructureHome from './v1/pages/grant/structure/StructureHome.jsx'
import MaterialHome from './v1/pages/grant/materials/MaterialHome.jsx'
import AffectationHome from './v1/pages/grant/grantings/AffectationHome.jsx'
import ExpiredGrantingHome from './v1/pages/grant/grantings/ExpiredGrantingHome.jsx'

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

          {/* Protected Routes */}
          {/* <Route element={<PrivateRoute allowedRoles={["assure"]} />}> */}
            <Route path='/flexease' element={<LayoutPage routes={grantRoutes}/>}>
              <Route path='grant' element={<GrantHome />} />
              {/* Sous routes de wallet-analyse */}
              <Route path='grant' >
                <Route path='dashboard' element={<GrantHome />} />
                <Route path='structures' element={<StructureHome />} />
                <Route path='materials' element={<MaterialHome />} />
                <Route path='affectations' element={<AffectationHome />} />
                <Route path='expired-grants' element={<ExpiredGrantingHome />} />
              </Route>

            </Route>
          {/* </Route> */}
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App