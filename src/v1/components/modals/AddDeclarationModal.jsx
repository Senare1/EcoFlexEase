import React, { useState, useRef, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import MultipleUploadFile from "../ui/MultiUploadFile";
import { getCurrentDate, getCurrentDateTime } from "../../utils/dates";
import showSuccessToast from "../ui/showSuccessToast";
import useStore from "../../pages/assurés/stores/useStore";
import Swal from "sweetalert2";

const AddDeclarationModal = ({ targetButton }) => {
  const [formData, setFormData] = useState({
    numeroCourrier: "",
    numeroSinistre: "",
    referencePiece: "",
    emetteur: "",
    typeSinistre: "",
    objet: "",
    dateDeclaration: getCurrentDate(),
    datetimeSurvenance: getCurrentDateTime(),
    lieuAccident: "",
    circonstances: "",
    degats: "",
    pieceJointe: null,
    documentSinistre: null,
  });

  const [errors, setErrors] = useState({});
  const [isPreviewEnabled, setIsPreviewEnabled] = useState(false);
  const [isFormLocked, setIsFormLocked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { createDeclaration } = useStore();

  const typeSinistres = [
    "Bris de glaces",
    "Autres dommages matériels",
    "Dommages corporels",
    "Dommages mixtes"
  ];

  const objectByTypeSinistre = {
    "Bris de glaces": "S6-Declaration de sinistre BDG auto",
    "Autres dommages matériels": "S6-Declaration de sinistre auto (materiel)",
    "Dommages corporels": "S6-Declaration de sinistre auto (corporel)",
    "Dommages mixtes": "S6-Declaration de sinistre auto (corporel)"
  };

  // Fonction de validation
  const validate = (data) => {
    const newErrors = {};

    if (!data.numeroCourrier) newErrors.numeroCourrier = "Le numéro de courrier est requis";
    if (!data.numeroSinistre) newErrors.numeroSinistre = "Le numéro de sinistre est requis";
    if (!data.typeSinistre) newErrors.typeSinistre = "Le type de sinistre est requis";
    if (!data.lieuAccident) newErrors.lieuAccident = "Le lieu de l'accident est requis";
    if (!data.circonstances) newErrors.circonstances = "Les circonstances sont requises";
    if (!data.degats) newErrors.degats = "La description des dégâts est requise";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleReset = () => {
    setFormData({
      numeroCourrier: "",
      numeroSinistre: "",
      referencePiece: "",
      emetteur: "",
      typeSinistre: "",
      objet: "",
      dateDeclaration: getCurrentDate(),
      datetimeSurvenance: getCurrentDateTime(),
      lieuAccident: "",
      circonstances: "",
      degats: "",
      pieceJointe: null,
      documentSinistre: null,
    });
    setErrors({});
    setIsPreviewEnabled(false);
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

  useEffect(() => {
    if (formData.typeSinistre && objectByTypeSinistre[formData.typeSinistre]) {
      setFormData(prev => ({
        ...prev,
        objet: objectByTypeSinistre[formData.typeSinistre]
      }));
    } else {
      setFormData(prev => ({ ...prev, objet: '' }));
    }
  }, [formData.typeSinistre]);

  // Vérifier si tous les champs requis sont remplis pour activer la prévisualisation
  useEffect(() => {
    const requiredFields = [
      'numeroCourrier', 'numeroSinistre', 'emetteur', 
      'typeSinistre', 'lieuAccident', 'circonstances', 
      'degats', 'datetimeSurvenance'
    ];
    
    const allRequiredFieldsFilled = requiredFields.every(
      field => formData[field] && formData[field].toString().trim() !== ''
    );
    
    setIsPreviewEnabled(allRequiredFieldsFilled);
  }, [formData]);

  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const fileInputRef = useRef(null);
  const circonstancesTextareaRef = useRef(null);
  const degatsTextareaRef = useRef(null);
  const previewRef = useRef(null);

  const handleFileChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      pieceJointe: e.target.files[0],
    }));
  };

  const handleFileUpload = (files) => {
    setFormData((prevState) => ({
      ...prevState,
      documentSinistre: files,
    }));
  };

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
      const response = await createDeclaration(formData);
      console.log("data",formData)
      if (response) {
        showSuccessToast({
          title: 'Déclaration soumise avec succès!',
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

  const handlePreview = (e) => {
    e.preventDefault();
    
    if (!validate(formData)) {
      Swal.fire({
        icon: 'error',
        title: 'Champs manquants',
        text: 'Veuillez remplir tous les champs obligatoires avant de prévisualiser.',
      });
      return;
    }
    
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
    const fileName = `declaration_sinistre_${new Date().toISOString().slice(0, 19).replace(/[:T,-]/g, '_')}.pdf`;

    const pdfFile = new File([pdfBlob], fileName, {
      type: "application/pdf",
    });

    setFormData((prev) => ({
      ...prev,
      pieceJointe: pdfFile,
    }));

    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(pdfFile);
    fileInputRef.current.files = dataTransfer.files;
    
    Swal.fire({
      icon: 'success',
      title: 'PDF généré',
      text: 'Le PDF a été généré et joint à votre déclaration.',
      timer: 2000
    });
    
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
      {/* Modal principal */}
      <div
        className="modal fade"
        id={`${targetButton}`}
        tabIndex={-1}
        aria-labelledby={`${targetButton}ModalLabel`}
        aria-hidden="true"
      >
        <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content border-0 shadow-lg">
            
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fs-5 fw-bold" id="addelementModalLabel">
                  Déclaration de sinistre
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
                <div className="row g-3">
                  {/* Numéro courrier */}
                  <div className="col-md-6">
                    <label htmlFor="numeroCourrier" className="form-label">
                      Numéro courrier <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.numeroCourrier ? 'is-invalid' : ''}`}
                      id="numeroCourrier"
                      name="numeroCourrier"
                      placeholder="Numéro de courrier"
                      value={formData.numeroCourrier}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          numeroCourrier: e.target.value,
                        })
                      }
                      required
                      disabled={isFormLocked}
                    />
                    {errors.numeroCourrier && <div className="invalid-feedback">{errors.numeroCourrier}</div>}
                  </div>

                  {/* Numéro sinistre */}
                  <div className="col-md-6">
                    <label htmlFor="numeroSinistre" className="form-label">
                      Numéro sinistre
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.numeroSinistre ? 'is-invalid' : ''}`}
                      id="numeroSinistre"
                      placeholder="Numéro sinistre"
                      name="numeroSinistre"
                      value={formData.numeroSinistre}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          numeroSinistre: e.target.value,
                        })
                      }
                      disabled={isFormLocked}
                    />
                    {errors.numeroSinistre && <div className="invalid-feedback">{errors.numeroSinistre}</div>}
                  </div>

                  {/* Référence pièce */}
                  <div className="col-md-6">
                    <label htmlFor="referencePiece" className="form-label">
                      Référence de la pièce
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Référence de la pièce"
                      id="referencePiece"
                      name="referencePiece"
                      value={formData.referencePiece}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          referencePiece: e.target.value,
                        })
                      }
                      disabled={isFormLocked}
                    />
                  </div>

                  {/* Émetteur */}
                  <div className="col-md-6">
                    <label htmlFor="emetteur" className="form-label">
                      Émetteur
                    </label>
                    <input
                      type="text"
                      className={`form-control`}
                      id="emetteur"
                      placeholder="Emetteur"
                      name="emetteur"
                      value={formData.emetteur || "CMPTP BURKINA"}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          emetteur: e.target.value,
                        })
                      }
                      
                    />
                  </div>

                  {/* Type sinistre */}
                  <div className="col-md-6">
                    <label htmlFor="typeSinistre" className="form-label">
                      Type sinistre <span className="text-danger">*</span>
                    </label>
                    <select
                      className={`form-select ${errors.typeSinistre ? 'is-invalid' : ''}`}
                      id="typeSinistre"
                      name="typeSinistre"
                      value={formData.typeSinistre}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          typeSinistre: e.target.value,
                        })
                      }
                      required
                      disabled={isFormLocked}
                    >
                      <option value="">Sélectionner...</option>
                        {typeSinistres?.map((opt,index) => (<option key={index}>{opt}</option>))}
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
                      placeholder="Objet"
                      name="objet"
                      value={formData.objet}
                      readOnly
                      disabled={isFormLocked}
                    />
                  </div>

                  {/* Date déclaration */}
                  <div className="col-md-6">
                    <label htmlFor="dateDeclaration" className="form-label">
                      Date déclaration <span className="text-danger">*</span>
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      id="dateDeclaration"
                      name="dateDeclaration"
                      value={formData.dateDeclaration}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          dateDeclaration: e.target.value,
                        })
                      }
                      required
                      disabled={isFormLocked}
                    />
                  </div>

                  {/* Date et heure survenance */}
                  <div className="col-md-6">
                    <label
                      htmlFor="datetimeSurvenance"
                      className="form-label"
                    >
                      Date et heure de survenance{" "}
                      <span className="text-danger">*</span>
                    </label>
                    <input
                      type="datetime-local"
                      className={`form-control ${errors.datetimeSurvenance ? 'is-invalid' : ''}`}
                      id="datetimeSurvenance"
                      name="datetimeSurvenance"
                      value={formData.datetimeSurvenance || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          datetimeSurvenance: e.target.value,
                        })
                      }
                      required
                      disabled={isFormLocked}
                    />
                    {errors.datetimeSurvenance && <div className="invalid-feedback">{errors.datetimeSurvenance}</div>}
                  </div>

                  {/* Lieu accident */}
                  <div className="col-md-12">
                    <label htmlFor="lieuAccident" className="form-label">
                      Lieu de l'accident{" "}
                      <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-control ${errors.lieuAccident ? 'is-invalid' : ''}`}
                      id="lieuAccident"
                      placeholder="Lieu de l'accident"
                      name="lieuAccident"
                      value={formData.lieuAccident}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          lieuAccident: e.target.value,
                        })
                      }
                      required
                      disabled={isFormLocked}
                    />
                    {errors.lieuAccident && <div className="invalid-feedback">{errors.lieuAccident}</div>}
                  </div>

                  {/* Circonstances */}
                  <div className="col-6 my-4">
                    <label htmlFor="circonstances" className="form-label">
                      Circonstances <span className="text-danger">*</span>
                    </label>
                    <textarea
                      ref={circonstancesTextareaRef}
                      className={`form-control ${errors.circonstances ? 'is-invalid' : ''}`}
                      id="circonstances"
                      name="circonstances"
                      placeholder="Circonstances"
                      style={{ minHeight: "60px", overflow: "hidden" }}
                      value={formData.circonstances}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          circonstances: e.target.value,
                        });
                        adjustTextareaHeight(circonstancesTextareaRef);
                      }}
                      required
                      disabled={isFormLocked}
                    />
                    {errors.circonstances && <div className="invalid-feedback">{errors.circonstances}</div>}
                  </div>

                  {/* Dégâts */}
                  <div className="col-6 my-4">
                    <label htmlFor="degats" className="form-label">
                      Dégâts constatés <span className="text-danger">*</span>
                    </label>
                    <textarea
                      ref={degatsTextareaRef}
                      className={`form-control ${errors.degats ? 'is-invalid' : ''}`}
                      id="degats"
                      name="degats"
                      style={{ minHeight: "60px", overflow: "hidden" }}
                      placeholder="Dégats constatés"
                      value={formData.degats}
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          degats: e.target.value || null,
                        }));
                        adjustTextareaHeight(degatsTextareaRef);
                      }}
                      required
                      disabled={isFormLocked}
                    />
                    {errors.degats && <div className="invalid-feedback">{errors.degats}</div>}
                  </div>
                  
                  {/* Pièces et photos sinistre */}
                  <div className="col-12 my-4">
                    <MultipleUploadFile
                      label="Pièces et photos sinistre"
                      acceptTypes=".jpg,.jpeg,.png,.gif,.pdf"
                      maxFiles={5}
                      onFilesChange={handleFileUpload}
                      disabled={isFormLocked}
                    />
                  </div>
                  
                  {/* Pièce jointe (PDF généré) */}
                  <div className="col-12 my-4">
                    <label htmlFor="pieceJointe">Pièce jointe <span className="text-danger">(Générée automatiquement après prévisualisation)</span></label>
                    <input
                      type="file"
                      className="form-control"
                      id="pieceJointe"
                      name="pieceJointe"
                      ref={fileInputRef}
                      accept=".pdf"
                      onChange={handleFileChange}
                      disabled
                    />
                  </div>
                </div>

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
                  type="button"
                  className="btn btn-info me-2"
                  onClick={handlePreview}
                  disabled={!isPreviewEnabled || isFormLocked}
                >
                  <i className="bi bi-eye me-2"></i>
                  Prévisualiser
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

      {/* Modal Prévisualisation */}
      {showPreviewModal && (
        <div className="modal fade show" style={{ display: "block" }}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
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
                <div
                  ref={previewRef}
                  className="p-4"
                  style={{ backgroundColor: "white" }}
                >
                  <h4 className="text-center mb-4">Déclaration de Sinistre</h4>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p>
                        <strong>Numéro courrier:</strong>{" "}
                        {formData.numeroCourrier || "BDH74638"}
                      </p>
                    </div>
                    <div className="col-md-6">
                      <p>
                        <strong>Numéro sinistre:</strong>{" "}
                        {formData.numeroSinistre}
                      </p>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p>
                        <strong>Référence pièce:</strong>{" "}
                        {formData.referencePiece}
                      </p>
                    </div>
                    <div className="col-md-6">
                      <p>
                        <strong>Émetteur:</strong>{" "}
                        {formData.emetteur || "CMPTP BURKINA"}
                      </p>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p>
                        <strong>Type sinistre:</strong> {formData.typeSinistre}
                      </p>
                    </div>
                    <div className="col-md-6">
                      <p>
                        <strong>Objet:</strong> {formData.objet}
                      </p>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p>
                        <strong>Date déclaration:</strong>{" "}
                        {formData.dateDeclaration}
                      </p>
                    </div>
                    <div className="col-md-6">
                      <p>
                        <strong>Date et heure de survenance:</strong>{" "}
                        {formData.datetimeSurvenance}
                      </p>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-md-12">
                      <p>
                        <strong>Lieu accident:</strong>{" "}
                        {formData.lieuAccident}
                      </p>
                    </div>
                  </div>

                  <div className="mb-3">
                    <h5>Circonstances</h5>
                    <p style={{ whiteSpace: "pre-line" }}>
                      {formData.circonstances}
                    </p>
                  </div>

                  <div className="mb-3">
                    <h5>Dégâts constatés</h5>
                    <p style={{ whiteSpace: "pre-line" }}>{formData.degats}</p>
                  </div>

                  {/* Affichage des pièces jointes dans la prévisualisation */}
                  {formData.documentSinistre && formData.documentSinistre.length > 0 && (
                    <div className="mb-3">
                      <h5>Pièces jointes</h5>
                      <ul>
                        {formData.documentSinistre.map((file, index) => (
                          <li key={index}>{file.file.name}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="text-end mt-4">
                    <p>
                      Fait à Ouagadougou, le{" "}
                      {new Date().toLocaleDateString("fr-FR")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="modal-footer">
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
                  <i className="bi bi-check2 me-2"></i>
                  Confirmer et générer le PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay Bootstrap 5 */}
      {showPreviewModal && (
        <div className="modal-backdrop fade show"></div>
      )}
    </>
  );
};

export default AddDeclarationModal;