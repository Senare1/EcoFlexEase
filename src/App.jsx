import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import LayoutPage from './v1/common/LayoutPage'
import Login from './v1/common/Login'
import Forgot from './v1/common/Forgot'
import Register from './v1/common/Register'
import SituationFinanciere from './v1/common/SituationFinanciere'
import Correspondance from './v1/common/Correspondance'
import NotFound from './v1/common/NotFound'
import Forbidden from './v1/common/Forbidden'
import Home from './v1/common/Home'
import WalletAnalyse from './v1/common/WalletAnalyse'
import Statistics from './v1/common/Statistics'
import AboutPage from './v1/common/AboutPage'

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
        </Route>
      </Routes>
    </Router>
  )
}

export default App