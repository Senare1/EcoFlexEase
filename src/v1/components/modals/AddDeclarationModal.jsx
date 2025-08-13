import React, { useState, useRef, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const AddDeclarationModal = ({ targetButton }) => {
  // États
  const [formData, setFormData] = useState({
    numeroCourrier: "BDH74638",
    numeroSinistre: "",
    referencePiece: "",
    emetteur: "CMPTP BURKINA",
    typeSinistre: "",
    objet: "------",
    dateDeclaration: "",
    datetimeSurvenance: "",
    lieuAccident: "",
    circonstances: "",
    degats: "",
    pieceJointe: null,
  });

  const [errors, setErrors] = useState({});
  const [isFormValid, setIsFormValid] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  
  // Réfs
  const fileInputRef = useRef(null);
  const circonstancesTextareaRef = useRef(null);
  const degatsTextareaRef = useRef(null);
  const previewRef = useRef(null);

  // Validation des champs
  const validateField = (name, value) => {
    let error = "";
    
    switch (name) {
      case "numeroSinistre":
        if (!value.trim()) error = "Ce champ est obligatoire";
        else if (!/^[A-Za-z0-9]+$/.test(value)) error = "Caractères alphanumériques seulement";
        break;
      case "referencePiece":
        if (value && !/^[A-Za-z0-9]+$/.test(value)) error = "Caractères alphanumériques seulement";
        break;
      case "typeSinistre":
        if (!value) error = "Veuillez sélectionner un type";
        break;
      case "dateDeclaration":
        if (!value) error = "Date requise";
        else if (new Date(value) > new Date()) error = "Date ne peut être future";
        break;
      case "datetimeSurvenance":
        if (!value) error = "Date et heure requises";
        else if (new Date(value) > new Date()) error = "Date ne peut être future";
        break;
      case "lieuAccident":
        if (!value.trim()) error = "Lieu obligatoire";
        break;
      default:
        break;
    }
    
    return error;
  };

  // Gestion des changements
  const handleChange = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Validation du formulaire
  useEffect(() => {
    const requiredFields = [
      'numeroSinistre',
      'typeSinistre',
      'dateDeclaration',
      'datetimeSurvenance',
      'lieuAccident',
      'circonstances',
      'degats'
    ];
    
    const isValid = requiredFields.every(field => 
      formData[field] && formData[field].trim() && !errors[field]
    );
    
    setIsFormValid(isValid);
  }, [formData, errors]);

  // Gestion des fichiers
  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, pieceJointe: e.target.files[0] }));
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    console.log("Données du formulaire:", formData);
  };

  // Prévisualisation
  const handlePreview = (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    setShowPreviewModal(true);
  };

  // Génération du PDF
  const handleConfirmPreview = async () => {
    const input = previewRef.current;
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    const pdfBlob = pdf.output("blob");

    const pdfFile = new File([pdfBlob], "declaration_sinistre.pdf", {
      type: "application/pdf",
    });

    setFormData(prev => ({
      ...prev,
      pieceJointe: pdfFile,
    }));

    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(pdfFile);
    fileInputRef.current.files = dataTransfer.files;

    setShowPreviewModal(false);
  };

  // Ajustement des textareas
  const adjustTextareaHeight = (textareaRef) => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight(circonstancesTextareaRef);
    adjustTextareaHeight(degatsTextareaRef);
  }, [formData.circonstances, formData.degats]);

  return (
    <>
      {/* Modal principal */}
      <div className="modal fade" id={targetButton} tabIndex="-1" aria-labelledby={`${targetButton}Label`} aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content border-0 shadow-lg">
            <form onSubmit={handleSubmit}>
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fs-5 fw-bold" id={`${targetButton}Label`}>
                  Déclaration de sinistre
                </h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  data-bs-dismiss="modal" 
                  aria-label="Close"
                ></button>
              </div>

              <div className="modal-body p-4">
                <div className="row g-3">
                  {/* Ligne 1 */}
                  <div className="col-md-6">
                    <label htmlFor="numeroCourrier" className="form-label fw-semibold">
                      Numéro courrier <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="numeroCourrier"
                      name="numeroCourrier"
                      value={formData.numeroCourrier}
                      onChange={handleChange}
                      disabled
                    />
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="numeroSinistre" className="form-label fw-semibold">
                      Numéro sinistre <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.numeroSinistre ? 'is-invalid' : ''}`}
                      id="numeroSinistre"
                      name="numeroSinistre"
                      value={formData.numeroSinistre}
                      onChange={handleChange}
                      placeholder="Numéro sinistre"
                    />
                    {errors.numeroSinistre && <div className="invalid-feedback">{errors.numeroSinistre}</div>}
                  </div>

                  {/* Ligne 2 */}
                  <div className="col-md-6">
                    <label htmlFor="referencePiece" className="form-label fw-semibold">
                      Référence de la pièce
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.referencePiece ? 'is-invalid' : ''}`}
                      id="referencePiece"
                      name="referencePiece"
                      value={formData.referencePiece}
                      onChange={handleChange}
                      placeholder="Référence de la pièce"
                    />
                    {errors.referencePiece && <div className="invalid-feedback">{errors.referencePiece}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="emetteur" className="form-label fw-semibold">
                      Émetteur <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="emetteur"
                      name="emetteur"
                      value={formData.emetteur}
                      onChange={handleChange}
                      disabled
                    />
                  </div>

                  {/* Ligne 3 */}
                  <div className="col-md-6">
                    <label htmlFor="typeSinistre" className="form-label fw-semibold">
                      Type sinistre <span className="text-danger">*</span>
                    </label>
                    <select
                      className={`form-select ${errors.typeSinistre ? 'is-invalid' : ''}`}
                      id="typeSinistre"
                      name="typeSinistre"
                      value={formData.typeSinistre}
                      onChange={handleChange}
                    >
                      <option value="">Sélectionner...</option>
                      <option value="accident">Accident</option>
                      <option value="vol">Vol</option>
                      <option value="incendie">Incendie</option>
                      <option value="degats">Dégâts des eaux</option>
                    </select>
                    {errors.typeSinistre && <div className="invalid-feedback">{errors.typeSinistre}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="objet" className="form-label fw-semibold">
                      Objet <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="objet"
                      name="objet"
                      value={formData.objet}
                      onChange={handleChange}
                      disabled
                    />
                  </div>

                  {/* Ligne 4 */}
                  <div className="col-md-6">
                    <label htmlFor="dateDeclaration" className="form-label fw-semibold">
                      Date déclaration <span className="text-danger">*</span>
                    </label>
                    <input
                      type="date"
                      className={`form-control ${errors.dateDeclaration ? 'is-invalid' : ''}`}
                      id="dateDeclaration"
                      name="dateDeclaration"
                      value={formData.dateDeclaration}
                      onChange={handleChange}
                    />
                    {errors.dateDeclaration && <div className="invalid-feedback">{errors.dateDeclaration}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="datetimeSurvenance" className="form-label fw-semibold">
                      Date et heure de survenance <span className="text-danger">*</span>
                    </label>
                    <input
                      type="datetime-local"
                      className={`form-control ${errors.datetimeSurvenance ? 'is-invalid' : ''}`}
                      id="datetimeSurvenance"
                      name="datetimeSurvenance"
                      value={formData.datetimeSurvenance}
                      onChange={handleChange}
                    />
                    {errors.datetimeSurvenance && <div className="invalid-feedback">{errors.datetimeSurvenance}</div>}
                  </div>

                  {/* Ligne 5 */}
                  <div className="col-12">
                    <label htmlFor="lieuAccident" className="form-label fw-semibold">
                      Lieu de l'accident <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.lieuAccident ? 'is-invalid' : ''}`}
                      id="lieuAccident"
                      name="lieuAccident"
                      value={formData.lieuAccident}
                      onChange={handleChange}
                      placeholder="Lieu de l'accident"
                    />
                    {errors.lieuAccident && <div className="invalid-feedback">{errors.lieuAccident}</div>}
                  </div>

                  {/* Ligne 6 */}
                  <div className="col-md-6">
                    <label htmlFor="circonstances" className="form-label fw-semibold">
                      Circonstances <span className="text-danger">*</span>
                    </label>
                    <textarea
                      ref={circonstancesTextareaRef}
                      className={`form-control ${errors.circonstances ? 'is-invalid' : ''}`}
                      id="circonstances"
                      name="circonstances"
                      value={formData.circonstances}
                      onChange={(e) => {
                        handleChange(e);
                        adjustTextareaHeight(circonstancesTextareaRef);
                      }}
                      placeholder="Décrivez les circonstances..."
                      rows={3}
                    />
                    {errors.circonstances && <div className="invalid-feedback">{errors.circonstances}</div>}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="degats" className="form-label fw-semibold">
                      Dégâts constatés <span className="text-danger">*</span>
                    </label>
                    <textarea
                      ref={degatsTextareaRef}
                      className={`form-control ${errors.degats ? 'is-invalid' : ''}`}
                      id="degats"
                      name="degats"
                      value={formData.degats}
                      onChange={(e) => {
                        handleChange(e);
                        adjustTextareaHeight(degatsTextareaRef);
                      }}
                      placeholder="Décrivez les dégâts constatés..."
                      rows={3}
                    />
                    {errors.degats && <div className="invalid-feedback">{errors.degats}</div>}
                  </div>

                  {/* Pièce jointe */}
                  <div className="col-12 mt-3">
                    <label htmlFor="pieceJointe" className="form-label fw-semibold">
                      Pièce jointe (PDF généré automatiquement)
                    </label>
                    <input
                      type="file"
                      id="pieceJointe"
                      name="pieceJointe"
                      ref={fileInputRef}
                      accept=".pdf"
                      onChange={handleFileChange}
                      disabled
                      className="form-control"
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer bg-light">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  data-bs-dismiss="modal"
                >
                  <i className="bi bi-x-lg me-2"></i>
                  Fermer
                </button>
                <button
                  type="button"
                  className="btn btn-info me-2"
                  onClick={handlePreview}
                  disabled={!isFormValid}
                >
                  <i className="bi bi-eye me-2"></i>
                  Prévisualiser
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={!isFormValid}
                >
                  <i className="bi bi-save me-2"></i>
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Modal de prévisualisation */}
      <div className={`modal fade ${showPreviewModal ? 'show d-block' : ''}`} tabIndex="-1" aria-hidden={!showPreviewModal}>
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content border-0 shadow-lg">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title fs-5 fw-bold">
                Prévisualisation de la déclaration
              </h5>
              <button 
                type="button" 
                className="btn-close btn-close-white" 
                onClick={() => setShowPreviewModal(false)}
                aria-label="Close"
              ></button>
            </div>
            
            <div className="modal-body">
              <div ref={previewRef} className="p-4 bg-white">
                <div className="text-center mb-4 pb-3 border-bottom border-primary">
                  <h4 className="text-primary fw-bold mb-2">DÉCLARATION DE SINISTRE</h4>
                  <p className="text-muted small mb-0">Référence : {formData.numeroCourrier || "BDH74638"}</p>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-4">
                    <div className="card border-light shadow-sm h-100">
                      <div className="card-body">
                        <div className="mb-3">
                          <span className="d-block fw-semibold text-muted small">Numéro sinistre:</span>
                          <span>{formData.numeroSinistre || "Non renseigné"}</span>
                        </div>
                        <div className="mb-3">
                          <span className="d-block fw-semibold text-muted small">Type sinistre:</span>
                          <span className="text-capitalize">{formData.typeSinistre || "Non renseigné"}</span>
                        </div>
                        <div>
                          <span className="d-block fw-semibold text-muted small">Émetteur:</span>
                          <span>{formData.emetteur || "CMPTP BURKINA"}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6 mb-4">
                    <div className="card border-light shadow-sm h-100">
                      <div className="card-body">
                        <div className="mb-3">
                          <span className="d-block fw-semibold text-muted small">Date déclaration:</span>
                          <span>{formData.dateDeclaration || "Non renseigné"}</span>
                        </div>
                        <div className="mb-3">
                          <span className="d-block fw-semibold text-muted small">Date survenance:</span>
                          <span>{formData.datetimeSurvenance || "Non renseigné"}</span>
                        </div>
                        <div>
                          <span className="d-block fw-semibold text-muted small">Lieu accident:</span>
                          <span>{formData.lieuAccident || "Non renseigné"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {formData.referencePiece && (
                  <div className="card border-light shadow-sm mb-4">
                    <div className="card-body">
                      <span className="d-block fw-semibold text-muted small">Référence pièce:</span>
                      <span>{formData.referencePiece}</span>
                    </div>
                  </div>
                )}

                <div className="card border-light shadow-sm mb-4">
                  <div className="card-header bg-light">
                    <h6 className="mb-0 fw-semibold">Circonstances</h6>
                  </div>
                  <div className="card-body">
                    <p className="mb-0 text-preline">{formData.circonstances || "Aucune circonstance renseignée"}</p>
                  </div>
                </div>

                <div className="card border-light shadow-sm mb-4">
                  <div className="card-header bg-light">
                    <h6 className="mb-0 fw-semibold">Dégâts constatés</h6>
                  </div>
                  <div className="card-body">
                    <p className="mb-0 text-preline">{formData.degats || "Aucun dégât renseigné"}</p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-top">
                  <div className="text-end">
                    <p className="mb-0">
                      Fait à Ouagadougou, le {new Date().toLocaleDateString('fr-FR', {
                        day: '2-digit',
                        month: 'long',
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="modal-footer bg-light">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPreviewModal(false)}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Retour aux modifications
              </button>
              <button 
                type="button" 
                className="btn btn-primary"
                onClick={handleConfirmPreview}
              >
                <i className="bi bi-file-earmark-pdf me-2"></i>
                Générer le PDF
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Overlay pour le modal de prévisualisation */}
      {showPreviewModal && <div className="modal-backdrop fade show"></div>}
    </>
  );
};

export default AddDeclarationModal;