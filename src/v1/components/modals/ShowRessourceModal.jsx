import React from 'react'

const ShowRessourceModal = ({ressource}) => {
  return (
          <div class="modal fade" id="showRessourceModale" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
          <div class="modal-dialog" role="document">
              <div class="modal-content">
                  <div class="modal-header">
                      <h5 class="modal-title" id="exampleModalLabel">Détails de la ressource </h5>
                      <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                          <span aria-hidden="true">&times;</span>
                      </button>
                  </div>
                  <div class="modal-body">
                      <form>
                          <div className="row">
                              <div className="col-12 col-lg-6">
                                  <div class="form-group">
                                      <label for="nomressource" class="col-form-label">Nom de l'utilisateur</label>
                                      <input 
                                        type="text" 
                                        placeholder='Entrer le nom ici' 
                                        class="form-control" 
                                        id="nomressource"
                                        name='descriptionressource'
                                        value={ressource?.nomressource}
                                      />
                                  </div>
                              </div>
                              <div className="col-12 col-lg-6">
                                  <div class="form-group">
                                      <label for="descriptionressource" class="col-form-label">Description de la ressource</label>
                                      <input                                       
                                        type="text" 
                                        placeholder='Entrer la description ici' 
                                        class="form-control" 
                                        id="descriptionressource"
                                        name='descriptionressource'
                                        value={ressource?.descriptionressource}
                                      />
                                  </div>
                              </div>
                          </div>
                        <div class="form-group">
                            <label for="recipient-name" class="col-form-label">Code de la ressource</label>
                            <input                                       
                            type="text" 
                            placeholder='Entrer le code ici' 
                            class="form-control" 
                            id="rcode"
                            value={ressource?.rcode}
                            /> 
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-dismiss="modal">Fermer</button>
                            </div>
                      </form>
                  </div>

              </div>
          </div >
      </div >
  )
}

export default ShowRessourceModal