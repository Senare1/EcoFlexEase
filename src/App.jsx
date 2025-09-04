import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/Login';
import GrantManagerDashBoard from './pages/grant/GrantManagerDashBoard';
import NotFound from './pages/NotFound';
import Forgot from './pages/Forgot';
import ChiefLayout from './components/layouts/ChiefLayout';
import GrantManagerLayout from './components/layouts/GrantManagerLayout';
import Logout from './pages/Logout';
import Forbidden from './pages/Forbidden';
import PrivateRoute from './routes/PrivateRoute';
import { AuthProvider } from './contexts/AuthContext';
import InventorLayout from './components/layouts/InventoristeLayout';
import PrivateLogin from './routes/PrivateLogin';
import AllInventorSession from './pages/inventoriste/sessions/AllInventorSession';
import TownResource from './pages/grant/structure/towns/TownResource';
import OfficeResource from './pages/grant/structure/offices/OfficeResource';
import AffiliateResource from './pages/grant/structure/affiliate/AffiliateResource';
import AgencyResource from './pages/grant/structure/agencies/AgencyResource';
import DepartmentResource from './pages/grant/structure/departments/DepartmentResource';
import PartitionResource from './pages/grant/structure/partitions/PartitionResource';
import OccupationResource from './pages/grant/structure/occupations/OccupationResource';
import CategoryResource from './pages/grant/categories/CategoryResource';
import GrantingMotiveResource from './pages/grant/granting_motives/GrantingMotiveResource';
import MaterialModelResource from './pages/grant/models/MaterialModelResource';
import SubCategoryResource from './pages/grant/sub_categories/SubCategoryResource';
import TestModal from './components/modals/TestModal';
import UserResource from './pages/admin/users/UserResource';
import AdminDashBoard from './pages/admin/AdminDashBoard';
import AdminLayout from './components/layouts/AdminLayout';
import ProfilResource from './pages/admin/profils/ProfilResource';
import InventorInventoryResource from './pages/inventoriste/inventories/InventorInventoryResource';
import InventoristeDashBoard from './pages/inventoriste/InventoristeDashBoard';
import TestCharts from './components/charts/TestCharts';
import ShowMaterialWithTabs from './pages/grant/materials/ShowMaterialWithTabs';
import TestOfModal from './pages/grant/materials/test/TestModal';
import MaterialPage from './pages/grant/materials/MaterialPage';
import GrantingPage from './pages/grant/grantings/GrantingPage';
import SessionPage from './pages/chief/sessions/SessionPage';
import ChiefInventoristeDashBoard from './pages/chief/ChiefInventoristeDashBoard';
import InventoryPage from './pages/chief/inventories/InventoryPage';
import ReportResource from './pages/chief/reports/ReportResource';
import GenerateReport from './pages/chief/sessions/GenerateReport';
import SessionChart from './pages/chief/analytics/SessionChart';

const GrantRoutes = () => (
  <Routes>
    <Route path="dash" element={<GrantManagerDashBoard />}/>
    <Route path='affiliates'>
      <Route path='all' element={<AffiliateResource />}/>
    </Route>
    <Route path='agencies'>
      <Route path='all' element={<AgencyResource />}/>
    </Route>
    <Route path='departments'>
      <Route path='all' element={<DepartmentResource />}/>
    </Route>
    <Route path='partitions'>
      <Route path='all' element={<PartitionResource />}/>
    </Route>
    <Route path='offices'>
      <Route path='all' element={<OfficeResource />}/>
    </Route>
    <Route path='occupations'>
      <Route path='all' element={<OccupationResource />}/>
    </Route>
    <Route path='towns'>
      <Route path='all' element={<TownResource />}/>
    </Route>
    <Route path='materials'>
      <Route path='all' element={<MaterialPage />}/>
      <Route path='show' element={<ShowMaterialWithTabs />}/>
    </Route>
    <Route path='sub_categories'>
      <Route path='all' element={<SubCategoryResource />}/>
    </Route>
    <Route path='categories'>
      <Route path='all' element={<CategoryResource />}/>
    </Route>
    <Route path='granting_motives'>
      <Route path='all' element={<GrantingMotiveResource />}/>
    </Route>
    <Route path='grantings'>
      <Route path="test_modal" element={<TestModal/> }/> 
      <Route path='all' element={<GrantingPage />}/>
    </Route>
    <Route path='material_models'>
      <Route path='all' element={<MaterialModelResource />}/>
    </Route>
    <Route path='test_modal' element={<TestOfModal/> }/>
  </Routes>
)

const ChiefRoutes = () => (
  <Routes>
    <Route path="dash" element={<ChiefInventoristeDashBoard />} />
    <Route path='inventories' >
      <Route path='all' element={<InventoryPage />}/>
    </Route>
    <Route path='sessions' >
      <Route path='all' element={<SessionPage />}/>
      <Route path='show' element={<SessionPage />}/>
    </Route>
    <Route path='reports' >
      <Route path='all' element={<ReportResource />}/>
      <Route path='report' element={<GenerateReport />}/>
    </Route>
    <Route path='analytics'>
      <Route path='all' element={<SessionChart />} />
    </Route>
  </Routes>
)
const InventorRoutes = () => (
  <Routes>
    <Route path="dash" element={<InventoristeDashBoard />} />
    <Route path='inventories' >
      <Route path='all' element={<InventorInventoryResource />}/>
    </Route>
    <Route path='sessions' >
      <Route path='all' element={<AllInventorSession />}/>
    </Route>
    <Route path='reports' >
      <Route path='all' element={<ReportResource />}/>
    </Route>
    <Route path='analytics'>
      <Route path='all' element={<TestCharts />} />
    </Route>
  </Routes>
)
const AdminRoutes = () => (
  <Routes>
    <Route path="dash" element={<AdminDashBoard />} />
    <Route path='profils' >
      <Route path='all' element={<ProfilResource />}/>
    </Route>
    <Route path='users' >
      <Route path='all' element={<UserResource />}/>
    </Route>
  </Routes>
)

const App = () => {

  return <AuthProvider>
  <Router>
    <Routes>
      {/* <Route element={<PrivateLogin />} > */}
        <Route path="/" element={<Login />} />
      {/* </Route> */}
      <Route path="/logout" element={<Logout />} />
      
      <Route path="*" element={<NotFound />} />
      <Route path='/forbidden' element={<Forbidden />}/>
      <Route path="/forgot" element={<Forgot />} />


      {/* <Route  element={<PrivateRoute allowedRoles={["responsable octroi"]}/>}> */}
        <Route path='/grant' element={<GrantManagerLayout/> }>
            <Route path='*' element={<GrantRoutes />}/>
        </Route>
      {/* </Route> */}
      {/* <Route  element={<PrivateRoute allowedRoles={["inventoriste"]}/>}> */}
        <Route path='/inventor' element={<InventorLayout /> }>
            <Route path='*' element={<InventorRoutes />}/>
        </Route>
      {/* </Route> */}
      {/* <Route  element={<PrivateRoute allowedRoles={["chef inventoriste","chef d'inventaire"]}/>}> */}
        <Route path='/chief' element={<ChiefLayout /> }>
            <Route path='*' element={<ChiefRoutes />}/>
        </Route>
      {/* </Route> */}
      {/* <Route  element={<PrivateRoute allowedRoles={["administrateur"]}/>}> */}
        <Route path='/admins' element={<AdminLayout /> }>
            <Route path='*' element={<AdminRoutes />}/>
        </Route>
      {/* </Route> */}

    </Routes>
  </Router>
  </AuthProvider>
}

export default App;
