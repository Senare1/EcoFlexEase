import React from 'react'

const EmployeeDashBoard = () => {
    return (
      <>
        <div className="content-header">
          <div className="container-fluid">
            <div className="row mb-2">
              <div className="col-sm-6">
                <h1 className="m-0">Dashboard</h1>
              </div>
              <div className="col-sm-6">
                <ol className="breadcrumb float-sm-right">
                  <li className="breadcrumb-item">
                    <a href="#">Download</a>
                  </li>
                  {/* <li className="breadcrumb-item active">Dashboard</li> */}
                </ol>
              </div>
            </div>
          </div>
        </div>
        <section className="content">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-3 col-6">
                <div className="small-box bg-info">
                  <div className="inner">
                    <h3>150</h3>
                    <p>Total administrators</p>
                  </div>
                  <div className="icon">
                    <i className="ion ion-bag" />
                  </div>
                  <a href="#" className="small-box-footer">
                    More info <i className="fas fa-arrow-circle-right" />
                  </a>
                </div>
              </div>
              {/* ./col */}
              <div className="col-lg-3 col-6">
                {/* small box */}
                <div className="small-box bg-success">
                  <div className="inner">
                    <h3>
                      53<sup style={{ fontSize: 20 }}>%</sup>
                    </h3>
                    <p>Total GrantManagers</p>
                  </div>
                  <div className="icon">
                    <i className="ion ion-stats-bars" />
                  </div>
                  <a href="#" className="small-box-footer">
                    More info <i className="fas fa-arrow-circle-right" />
                  </a>
                </div>
              </div>
              {/* ./col */}
              <div className="col-lg-3 col-6">
                {/* small box */}
                <div className="small-box bg-warning">
                  <div className="inner">
                    <h3>44</h3>
                    <p>Total inventoristes</p>
                  </div>
                  <div className="icon">
                    <i className="ion ion-person-add" />
                  </div>
                  <a href="#" className="small-box-footer">
                    More info <i className="fas fa-arrow-circle-right" />
                  </a>
                </div>
              </div>
              {/* ./col */}
              <div className="col-lg-3 col-6">
                {/* small box */}
                <div className="small-box bg-danger">
                  <div className="inner">
                    <h3>65</h3>
                    <p>Total employees</p>
                  </div>
                  <div className="icon">
                    <i className="ion ion-person-add" />
                  </div>
                  <a href="#" className="small-box-footer">
                    More info <i className="fas fa-arrow-circle-right" />
                  </a>
                </div>
              </div>
            </div>
    
            <div className="row">
              <div className="col-12">
                <div className="card">
                  <div className="card-header">
                    <h3 className="card-title">Recently actions</h3>
                  </div>
                  <div className="card-body">
                    <table
                      id="example1"
                      className="table table-bordered table-striped"
                    >
                      <thead>
                        <tr>
                          <th>Full Name</th>
                          <th>Email </th>
                          <th>Register Number</th>
                          <th>Role</th>
                          <th>Joined</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Nana Mohamadi</td>
                          <td>nana@gmail.com</td>
                          <td>NA2015</td>
                          <td>Employee</td>
                          <td>20-12-2024</td>
                        </tr>
                        <tr>
                          <td>Nana Mohamadi</td>
                          <td>nana@gmail.com</td>
                          <td>NA2015</td>
                          <td>Employee</td>
                          <td>20-12-2024</td>
                        </tr>
    
                        <tr>
                          <td>Nana Mohamadi</td>
                          <td>nana@gmail.com</td>
                          <td>NA2015</td>
                          <td>Employee</td>
                          <td>20-12-2024</td>
                        </tr>
    
                        <tr>
                          <td>Nana Mohamadi</td>
                          <td>nana@gmail.com</td>
                          <td>NA2015</td>
                          <td>Employee</td>
                          <td>20-12-2024</td>
                        </tr>
    
                        <tr>
                          <td>Nana Mohamadi</td>
                          <td>nana@gmail.com</td>
                          <td>NA2015</td>
                          <td>Employee</td>
                          <td>20-12-2024</td>
                        </tr>
    
                        <tr>
                          <td>Nana Mohamadi</td>
                          <td>nana@gmail.com</td>
                          <td>NA2015</td>
                          <td>Employee</td>
                          <td>20-12-2024</td>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr>
                          <th>Full Name</th>
                          <th>Email </th>
                          <th>Register Number</th>
                          <th>Role</th>
                          <th>Joined</th>
                        </tr>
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

export default EmployeeDashBoard
