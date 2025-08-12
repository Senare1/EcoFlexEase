import React from 'react'

const ShowUserModal = ({user}) => {
  return (
    <div className="modal fade" id="showUserModal" tabIndex="-1" role="dialog" aria-labelledby="updateUserModalLabel" aria-hidden="true">
      <div className="modal-dialog modal-lg" role="document">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title" id="showUserModalLabel">Détails de l'utilisateur</h5>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <form>
            <div className="modal-body">
              <div className="row">
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="unom" className="col-form-label">Nom</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="unom" 
                      name="unom"
                      value={user?.unom}
                      disabled
                    />
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="uprenom" className="col-form-label">Prénom</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="uprenom" 
                      name="uprenom"
                      value={user?.uprenom}
                      disabled
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="email" className="col-form-label">Email</label>
                    <input 
                      type='email' 
                      className="form-control" 
                      id="email" 
                      name="email"
                      value={user?.email}
                      disabled
                    />
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="phone" className="col-form-label">Téléphone</label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      id="phone" 
                      name="phone"
                      value={user?.phone}
                      disabled
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-12">
                  <div className="form-group">
                    <label htmlFor="ressourceId" className="col-form-label">Ressource</label>
                    <select 
                      className="form-control" 
                      id="ressourceId" 
                      name="ressourceId"
                      value={user?.ressourceId}
                      disabled
                      >
                      <option value="">{user?.Ressource?.nomressource}</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-dismiss="modal">Retour</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ShowUserModal