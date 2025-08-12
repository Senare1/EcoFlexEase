import '../../assets/css/home.css'
import 'react-circular-progressbar/dist/styles.css';
import { Link } from 'react-router-dom'

const AdminDashBoard = () => {
    return <>
    <div className="content-header">
      <div className="container-fluid">
        <div className="row mb-2">
          {/* <div className="col-sm-6">
            <h1 className="m-0">Tableau de bord</h1>
          </div> */}
        </div>
      </div>
    </div>
    <section className="content">
      <div className="container-fluid">
        <div className="row">
          <div className="col-lg-3 col-6">
            <div className="small-box bg-info">
              <div className="inner">
                <h3>{5}</h3>
                <p>Administrateurs </p>
              </div>
              <div className="icon">
                <i className="fas fa-user" />
              </div>
                <Link 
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
                  {8}
                </h3>
                <p>Agents internes</p>
              </div>
              <div className="icon">
                <i className="fas fa-users" />
              </div>
              <Link  
                  className="small-box-footer"
                >
                    Voir plus <i className="fas fa-arrow-circle-right" />
                </Link>
            </div>
          </div>
          <div className="col-lg-3 col-6">
            <div className="small-box bg-warning">
              <div className="inner">
                <h3>{9}</h3>
                <p>Assurés</p>
              </div>
              <div className="icon">
                <i className="fas fa-customers" />
              </div>
              <Link 
                  className="small-box-footer"
                >
                    Voir plus <i className="fas fa-arrow-circle-right" />
                </Link>
            </div>
          </div>
          <div className="col-lg-3 col-6">
            <div className="small-box bg-danger">
              <div className="inner">
                <h3>{2}</h3>
                <p>Intermediaires</p>
              </div>
              <div className="icon">
                <i className="fas fa-file-signature" />
              </div>
              <Link 
                  className="small-box-footer"
                >
                    Voir plus <i className="fas fa-arrow-circle-right" />
                </Link>
            </div>
          </div>
        </div>  
      </div>
    </section>
  </>
}

export default AdminDashBoard
