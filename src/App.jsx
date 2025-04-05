import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/Login';
import AdminDashBoard from './pages/admin/AdminDashBoard';
import GrantManagerDashBoard from './pages/grant/GrantManagerDashBoard';
import ChiefInventoristeDashBoard from './pages/chief/ChiefInventoristeDashBoard';
import NotFound from './pages/NotFound';
import Forgot from './pages/Forgot';
import AdminLayout from './components/layouts/AdminLayout';
import ChiefLayout from './components/layouts/ChiefLayout';
import EmployeeLayout from './components/layouts/EmployeeLayout';
import GrantManagerLayout from './components/layouts/GrantManagerLayout';
import InventoristeDashBoard from './pages/inventoriste/InventoristeDashBoard';
import Logout from './pages/Logout';
import AllMaterial from './pages/grant/materials/AllMaterial';
import AllCategory from './pages/grant/categories/AllCategory';
import EmployeeDashBoard from './pages/employee/EmployeeDashBoard';
import AddMaterial from './pages/grant/materials/AddMaterial';
import AddCategory from './pages/grant/categories/AddCategory';
import AddDepartment from './pages/grant/structure/AddDepartment';
import AddAffiliate from './pages/grant/structure/AddAffiliate';
import AddOffice from './pages/grant/structure/AddOffice';
import AddPartition from './pages/grant/structure/AddPartition';
import AddAgency from './pages/grant/structure/AddAgency';
import AllSubCategory from './pages/grant/sub_categories/AllSubCategory';
import AddSubCategory from './pages/grant/sub_categories/AddSubCategory';
import AllAffiliate from './pages/grant/structure/AllAffiliate';
import AllAgency from './pages/grant/structure/AllAgency';
import AllDepartment from './pages/grant/structure/AllDepartment';
import AllPartition from './pages/grant/structure/AllPartition';
import AllOffice from './pages/grant/structure/AllOffice';
import AllMaterialModel from './pages/grant/models/AllMaterialModel';
import AllSession from './pages/chief/sessions/AllSession';
import AddSession from './pages/chief/sessions/AddSession';
import AllInventory from './pages/chief/inventories/AllInventory';
import AddInventory from './pages/chief/inventories/AddInventory';
import UpdateInventory from './pages/chief/inventories/UpdateInventory';
import UpdateSession from './pages/chief/sessions/UpdateSession';
import AddGranting from './pages/grant/grantings/AddGranting';
import ShowGranting from './pages/grant/grantings/ShowGranting';
import AddDocument from './pages/grant/grantings/AddDocument';
import AddMotive from './pages/grant/grantings/AddMotive';
import AllMotive from './pages/grant/grantings/AllMotive';
import AllDocuments from './pages/grant/grantings/AllDocument';
import AllGrantings from './pages/grant/grantings/AllGrantings';
import AddRole from './pages/admin/profils/AddRole';
import AllRole from './pages/admin/profils/AllRole';
import AddUser from './pages/admin/users/AddUser';
import AllAgent from './pages/admin/users/AllAgent';
import ShowUser from './pages/admin/users/ShowUser';
import UpdateUser from './pages/admin/users/UpdateUser';
import ShowRole from './pages/admin/profils/ShowRole';
import UpdateRole from './pages/admin/profils/UpdateRole';
import UpdateCategory from './pages/grant/categories/UpdateCategory';
import ShowCategory from './pages/grant/categories/ShowCategory';
import UpdateSubCategory from './pages/grant/sub_categories/UpdateSubCategory';
import ShowSubCategory from './pages/grant/sub_categories/ShowSubCategory';
import ShowMaterialModel from './pages/grant/models/ShowMaterialModel';
import UpdateMaterialModel from './pages/grant/models/UpdateMaterialModel';
import AddMaterialModel from './pages/grant/models/AddMaterialModel';
import UpdateMaterial from './pages/grant/materials/UpdateMaterial';
import AddOccupation from './pages/grant/structure/AddOccupation';
import AllOccupation from './pages/grant/structure/AllOccupation';
import UpdateOccupation from './pages/grant/structure/UpdateOccupation';
import UpdateOffice from './pages/grant/structure/UpdateOffice';
import ShowOffice from './pages/grant/structure/ShowOffice';
import ShowOccupation from './pages/grant/structure/ShowOccupation';
import UpdatePartition from './pages/grant/structure/UpdatePartition';
import ShowPartition from './pages/grant/structure/ShowPartition';
import UpdateDepartment from './pages/grant/structure/UpdateDepartment';
import UpdateAgency from './pages/grant/structure/UpdateAgency';
import ShowAgency from './pages/grant/structure/ShowAgency';
import ShowAffiliate from './pages/grant/structure/ShowAffiliate';
import UpdateAffiliate from './pages/grant/structure/UpdateAffiliate';
import ShowDepartment from './pages/grant/structure/ShowDepartment';
import UpdateGranting from './pages/grant/grantings/UpdateGranting';
import ReGranting from './pages/grant/grantings/ReGranting';
import ShowMotive from './pages/grant/grantings/ShowMotive';
import UpdateMotive from './pages/grant/grantings/UpdateMotive';
import ShowInventory from './pages/chief/inventories/ShowInventory';
import ShowSession from './pages/chief/sessions/ShowSession';
import TestPrint from './pages/grant/materials/TestPrint';
import AllCountry from './pages/grant/structure/AllCountry';
import AddCountry from './pages/grant/structure/AddCountry';
import AllTown from './pages/grant/structure/AllTown';
import Addtown from './pages/grant/structure/AddTown';
import AddInven from './pages/chief/inventories/AddInven Search';
import ShowTown from './pages/grant/structure/ShowTown';
import UpdateTown from './pages/grant/structure/UpdateTown';
import Forbidden from './pages/Forbidden';
import ShowMaterialWithTabs from './pages/grant/materials/ShowMaterialWithTabs';
import PrivateRoute from './routes/PrivateRoute';
import { AuthProvider } from './contexts/AuthContext';
import InventorLayout from './components/layouts/InventoristeLayout';
import PrivateLogin from './routes/PrivateLogin';
import AllInventorSession from './pages/inventoriste/sessions/AllInventorSession';
import ShowInventorSession from './pages/inventoriste/sessions/ShowInventorSession';
import AllInventorInventory from './pages/inventoriste/inventories/AllInventorInventory';
import ShowInventorInventory from './pages/inventoriste/inventories/ShowInventorInventory';
import AddInventorInventory from './pages/inventoriste/inventories/AddInventorInventory';
import TestCharts from './components/charts/TestCharts';
import ShowCountry from './pages/admin/countries/ShowCountry';
import UpdateCountry from './pages/admin/countries/UpdateCountry';
import Material from './pages/grant/materials/Material';
import AddTown from './pages/grant/structure/AddTown';
import ResourcePage from './components/resource/ResourcePage';
import TownResource from './pages/grant/structure/towns/TownResource';
import OfficeResource from './pages/grant/structure/offices/OfficeResource';
import AffiliateResource from './pages/grant/structure/affiliate/AffiliateResource';
import AgencyResource from './pages/grant/structure/agencies/AgencyResource';
import DepartmentResource from './pages/grant/structure/departments/DepartmentResource';
import PartitionResource from './pages/grant/structure/partitions/PartitionResource';
import OccupationResource from './pages/grant/structure/occupations/OccupationResource';
import CategoryResource from './pages/grant/categories/CategoryResource';
import GrantingMotiveResource from './pages/grant/granting_motives/GrantingMotiveResource';
import GrantingResource from './pages/grant/grantings/GrantingResource';
import MaterialModelResource from './pages/grant/models/MaterialModelResource';
import SubCategoryResource from './pages/grant/sub_categories/SubCategoryResource';
import MaterialResource from './pages/grant/materials/MaterialResource';
import InventoryResource from './pages/chief/inventories/InventoryResource';
import TestModal from './components/modals/TestModal';

const GrantRoutes = () => (
  <Routes>
    <Route path="dash" element={<GrantManagerDashBoard />} />
    <Route path='affiliates'>
      <Route path='all' element={<AffiliateResource />}/>
      <Route path='add' element={<AddAffiliate />}/>
      <Route path='show' element={<ShowAffiliate />}/>
      <Route path='edit' element={<UpdateAffiliate />}/>
    </Route>
    <Route path='agencies'>
      <Route path='all' element={<AgencyResource />}/>
      <Route path='add' element={<AddAgency />}/>
      <Route path='show' element={<ShowAgency />}/>
      <Route path='edit' element={<UpdateAgency />}/>
    </Route>
    <Route path='departments'>
      <Route path='all' element={<DepartmentResource />}/>
      <Route path='add' element={<AddDepartment />}/>
      <Route path='show' element={<ShowDepartment />}/>
      <Route path='edit' element={<UpdateDepartment />}/>
    </Route>
    <Route path='partitions'>
      <Route path='all' element={<PartitionResource />}/>
      <Route path='add' element={<AddPartition />}/>
      <Route path='show' element={<ShowPartition />}/>
      <Route path='edit' element={<UpdatePartition />}/>
    </Route>
    <Route path='offices'>
      <Route path='all' element={<OfficeResource />}/>
      <Route path='add' element={<AddOffice />}/>
      <Route path='show' element={<ShowOffice />}/>
      <Route path='edit' element={<UpdateOffice />}/>
    </Route>
    <Route path='occupations'>
      <Route path='all' element={<OccupationResource />}/>
      <Route path='add' element={<AddOccupation />}/>
      <Route path='show' element={<ShowOccupation />}/>
      <Route path='edit' element={<UpdateOccupation />}/>
    </Route>
    <Route path='towns'>
      <Route path='all' element={<TownResource />}/>
      <Route path='add' element={<AddTown />}/>
      <Route path='show' element={<ShowTown />}/>
      <Route path='edit' element={<UpdateTown />}/>
    </Route>
    <Route path='materials'>
      <Route path='all' element={<MaterialResource />}/>
      <Route path='add' element={<AddMaterial />}/>
      <Route path='show' element={<ShowMaterialWithTabs />}/>
      <Route path='edit' element={<UpdateMaterial />}/>
    </Route>
    <Route path='sub_categories'>
      <Route path='all' element={<SubCategoryResource />}/>
      <Route path='add' element={<AddSubCategory />}/>
      <Route path='show' element={<ShowSubCategory />}/>
      <Route path='edit' element={<UpdateSubCategory />}/>
    </Route>
    <Route path='categories'>
      <Route path='all' element={<CategoryResource />}/>
      <Route path='add' element={<AddCategory />}/>
      <Route path='show' element={<ShowCategory />}/>
      <Route path='edit' element={<UpdateCategory />}/>
    </Route>
    <Route path='granting_motives'>
      <Route path='all' element={<GrantingMotiveResource />}/>
      <Route path='add' element={<AddMotive />}/>
      <Route path='show' element={<ShowMotive />}/>
      <Route path='edit' element={<UpdateMotive />}/>
    </Route>
    <Route path='grantings'>
      <Route path="test_modal" element={<TestModal/> }/> 
      <Route path='all' element={<GrantingResource />}/>
      <Route path='add' element={<AddGranting />}/>
      <Route path='show' element={<ShowGranting />}/>
      <Route path='edit' element={<UpdateGranting />}/>
    </Route>
    <Route path='material_models'>
      <Route path='all' element={<MaterialModelResource />}/>
      <Route path='add' element={<AddMaterialModel />}/>
      <Route path='show' element={<ShowMaterialModel />}/>
      <Route path='edit' element={<UpdateMaterialModel />}/>
    </Route>
  </Routes>
)

const ChiefRoutes = () => (
  <Routes>
    <Route path="dash" element={<InventoristeDashBoard />} />
    <Route path='inventories' >
      <Route path='all' element={<InventoryResource />}/>
      <Route path='add' element={<AddInventory />}/>
      <Route path='show' element={<ShowInventory />}/>
    </Route>
    <Route path='sessions' >
      <Route path='add' element={<AddSession />}/>
      <Route path='all' element={<AllInventorSession />}/>
      <Route path='show' element={<ShowInventorInventory />}/>
    </Route>
  </Routes>
)
const InventorRoutes = () => (
  <Routes>
    <Route path="dash" element={<InventoristeDashBoard />} />
    <Route path='inventories' >
      <Route path='all' element={<AllInventorInventory />}/>
      <Route path='add' element={<AddInventorInventory />}/>
      <Route path='show' element={<ShowInventorInventory />}/>
    </Route>
    <Route path='sessions' >
    <Route path='add' element={<AddSession />}/>
    <Route path='edit' element={<UpdateSession />}/>
      <Route path='all' element={<AllInventorSession />}/>
      <Route path='show' element={<ShowInventorInventory />}/>
    </Route>
  </Routes>
)

const App = () => {

  return <AuthProvider>
  <Router>
    <Routes>
      <Route element={<PrivateLogin />} >
        <Route path="/" element={<Login />} />
      </Route>
      <Route path="/logout" element={<Logout />} />
      
      <Route path="*" element={<NotFound />} />
      <Route path='/forbidden' element={<Forbidden />}/>
      <Route path="/forgot" element={<Forgot />} />


      <Route  element={<PrivateRoute allowedRoles={["responsable octroi"]}/>}>
        <Route path='/grant' element={<GrantManagerLayout/> }>
            <Route path='*' element={<GrantRoutes />}/>
        </Route>
      </Route>
      <Route  element={<PrivateRoute allowedRoles={["inventoriste"]}/>}>
        <Route path='/inventor' element={<InventorLayout /> }>
            <Route path='*' element={<InventorRoutes />}/>
        </Route>
      </Route>
      <Route  element={<PrivateRoute allowedRoles={["chef inventoriste","chef d'inventaire"]}/>}>
        <Route path='/chief' element={<ChiefLayout /> }>
            <Route path='*' element={<ChiefRoutes />}/>
        </Route>
      </Route>

    </Routes>
  </Router>
  </AuthProvider>
}

export default App;
