import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'


const GrantManagerDashBoard = () => {
  const [materialTotal,setMaterialTotal] = useState(0)
  const [error,setError] = useState('')
  const [grantingTotal,setGrantingTotal] = useState(0)
  const [expiredGrantingTotal,setExpiredGrantingTotal] = useState(0)
  const [downGrandeTotal,setDownGradeTotal] = useState(0)
  const [new_grantings,setNewGrantings] = useState([]);
  const [new_materials,setNewMaterials] = useState([]);
  
  useEffect(()=>{
    const fetchMaterialInfo = async () => {
      try {
        const response = await api.get("/commons/getGrantInfo");
        if(response.data.status){
          const total = response.data.total
          setMaterialTotal(total.material);
          setGrantingTotal(total.granting);
          setExpiredGrantingTotal(total.expired_granting);
          console.log(expiredGrantingTotal)
          setDownGradeTotal(total.downgrade);
          setNewMaterials(total.new_materials);
          setNewGrantings(total.new_grantings);
        }
      } catch (error) {
        setError("Erreur lors de la récupération ",error)
      }
    }
    fetchMaterialInfo()
  },[])

  return (
<>
    <div className="content-header">
      <div className="container-fluid">
        {/* <div className="row mb-2">
          <div className="col-sm-6">
            <h1 className="m-0">Dashboard</h1>
          </div>
        </div> */}
      </div>
    </div>
    <section className="content">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-3 col-6">
            <div className="small-box bg-info">
              <div className="inner">
                <h3>{materialTotal}</h3>
                <p>Tous les materiels</p>
              </div>
              <div className="icon">
                <i className="far fa-folder-open" />
              </div>
                <Link to="/grant/all_materials" 
                  className="small-box-footer"
                >
                    Voir plus <i className="fas fa-arrow-circle-right" />
                </Link>
              </div>
          </div>
          <div className="col-lg-3 col-6">
            <div className="small-box bg-success">
              <div className="inner">
                <h3>
                  {grantingTotal}
                </h3>
                <p>Tous les octrois</p>
              </div>
              <div className="icon">
                <i className="fas fa-boxes" />
              </div>
              <Link to="/grant/all_grantings" 
                  className="small-box-footer"
                >
                    Voir plus <i className="fas fa-arrow-circle-right" />
                </Link>
            </div>
          </div>
          <div className="col-lg-3 col-6">
            <div className="small-box bg-warning">
              <div className="inner">
                <h3>{expiredGrantingTotal}</h3>
                <p>Toutes les octrois expirés</p>
              </div>
              <div className="icon">
                <i className="fas fa-archive" />
              </div>
              <Link to="/grant/all_materials" 
                  className="small-box-footer"
                >
                    Voir plus <i className="fas fa-arrow-circle-right" />
                </Link>
            </div>
          </div>
          <div className="col-lg-3 col-6">
            <div className="small-box bg-danger">
              <div className="inner">
                <h3>{downGrandeTotal}</h3>
                <p>Tous les déclassements</p>
              </div>
              <div className="icon">
                <i className="fa fa-spinner" />
              </div>
              <Link to="/grant/all_materials" 
                  className="small-box-footer"
                >
                    Voir plus <i className="fas fa-arrow-circle-right" />
                </Link>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6 col-12">
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Nouveaux enregistrments </h3>
              </div>
              <div className="card-body">
                <table
                  id="example1"
                  className="table table-bordered table-striped table-responsive text-nowrap"
                >
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Designation</th>
                      <th>Modèle</th>
                      <th>statut</th>
                      <th>état</th>
                    </tr>
                  </thead>
                  <tbody>
                  {new_materials.length > 0 ? (
                      new_materials.map(material => (
                        <tr key={material.id}>
                          <td>{(material?.id)}</td>
                          <td>{material?.designation_name}</td>
                          <td>{material?.materialModel}</td>
                          <td>{material?.status}</td>
                          <td>{material?.state}</td>
                        </tr>
                      ))
                    ):(<tr>
                      <td colSpan="6" className="text-center">Aucun nouvel inventaire</td>
                    </tr>)
                    }

                  </tbody>
                  <tfoot>
                  {/* <tr>
                      <th>#</th>
                      <th>Designation</th>
                      <th>Modèle</th>
                      <th>statut</th>
                      <th>état</th>
                    </tr> */}
                  </tfoot>
                </table>
              </div>
            </div>
          </div>

          <div className="col-lg-6 col-12">
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Nouveaux octrois </h3>
              </div>
              <div className="card-body">
                <table
                  id="example1"
                  className="table table-bordered table-striped table-responsive text-nowrap"
                >
                  <thead>
                    <tr>
                      <th>motif</th>
                      <th>date attribution</th>
                      <th>beneficiaire</th>
                      <th>matériel</th>                      
                    </tr>
                  </thead>
                  <tbody>
                  {new_grantings.length > 0 ? (
                      new_grantings.map(granting => (
                        
                        <tr key={granting.id}>
                          <td>{granting?.granting_motive}</td>
                          <td>{granting?.granting_date}</td>
                          <td>{granting?.beneficiary}</td>
                          <td>{granting?.material}</td>
                        </tr>
                      ))
                    ):(<tr>
                      <td colSpan="6" className="text-center">Aucun nouvel octroi</td>
                    </tr>)
                    }
                  </tbody>
                  <tfoot>
                  {/* <tr>
                      <th>motif</th>
                      <th>date attribution</th>
                      <th>beneficiaire</th>
                      <th>matériel</th> 
                    </tr> */}
                  </tfoot>
                </table>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  </>
  )
}

export default GrantManagerDashBoard
