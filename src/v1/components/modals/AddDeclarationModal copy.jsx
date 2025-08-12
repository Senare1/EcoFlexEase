import React, { useState, useRef, useEffect } from "react";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const AddDeclarationModal = ({ targetButton }) => {
  const [formData, setFormData] = useState({
    numeroCourrier: "",
    numeroSinistre: "",
    referencePiece: "",
    emetteur: "",
    typeSinistre: "",
    objet: "",
    dateDeclaration: "",
    datetimeSurvenance: "",
    lieuAccident: "",
    circonstances: "",
    degats: "",
    pieceJointe: null,
  });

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Données du formulaire:", formData);
  };

  const handlePreview = (e) => {
    e.preventDefault();
    setShowPreviewModal(true);
  };

  const handleConfirmPreview = async () => {
    // Générer le PDF
    const input = previewRef.current;
    const canvas = await html2canvas(input, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    const pdfBlob = pdf.output('blob');
    
    // Créer un fichier et l'attacher au formulaire
    const pdfFile = new File([pdfBlob], 'declaration_sinistre.pdf', { type: 'application/pdf' });
    
    setFormData(prev => ({
      ...prev,
      pieceJointe: pdfFile
    }));
    
    // Mettre à jour l'input file (simulation)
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
                  {/* Numéro courrier (requis) */}
                  <div className="col-md-6">
                    <label htmlFor="numeroCourrier" className="form-label">
                      Numéro courrier <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="numeroCourrier"
                      name="numeroCourrier"
                      placeholder="Numéro de courrier"
                      value={formData.numeroCourrier || "BDH74638"}
                      onChange={(e)=>setFormData({...formData,numeroCourrier:e.target.value})}
                      required
                      disabled
                    />
                  </div>

                  {/* Numéro sinistre (requis) */}
                  <div className="col-md-6">
                    <label htmlFor="numeroSinistre" className="form-label">
                      Numéro sinistre <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="numeroSinistre"
                      placeholder="Numéro sinistre"
                      name="numeroSinistre"
                      value={formData.numeroSinistre}
                      onChange={(e)=>setFormData({...formData,numeroSinistre:e.target.value})}
                      required
                    />
                  </div>

                  {/* Référence de la pièce */}
                  <div className="col-md-6">
                    <label htmlFor="referencePiece" className="form-label">
                      Référence de la pièce <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Référence de la pièce"
                      id="referencePiece"
                      name="referencePiece"
                      value={formData.referencePiece}
                      onChange={(e)=>setFormData({...formData,referencePiece:e.target.value})}
                    />
                  </div>

                  {/* Émetteur (requis) */}
                  <div className="col-md-6">
                    <label htmlFor="emetteur" className="form-label">
                      Émetteur <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="emetteur"
                      placeholder="Emetteur"
                      name="emetteur"
                      value={formData.emetteur || "CMPTP BURKINA"}
                      onChange={(e)=>setFormData({...formData,emetteur:e.target.value})}
                      required
                      disabled
                    />
                  </div>

                  {/* Type sinistre (requis) */}
                  <div className="col-md-6">
                    <label htmlFor="typeSinistre" className="form-label">
                      Type sinistre <span className="text-danger">*</span>
                    </label>
                    <select
                      className="form-control"
                      id="typeSinistre"
                      name="typeSinistre"
                      value={formData.typeSinistre}
                      onChange={(e)=>setFormData({...formData,typeSinistre:e.target.value})}
                      required
                    >
                      <option value="">Sélectionner...</option>
                      <option value="accident">Accident</option>
                      <option value="vol">Vol</option>
                      <option value="incendie">Incendie</option>
                      <option value="degats">Dégâts des eaux</option>
                    </select>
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
                      value={formData.objet || "------"}
                      onChange={(e)=>setFormData({...formData,objet:e.target.value})}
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
                      className="form-control"
                      id="dateDeclaration"
                      name="dateDeclaration"
                      value={formData.dateDeclaration || " "}
                      onChange={(e)=>setFormData({...formData,dateDeclaration:e.target.value})}
                      required
                    />
                  </div>

                  {/* Date et heure survenance (champ combiné) */}
                  <div className="col-md-6">
                    <label htmlFor="datetimeSurvenance" className="form-label">
                      Date et heure de survenance <span className="text-danger">*</span>
                    </label>
                    <input
                      type="datetime-local"
                      className="form-control"
                      id="datetimeSurvenance"
                      name="datetimeSurvenance"
                      value={formData.datetimeSurvenance || ""}
                      onChange={(e)=>setFormData({...formData,datetimeSurvenance:e.target.value})}
                      required
                    />
                  </div>

                  {/* Lieu de l'accident */}
                  <div className="col-md-12">
                    <label htmlFor="lieuAccident" className="form-label">
                      Lieu de l'accident <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="lieuAccident"
                      placeholder="Lieu de l'accident"
                      name="lieuAccident"
                      value={formData.lieuAccident}
                      onChange={(e)=>setFormData({...formData,lieuAccident:e.target.value})}
                      required
                    />
                  </div>

                  {/* Circonstances (textarea) */}
                  <div className="col-6">
                    <label htmlFor="circonstances" className="form-label">
                      Circonstances <span className="text-danger">*</span>
                    </label>
                    <textarea
                      ref={circonstancesTextareaRef}
                      className="form-control"
                      id="circonstances"
                      name="circonstances"
                      placeholder="Circonstances"
                      style={{ minHeight: "60px", overflow: "hidden" }}
                      value={formData.circonstances}
                      onChange={(e) => {
                        setFormData({...formData,circonstances:e.target.value});
                        adjustTextareaHeight(circonstancesTextareaRef);
                      }}
                      required
                    />
                  </div>

                  {/* Dégâts (textarea) */}
                  <div className="col-6">
                    <label htmlFor="degats" className="form-label">
                      Dégâts constatés <span className="text-danger">*</span>
                    </label>
                    <textarea
                      ref={degatsTextareaRef}
                      className="form-control"
                      id="degats"
                      name="degats"
                      style={{ minHeight: "60px", overflow: "hidden" }}
                      placeholder="Dégats constatés"
                      value={formData.degats}
                      onChange={(e) => {
                        setFormData((prev)=>({...prev,degats:e.target.value || null}));
                        adjustTextareaHeight(degatsTextareaRef);
                      }}
                      required
                    />
                  </div>

                  {/* Pièce jointe (PDF généré) */}
                  <div className="col-12 mt-4">
                    <label htmlFor="pieceJointe" className="form-label">
                      
                    </label>
                    <input
                      type="file"
                      className="form-control"
                      id="pieceJointe"
                      name="pieceJointe"
                      ref={fileInputRef}
                      accept=".pdf"
                      onChange={handleFileChange}
                      disabled
                      hidden
                    />
                   {/*  <small className="text-muted">
                      Le PDF sera généré automatiquement à l'envoi du formulaire
                    </small> */}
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
                >
                  Prévisualiser
                </button>
                <button type="submit" className="btn btn-primary">
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Modal de prévisualisation */}
      {showPreviewModal && (
        <div className="modal fade show" style={{ display: 'block' }}>
          <div className="modal-dialog modal-lg" role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Prévisualisation de la déclaration</h5>
                <button
                  type="button"
                  className="close"
                  onClick={() => setShowPreviewModal(false)}
                >
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
              
              <div className="modal-body">
                <div ref={previewRef} className="p-4" style={{ backgroundColor: 'white' }}>
                  <h4 className="text-center mb-4">Déclaration de Sinistre</h4>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p><strong>Numéro courrier:</strong> {formData.numeroCourrier || "BDH74638"}</p>
                    </div>
                    <div className="col-md-6">
                      <p><strong>Numéro sinistre:</strong> {formData.numeroSinistre}</p>
                    </div>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p><strong>Référence pièce:</strong> {formData.referencePiece}</p>
                    </div>
                    <div className="col-md-6">
                      <p><strong>Émetteur:</strong> {formData.emetteur || "CMPTP BURKINA"}</p>
                    </div>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p><strong>Type sinistre:</strong> {formData.typeSinistre}</p>
                    </div>
                    <div className="col-md-6">
                      <p><strong>Date déclaration:</strong> {formData.dateDeclaration}</p>
                    </div>
                  </div>
                  
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <p><strong>Date survenance:</strong> {formData.datetimeSurvenance}</p>
                    </div>
                    <div className="col-md-6">
                      <p><strong>Lieu accident:</strong> {formData.lieuAccident}</p>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <h5>Circonstances</h5>
                    <p style={{ whiteSpace: 'pre-line' }}>{formData.circonstances}</p>
                  </div>
                  
                  <div className="mb-3">
                    <h5>Dégâts constatés</h5>
                    <p style={{ whiteSpace: 'pre-line' }}>{formData.degats}</p>
                  </div>
                  
                  <div className="text-right mt-4">
                    <p>Fait à Ouagadougou, le {new Date().toLocaleDateString()}</p>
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