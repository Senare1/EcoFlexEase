import React, { useState, useEffect } from "react";
import { getCurrentDate, getCurrentDateTime } from "../../utils/dates";
import showSuccessToast from "../ui/showSuccessToast";
import useStore from "../../stores/useStore";
import Swal from "sweetalert2";

const CreateResourceModal = ({ targetButton }) => {
  const [formData, setFormData] = useState({
    nomressource: '',
    descriptionressource: '',
    rcode: '',
  });
  const [errors, setErrors] = useState({});
  const [isFormLocked, setIsFormLocked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { createResource } = useStore();



  // Fonction de validation
  const validate = (data) => {
    const newErrors = {};

    if (!data.nomressource) newErrors.nomressource = "Le nom de la ressource est requis";
    if (!data.descriptionressource) newErrors.descriptionressource = "La description d la ressource est requise";
    if (!data.rcode) newErrors.typeSinistre = "Le code la ressource est requis";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleReset = () => {
    setFormData({
    nomressource: '',
    descriptionressource: '',
    rcode: '',
    });
    setErrors({});
    setIsFormLocked(false);
  };

  useEffect(() => {
    // Définir les dates courantes par défaut
    setFormData(prev => ({
      ...prev,
      dateDeclaration: getCurrentDate(),
      datetimeSurvenance: getCurrentDateTime()
    }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate(formData)) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur de validation',
        text: 'Veuillez remplir tous les champs obligatoires correctement.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await createResource(formData);
      console.log("data", formData)
      if (response) {
        showSuccessToast({
          title: response.data.message || 'Ressource bien créée avec succès!',
          timer: 3000
        });
        setIsFormLocked(true);
      } else {
        throw new Error(response.message || 'Erreur lors de la soumission');
      }
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: error.message || 'Une erreur est survenue lors de la soumission.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Modal principal */}
      <div
        className="modal fade"
        id={`${targetButton}`}
        tabIndex={-1}
        aria-labelledby={`${targetButton}ModalLabel`}
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content border-0 shadow-lg">

            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title fs-5 fw-bold" id="addelementModalLabel">
                Enregistrement de nouvelle ressource
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={handleReset}
              ></button>
            </div>

            <div className="modal-body">
              <form onSubmit={handleSubmit} id="formGlobal">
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
                        onChange={(e) => setFormData(prev => ({ ...prev, nomressource: e.target.value }))}
                        required
                        disabled={isSubmitting || isFormLocked}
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
                        onChange={(e) => setFormData(prev => ({ ...prev, rcode: e.target.value }))}
                        required
                        disabled={isSubmitting || isFormLocked}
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
                    rows={4}
                    disabled={isSubmitting || isFormLocked}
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

              </form>
            </div>
            <div className="modal-footer mt-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                data-bs-dismiss="modal"
                onClick={handleReset}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Annuler
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                form="formGlobal"
                disabled={isSubmitting || isFormLocked}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Soumission...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Soumettre
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateResourceModal;