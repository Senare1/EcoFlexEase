import React, { useState } from 'react';
import showSuccessToast from '../ui/showSuccessToast';
import showErrorToast from '../ui/showErrorToast'; // Importez votre composant d'erreur
import api from '../../services/api';

const CreateRessourceModal = () => {
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({}); // État pour stocker les erreurs
  const [formData, setFormData] = useState({
    nomressource: '',
    descriptionressource: '',
    rcode: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({}); // Réinitialiser les erreurs avant chaque soumission
    
    try {
      const response = await api.post("auth/create-new-ressource/", formData);
      
      if (response.data.success) {
        showSuccessToast({
          title: response.data.message || "Ressource bien créée avec succès",
          timer: 3000
        });
        
        setTimeout(() => {
          window.location.reload();
        }, 3005);
      } else {
        // Si le backend renvoie des erreurs de validation
        if (response.data.errors) {
          setErrors(response.data.errors);
        } else {
          showErrorToast({
            title: response.data.message || "Erreur lors de la création"
          });
        }
      }
    } catch (error) {
      console.error("Erreur lors de la soumission", error);
      
      // Gestion des différentes erreurs possibles
      if (error.response) {
        // Erreurs venant du serveur
        if (error.response.data.errors) {
          setErrors(error.response.data.errors);
        } else {
          showErrorToast({
            title: error.response.data.message || "Erreur serveur lors de la création"
          });
        }
      } else if (error.request) {
        // La requête a été faite mais aucune réponse n'a été reçue
        showErrorToast({
          title: "Pas de réponse du serveur"
        });
      } else {
        // Erreur lors de la configuration de la requête
        showErrorToast({
          title: "Erreur lors de la configuration de la requête"
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal fade" id="createRessourceModal" tabIndex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="exampleModalLabel">Créer une nouvelle ressource</h5>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="nomressource" className="col-form-label">Nom de la ressource</label>
                    <input 
                      type="text" 
                      placeholder='Entrer le nom ici' 
                      className={`form-control ${errors.nomressource ? 'is-invalid' : ''}`}
                      id="nomressource"
                      name='nomressource'
                      value={formData.nomressource}
                      onChange={(e) => setFormData(prev => ({...prev, nomressource: e.target.value}))} 
                      required
                    />
                    {errors.nomressource && (
                      <div className="invalid-feedback">{errors.nomressource}</div>
                    )}
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="rcode" className="col-form-label">Code de la ressource</label>
                    <input                                       
                      type="text" 
                      placeholder='Entrer le code ici' 
                      className={`form-control ${errors.rcode ? 'is-invalid' : ''}`}
                      id="rcode"
                      name='rcode'
                      value={formData.rcode}
                      onChange={(e) => setFormData(prev => ({...prev, rcode: e.target.value}))} 
                      required
                    /> 
                    {errors.rcode && (
                      <div className="invalid-feedback">{errors.rcode}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="descriptionressource" className="col-form-label">Description de la ressource</label>
                <textarea
                  type="text"
                  placeholder='Entrer la description ici'
                  className={`form-control ${errors.descriptionressource ? 'is-invalid' : ''}`}
                  id="descriptionressource"
                  name='descriptionressource'
                  value={formData.descriptionressource}
                  onChange={(e) => setFormData(prev => ({ ...prev, descriptionressource: e.target.value }))}
                  required
                  rows={2}
                />
                {errors.descriptionressource && (
                  <div className="invalid-feedback">{errors.descriptionressource}</div>
                )}
              </div>
              {/* Affichage des erreurs globales */}
              {errors.general && (
                <div className="alert alert-danger">
                  {errors.general}
                </div>
              )}
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" data-dismiss="modal">Annuler</button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true" />
                      Enregistrement...
                    </>
                  ) : "Enregistrer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRessourceModal;