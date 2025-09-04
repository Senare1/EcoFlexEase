import React, { useState, useEffect } from "react";
import { getCurrentDate, getCurrentDateTime } from "../../utils/dates";
import showSuccessToast from "../ui/showSuccessToast";
import useStore from "../../stores/useStore";
import Swal from "sweetalert2";

const CreateUserModal = ({ targetButton }) => {
  const [formData, setFormData] = useState({
    unom: "",
    uprenom: "",
    ressourceId: "",
    email: "",
    phone: "",
    codeassure: ""
  });
  const [errors, setErrors] = useState({});
  const [isFormLocked, setIsFormLocked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { createResource,resources, assures } = useStore();


  // Fonction de validation
  const validate = (data) => {
    const newErrors = {};

    if (!data.unom) newErrors.unom = "Le nom de la ressource est requis";
    if (!data.uprenom) newErrors.uprenom = "Le nom de la ressource est requis";
    if (!data.email) newErrors.email = "Le nom de la ressource est requis";
    if (!data.phone) newErrors.phone = "La description d la ressource est requise";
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
          title: response.data.message || 'Utilisateur bien enregistré avec succès!',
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
                Enregistrement de nouvel utilisateur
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
                      <label htmlFor="unom" className="col-form-label">Nom <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        placeholder='Entrer le nom ici'
                        className={`form-control ${errors.unom ? 'is-invalid' : ''}`}
                        id="unom"
                        name='unom'
                        value={formData.unom}
                        onChange={(e) => setFormData(prev => ({ ...prev, unom: e.target.value }))}
                        required
                        disabled={isSubmitting || isFormLocked}
                      />
                      {errors.nomressource && (
                        <div className="invalid-feedback">{errors.unom}</div>
                      )}
                    </div>
                  </div>
                  <div className="col-12 col-lg-6">
                    <div className="form-group">
                      <label htmlFor="uprenom" className="col-form-label">Prénom <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        placeholder='Entrer le code ici'
                        className={`form-control ${errors.uprenom ? 'is-invalid' : ''}`}
                        id="uprenom"
                        name='uprenom'
                        value={formData.uprenom}
                        onChange={(e) => setFormData(prev => ({ ...prev, uprenom: e.target.value }))}
                        required
                        disabled={isSubmitting || isFormLocked}
                      />
                      {errors.uprenom && (
                        <div className="invalid-feedback">{errors.uprenom}</div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-12 col-lg-6">
                    <div className="form-group">
                      <label htmlFor="email" className="col-form-label">Email <span className="text-danger">*</span></label>
                      <input
                        type="email"
                        placeholder="Entrer l'email ici"
                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        id="email"
                        name='email'
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        required
                        disabled={isSubmitting || isFormLocked}
                      />
                      {errors.nomressource && (
                        <div className="invalid-feedback">{errors.email}</div>
                      )}
                    </div>
                  </div>
                  <div className="col-12 col-lg-6">
                    <div className="form-group">
                      <label htmlFor="phone" className="col-form-label">Telephone <span className="text-danger">*</span></label>
                      <input
                        type="text"
                        placeholder='Entrer le code ici'
                        className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                        id="phone"
                        name='phone'
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        required
                        disabled={isSubmitting || isFormLocked}
                      />
                      {errors.phone && (
                        <div className="invalid-feedback">{errors.phone}</div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-12 col-lg-6">
                    <div className="form-group">
                      <label htmlFor="ressourceId" className="col-form-label">Nom ressource <span className="text-danger">*</span></label>
                      <select
                        className={`form-control ${errors.ressourceId ? 'is-invalid' : ''}`}
                        id="ressourceId"
                        name='ressourceId'
                        value={formData.ressourceId}
                        onChange={(e) => setFormData(prev => ({ ...prev, ressourceId: e.target.value }))}
                        required
                        disabled={isSubmitting || isFormLocked}
                      >
                        <option value="">Selectionner</option>
                        {resources.map((resource) => (
                          <option key={resource.idressource} value={resource.idressource}>{resource.nomressource}</option>
                        ))}
                      </select>
                      {errors.nomressource && (
                        <div className="invalid-feedback">{errors.ressourceId}</div>
                      )}
                    </div>
                  </div>
                  <div className="col-12 col-lg-6">
                    <div className="form-group">
                      <label htmlFor="codeassure" className="col-form-label">Code assuré <span className="text-danger">*</span></label>
                      <select
                        className={`form-control ${errors.codeassure ? 'is-invalid' : ''}`}
                        id="codeassure"
                        name='codeassure'
                        value={formData.idassure}
                        onChange={(e) => setFormData(prev => ({ ...prev, codeassure: e.target.value }))}
                        required
                        disabled={isSubmitting || isFormLocked}
                      >
                        <option value="">Selectionner</option>
                        {assures.map((assure) => {
                          return <option key={assure.idassure} value={assure.idassure}>{assure.prenomassure} {assure.nomassure}</option>
})}
                      </select>
                      {errors.nomressource && (
                        <div className="invalid-feedback">{errors.ressourceId}</div>
                      )}
                    </div>
                  </div>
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

export default CreateUserModal;