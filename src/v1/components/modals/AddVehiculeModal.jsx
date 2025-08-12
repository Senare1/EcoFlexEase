import React, { useState } from 'react';

const AddVehiculeModal = ({ targetButton }) => {
  const [formData, setFormData] = useState({
    immatriculation: '',
    marque: '',
    type_vehicule: '',
    pa: '',
    date_entree: '',
    premiere_mec: '',
    genre: '',
    usage: '',
    type_moteur: '',
    numero_moteur: '',
    numero_chassis: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Traitement des données ici
    console.log('Données du véhicule:', formData);
    // Fermer la modal si nécessaire: $(`#${targetButton}`).modal('hide');
  };

  return (
    <div className="modal fade" id={`${targetButton}`} tabIndex="-1" role="dialog" aria-labelledby={`${targetButton}ModalLabel`} aria-hidden="true">
      <div className="modal-dialog modal-lg" role="document">
        <div className="modal-content">
          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title" id="addelementModalLabel">
                Ajouter un nouveau véhicule
              </h5>
              <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>
            </div>

            <div className="modal-body">
              <div className="row g-3">
                {/* Ligne 1 */}
                <div className="col-md-6">
                  <label htmlFor="immatriculation" className="form-label">Immatriculation</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="immatriculation" 
                    name="immatriculation" 
                    value={formData.immatriculation}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="marque" className="form-label">Marque</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="marque" 
                    name="marque" 
                    value={formData.marque}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Ligne 2 */}
                <div className="col-md-6">
                  <label htmlFor="type_vehicule" className="form-label">Type véhicule</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="type_vehicule" 
                    name="type_vehicule" 
                    value={formData.type_vehicule}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="pa" className="form-label">P.A.</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="pa" 
                    name="pa" 
                    value={formData.pa}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Ligne 3 */}
                <div className="col-md-6">
                  <label htmlFor="date_entree" className="form-label">Date entrée</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    id="date_entree" 
                    name="date_entree" 
                    value={formData.date_entree}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label htmlFor="premiere_mec" className="form-label">1ère MEC</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    id="premiere_mec" 
                    name="premiere_mec" 
                    value={formData.premiere_mec}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Ligne 4 */}
                <div className="col-md-6">
                  <label htmlFor="genre" className="form-label">Genre</label>
                  <select 
                    className="form-control" 
                    id="genre" 
                    name="genre" 
                    value={formData.genre}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionner...</option>
                    <option value="particulier">Particulier</option>
                    <option value="commercial">Commercial</option>
                    <option value="utilitaire">Utilitaire</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label htmlFor="usage" className="form-label">Usage</label>
                  <select 
                    className="form-control" 
                    id="usage" 
                    name="usage" 
                    value={formData.usage}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionner...</option>
                    <option value="personnel">Personnel</option>
                    <option value="professionnel">Professionnel</option>
                    <option value="location">Location</option>
                  </select>
                </div>

                {/* Ligne 5 */}
                <div className="col-md-6">
                  <label htmlFor="type_moteur" className="form-label">Type moteur</label>
                  <select 
                    className="form-control" 
                    id="type_moteur" 
                    name="type_moteur" 
                    value={formData.type_moteur}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionner...</option>
                    <option value="essence">Essence</option>
                    <option value="diesel">Diesel</option>
                    <option value="electrique">Électrique</option>
                    <option value="hybride">Hybride</option>
                  </select>
                </div>
                <div className="col-md-6">
                  <label htmlFor="numero_moteur" className="form-label">N° moteur</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="numero_moteur" 
                    name="numero_moteur" 
                    value={formData.numero_moteur}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Ligne 6 */}
                <div className="col-12">
                  <label htmlFor="numero_chassis" className="form-label">N° chassis</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    id="numero_chassis" 
                    name="numero_chassis" 
                    value={formData.numero_chassis}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-dismiss="modal">
                Fermer
              </button>
              <button type="submit" className="btn btn-primary">
                Enregistrer le véhicule
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddVehiculeModal;