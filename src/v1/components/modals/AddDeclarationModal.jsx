import React, { useState, useRef, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const AddDeclarationModal = ({ targetButton }) => {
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
      /* case "circonstances":
        if (!value.trim()) error = "Description requise";
        else if (value.length < 20) error = "Minimum 20 caractères";
        break;
      case "degats":
        if (!value.trim()) error = "Description requise";
        else if (value.length < 20) error = "Minimum 20 caractères";
        break; */
      default:
        break;
    }
    
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
    
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const checkFormValidity = () => {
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
    };
    
    checkFormValidity();
  }, [formData, errors]);

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, pieceJointe: e.target.files[0] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    console.log("Données du formulaire:", formData);
  };

  const handlePreview = (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    setShowPreviewModal(true);
  };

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
      <div
        className="modal fade"
        id={`${targetButton}`}
        tabIndex="-1"
        role="dialog"
        aria-labelledby={`${targetButton}ModalLabel`}
        aria-hidden="true"
      >
        <div className="modal-dialog modal-lg" role="document">
          <div className="modal-content">
            <form onSubmit={handleSubmit}>
              <div className="modal-header">
                <h5 className="modal-title" id="addelementModalLabel">
                  Déclaration de sinistre
                </h5>
                <button
                  type="button"
                  className="close"
                  data-dismiss="modal"
                  aria-label="Close"
                >
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>

              <div className="modal-body">
                <div className="row g-3">
                  {/* Numéro courrier */}
                  <div className="col-md-6">
                    <label htmlFor="numeroCourrier" className="form-label">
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

                  {/* Numéro sinistre */}
                  <div className="col-md-6">
                    <label htmlFor="numeroSinistre" className="form-label">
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

                  {/* Référence de la pièce */}
                  <div className="col-md-6">
                    <label htmlFor="referencePiece" className="form-label">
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

                  {/* Émetteur */}
                  <div className="col-md-6">
                    <label htmlFor="emetteur" className="form-label">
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

                  {/* Type sinistre */}
                  <div className="col-md-6">
                    <label htmlFor="typeSinistre" className="form-label">
                      Type sinistre <span className="text-danger">*</span>
                    </label>
                    <select
                      className={`form-control ${errors.typeSinistre ? 'is-invalid' : ''}`}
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

                  {/* Objet */}
                  <div className="col-md-6">
                    <label htmlFor="objet" className="form-label">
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

                  {/* Date déclaration */}
                  <div className="col-md-6">
                    <label htmlFor="dateDeclaration" className="form-label">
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

                  {/* Date et heure survenance */}
                  <div className="col-md-6">
                    <label htmlFor="datetimeSurvenance" className="form-label">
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

                  {/* Lieu de l'accident */}
                  <div className="col-md-12">
                    <label htmlFor="lieuAccident" className="form-label">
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

                  {/* Circonstances */}
                  <div className="col-6">
                    <label htmlFor="circonstances" className="form-label">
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
                      placeholder="Circonstances"
                      style={{ minHeight: "60px", overflow: "hidden" }}
                    />
                    {errors.circonstances && <div className="invalid-feedback">{errors.circonstances}</div>}
                  </div>

                  {/* Dégâts */}
                  <div className="col-6">
                    <label htmlFor="degats" className="form-label">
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
                      placeholder="Dégats constatés"
                      style={{ minHeight: "60px", overflow: "hidden" }}
                    />
                    {errors.degats && <div className="invalid-feedback">{errors.degats}</div>}
                  </div>

                  {/* Pièce jointe */}
                  <div className="col-12 mt-4">
                    <input
                      type="file"
                      id="pieceJointe"
                      name="pieceJointe"
                      ref={fileInputRef}
                      accept=".pdf"
                      onChange={handleFileChange}
                      disabled
                      hidden
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-dismiss="modal"
                >
                  Fermer
                </button>
                <button
                  type="button"
                  className="btn btn-info mr-2"
                  onClick={handlePreview}
                  disabled={!isFormValid}
                >
                  Prévisualiser
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={!isFormValid}
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Modal de prévisualisation */}
      {showPreviewModal && (
        <div className="modal fade show" style={{ display: "block" }}>
          <div className="modal-dialog modal-lg" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  Prévisualisation de la déclaration
                </h5>
                <button
                  type="button"
                  className="close"
                  onClick={() => setShowPreviewModal(false)}
                >
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
              
              <div className="modal-body">
                <div ref={previewRef} className="p-4" style={{ 
                  backgroundColor: 'white',
                  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                  color: '#333'
                }}>
                  {/* En-tête avec bordure et centrage */}
                  <div className="text-center mb-4 pb-3" style={{
                    borderBottom: '2px solid #3498db'
                  }}>
                    <h4 style={{
                      color: '#2c3e50',
                      fontWeight: '600',
                      marginBottom: '5px'
                    }}>DÉCLARATION DE SINISTRE</h4>
                    <p style={{
                      color: '#7f8c8d',
                      fontSize: '0.9rem',
                      marginBottom: '0'
                    }}>Référence : {formData.numeroCourrier || "BDH74638"}</p>
                  </div>

                  {/* Grille d'informations avec style de carte */}
                  <div className="row">
                    {/* Colonne gauche */}
                    <div className="col-md-6">
                      <div className="info-card mb-4" style={{
                        border: '1px solid #e0e0e0',
                        borderRadius: '5px',
                        padding: '15px'
                      }}>
                        <div className="info-item" style={{ marginBottom: '12px' }}>
                          <span style={{
                            display: 'inline-block',
                            width: '160px',
                            fontWeight: '600',
                            color: '#34495e'
                          }}>Numéro sinistre:</span>
                          <span>{formData.numeroSinistre || "Non renseigné"}</span>
                        </div>
                        <div className="info-item" style={{ marginBottom: '12px' }}>
                          <span style={{
                            display: 'inline-block',
                            width: '160px',
                            fontWeight: '600',
                            color: '#34495e'
                          }}>Type sinistre:</span>
                          <span className="text-capitalize">{formData.typeSinistre || "Non renseigné"}</span>
                        </div>
                        <div className="info-item">
                          <span style={{
                            display: 'inline-block',
                            width: '160px',
                            fontWeight: '600',
                            color: '#34495e'
                          }}>Émetteur:</span>
                          <span>{formData.emetteur || "CMPTP BURKINA"}</span>
                        </div>
                      </div>
                    </div>

                    {/* Colonne droite */}
                    <div className="col-md-6">
                      <div className="info-card mb-4" style={{
                        border: '1px solid #e0e0e0',
                        borderRadius: '5px',
                        padding: '15px'
                      }}>
                        <div className="info-item" style={{ marginBottom: '12px' }}>
                          <span style={{
                            display: 'inline-block',
                            width: '160px',
                            fontWeight: '600',
                            color: '#34495e'
                          }}>Date déclaration:</span>
                          <span>{formData.dateDeclaration || "Non renseigné"}</span>
                        </div>
                        <div className="info-item" style={{ marginBottom: '12px' }}>
                          <span style={{
                            display: 'inline-block',
                            width: '160px',
                            fontWeight: '600',
                            color: '#34495e'
                          }}>Date survenance:</span>
                          <span>{formData.datetimeSurvenance || "Non renseigné"}</span>
                        </div>
                        <div className="info-item">
                          <span style={{
                            display: 'inline-block',
                            width: '160px',
                            fontWeight: '600',
                            color: '#34495e'
                          }}>Lieu accident:</span>
                          <span>{formData.lieuAccident || "Non renseigné"}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Référence si elle existe */}
                  {formData.referencePiece && (
                    <div className="info-card mb-4" style={{
                      border: '1px solid #e0e0e0',
                      borderRadius: '5px',
                      padding: '15px'
                    }}>
                      <div className="info-item">
                        <span style={{
                          display: 'inline-block',
                          width: '160px',
                          fontWeight: '600',
                          color: '#34495e'
                        }}>Référence pièce:</span>
                        <span>{formData.referencePiece}</span>
                      </div>
                    </div>
                  )}

                  {/* Section Circonstances */}
                  <div className="mb-4" style={{
                    border: '1px solid #e0e0e0',
                    borderRadius: '5px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      backgroundColor: '#f8f9fa',
                      padding: '10px 15px',
                      borderBottom: '1px solid #e0e0e0'
                    }}>
                      <h5 style={{
                        margin: '0',
                        color: '#2c3e50',
                        fontSize: '1.1rem'
                      }}>Circonstances</h5>
                    </div>
                    <div style={{
                      padding: '15px',
                      whiteSpace: 'pre-line',
                      backgroundColor: '#f9f9f9',
                      borderLeft: '4px solid #3498db'
                    }}>
                      {formData.circonstances || "Aucune circonstance renseignée"}
                    </div>
                  </div>

                  {/* Section Dégâts */}
                  <div className="mb-4" style={{
                    border: '1px solid #e0e0e0',
                    borderRadius: '5px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      backgroundColor: '#f8f9fa',
                      padding: '10px 15px',
                      borderBottom: '1px solid #e0e0e0'
                    }}>
                      <h5 style={{
                        margin: '0',
                        color: '#2c3e50',
                        fontSize: '1.1rem'
                      }}>Dégâts constatés</h5>
                    </div>
                    <div style={{
                      padding: '15px',
                      whiteSpace: 'pre-line',
                      backgroundColor: '#f9f9f9',
                      borderLeft: '4px solid #e74c3c'
                    }}>
                      {formData.degats || "Aucun dégât renseigné"}
                    </div>
                  </div>

                  {/* Pied de page avec signature */}
                  <div className="mt-5 pt-3" style={{
                    borderTop: '1px solid #ddd'
                  }}>
                    <div className="row">
                      <div className="col-md-12 text-right">
                        <p>Fait à Ouagadougou, le {new Date().toLocaleDateString('fr-FR', {
                          day: '2-digit',
                          month: 'long',
                          year: 'numeric'
                        })}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowPreviewModal(false)}
                >
                  Retour aux modifications
                </button>
                <button 
                  type="button" 
                  className="btn btn-primary"
                  onClick={handleConfirmPreview}
                >
                  Confirmer et générer le PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Overlay pour le modal de prévisualisation */}
      {showPreviewModal && <div className="modal-backdrop fade show"></div>}
    </>
  );
};

export default AddDeclarationModal;