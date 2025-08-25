import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import Swal from "sweetalert2";
import showSuccessToast from "../ui/showSuccessToast";
import useStore from "../../pages/assurés/stores/useStore";

const AddCourrierModal = ({ targetButton }) => {
  const { userInfo } = useAuth();
  const { createCourrier } = useStore();
  const [formData, setFormData] = useState({
    ncourrier: "",
    nsinistre: "",
    referencePiece: "",
    emetteur: `${userInfo.user.unom} ${userInfo.user.uprenom}`,
    typeSinistre: "",
    objet: "",
    pieceJointe: null,
    natureBeneficiaire: "",
    montantAccord: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const [activeForm, setActiveForm] = useState("pvconstat");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      pieceJointe: e.target.files[0],
    }));
  };

  // Options pour la liste déroulante
  const formTypeOptions = [
    { value: "devisfactture", label: "Devis/Factures proforma" },
    { value: "pvconstat", label: "PV constat" },
    { value: "accordsreglement", label: "Accords de règlements" },
    { value: "nonaccordsreglement", label: "Non accords de règlements" },
    { value: "autre", label: "Autre" },
  ];

  const natureBeneficiaireOptions = [
    { value: "", label: "Sélectionner..." },
    { value: "clients", label: "Clients" },
    { value: "tiers", label: "Tiers" },
  ];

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

  const pvObejetOptions = [
    "S6-Declaration de sinistre BDG auto",
    "S6-Declaration de sinistre auto (materiel)",
    "S6-Declaration de sinistre auto (corporel)",
    "S6-Declaration de sinistre auto (corporel)"
  ];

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



  // Formulaires spécifiques pour chaque type
  const renderPvConstatForm = () => (
    <div className="row g-3">
      <div className="col-md-6">
        <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="ncourrier"
          placeholder="Exemple : N-125-256"
          value={formData.ncourrier}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="nsinistre"
          placeholder="Exemple : 0125-5455"
          value={formData.nsinistre}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Référence de la pièce <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="referencePiece"
          placeholder="Exemple :  Ref-58954-5"
          value={formData.referencePiece}
          onChange={handleChange}
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Émetteur <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="emetteur"
          placeholder="Exemple : CMPTTP BURKINA"
          value={formData.emetteur}
          onChange={handleChange}
          required
          readOnly
        />
      </div>

      {/* Type sinistre */}
      <div className="col-md-6">
        <label htmlFor="typeSinistre" className="form-label">
          Type sinistre <span className="text-danger">*</span>
        </label>
        <select
          className={`form-select`}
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
        >
          <option value="">Sélectionner...</option>
          {typeSinistres?.map((opt, index) => (<option key={index}>{opt}</option>))}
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
          value={formData.objet}
          readOnly
        />
      </div>

      <div className="col-12">
        <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
        <input
          type="file"
          className="form-control"
          name="pieceJointe"
          onChange={handleFileChange}
          required
        />
      </div>
    </div>
  );

  const renderAccordsReglementForm = () => (
    <div className="row g-3">
      <div className="col-md-6">
        <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="ncourrier"
          placeholder="Exemple : N-125-256"
          value={formData.ncourrier}
          onChange={handleChange}
          required
          readOnly
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="nsinistre"
          placeholder="Exemple : 0001-255"
          value={formData.nsinistre}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Nature du bénéficiaire <span className="text-danger">*</span></label>
        <select
          className="form-select"
          name="natureBeneficiaire"
          value={formData.natureBeneficiaire}
          onChange={handleChange}
          required
        >
          {natureBeneficiaireOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="col-md-6">
        <label className="form-label">Émetteur <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="emetteur"
          value={formData.emetteur}
          onChange={handleChange}
          required
          readOnly
        />
      </div>
      <div className="col-md-6">
        <label className="form-label">Objet <span className="text-danger">*</span></label>
        <select
          className="form-select"
          name="objet"
          value={formData.objet}
          onChange={handleChange}
          required
        >
          <option value="">--Selectionner--</option>
          {pvObejetOptions.map((option, index) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="col-md-6">
        <label className="form-label">Montant <span className="text-danger">*</span></label>
        <input
          type="number"
          className="form-control"
          name="montantAccord"
          placeholder="Exemple : 250000"
          value={formData.montantAccord}
          onChange={handleChange}
          required
        />
      </div>
      <div className="col-md-12">
        <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
        <input
          type="file"
          className="form-control"
          name="pieceJointe"
          onChange={handleFileChange}
          required
        />
      </div>
    </div>
  );

  const renderNonAccordsReglementForm = () => (
    <div className="row g-3">
      <div className="col-md-6">
        <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="ncourrier"
          placeholder="Exemple : N-125-256"
          value={formData.ncourrier}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="nsinistre"
          placeholder="Exemple : 0001-255"
          value={formData.nsinistre}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Nature du bénéficiaire <span className="text-danger">*</span></label>
        <select
          className="form-select"
          name="natureBeneficiaire"
          value={formData.natureBeneficiaire}
          onChange={handleChange}
          required
        >
          {natureBeneficiaireOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="col-md-6">
        <label className="form-label">Émetteur <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="emetteur"
          value={formData.emetteur}
          onChange={handleChange}
          required
          readOnly
        />
      </div>
      <div className="col-md-6">
        <label className="form-label">Objet <span className="text-danger">*</span></label>
        <select
          className="form-select"
          name="objet"
          value={formData.objet || "S5-PV de constat"}
          onChange={handleChange}
          required
        >
          <option value="">--Selectionner--</option>
          {pvObejetOptions.map((option, index) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="col-md-6">
        <label className="form-label">Montant <span className="text-danger">*</span></label>
        <input
          type="number"
          className="form-control"
          name="montantAccord"
          placeholder="Exemple : 250000"
          value={formData.montantAccord}
          onChange={handleChange}
          required
        />
      </div>
      <div className="col-md-12">
        <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
        <input
          type="file"
          className="form-control"
          name="pieceJointe"
          onChange={handleFileChange}
          required
        />
      </div>
    </div>
  );

  const renderDevisFactureForm = () => (
    <div className="row g-3">
      <div className="col-md-6">
        <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="ncourrier"
          placeholder="Exemple : N-125-256"
          value={formData.ncourrier}
          onChange={handleChange}
          required
          readOnly
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="nsinistre"
          placeholder="Exemple : 0001-255"
          value={formData.nsinistre}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Nature du bénéficiaire <span className="text-danger">*</span></label>
        <select
          className="form-select"
          name="natureBeneficiaire"
          value={formData.natureBeneficiaire}
          onChange={handleChange}
          required
        >
          {natureBeneficiaireOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="col-md-6">
        <label className="form-label">Émetteur <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="emetteur"
          value={formData.emetteur}
          onChange={handleChange}
          required
          readOnly
        />
      </div>
      <div className="col-md-6">
        <label className="form-label">Objet <span className="text-danger">*</span></label>
        <select
          className="form-select"
          name="objet"
          value={formData.objet}
          onChange={handleChange}
          required
        >
          <option value="">--Selectionner--</option>
          {pvObejetOptions.map((option, index) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="col-md-6">
        <label className="form-label">Montant <span className="text-danger">*</span></label>
        <input
          type="number"
          className="form-control"
          name="montantAccord"
          placeholder="Exempple : 250000"
          value={formData.montantAccord}
          onChange={handleChange}
          required
        />
      </div>
      <div className="col-md-12">
        <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
        <input
          type="file"
          className="form-control"
          name="pieceJointe"
          onChange={handleFileChange}
          required
        />
      </div>
    </div>
  );
  const renderAutreFactureForm = () => (
    <div className="row g-3">
      <div className="col-md-6">
        <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="ncourrier"
          placeholder="Exemple : GF-0725-0001"
          value={formData.ncourrier}
          onChange={handleChange}
          required
          readOnly
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="nsinistre"
          placeholder="Exemple : 0001-255"
          value={formData.nsinistre}
          onChange={handleChange}
          required
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Nature du bénéficiaire <span className="text-danger">*</span></label>
        <select
          className="form-select"
          name="natureBeneficiaire"
          value={formData.natureBeneficiaire}
          onChange={handleChange}
          required
        >
          {natureBeneficiaireOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="col-md-6">
        <label className="form-label">Émetteur <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="emetteur"
          value={formData.emetteur}
          onChange={handleChange}
          required
          readOnly
        />
      </div>
      <div className="col-md-6">
        <label className="form-label">Objet <span className="text-danger">*</span></label>
        <input
          className="form-control"
          name="objet"
          placeholder="S6-Declaration de sinistre"
          value={formData.objet}
          onChange={handleChange}
          required
        />
      </div>
      <div className="col-md-6">
        <label className="form-label">Montant <span className="text-danger">*</span></label>
        <input
          type="number"
          className="form-control"
          name="montantAccord"
          placeholder="Exempple : 250000"
          value={formData.montantAccord}
          onChange={handleChange}
          required
        />
      </div>
      <div className="col-md-12">
        <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
        <input
          type="file"
          className="form-control"
          name="pieceJointe"
          onChange={handleFileChange}
          required
        />
      </div>
    </div>
  );

  const renderForm = () => {
    switch (activeForm) {
      case "pvconstat":
        return renderPvConstatForm();
      case "accordsreglement":
        return renderAccordsReglementForm();
      case "nonaccordsreglement":
        return renderNonAccordsReglementForm();
      case "devisfactture":
        return renderDevisFactureForm();
      case "autre":
        return renderAutreFactureForm();
      default:
        return null;
    }
  };

  // Fonction de validation
  const validate = (data) => {
    const newErrors = {};

    if (!data.ncourrier) newErrors.ncourrier = "Le numéro de courrier est requis";
    if (!data.nsinistre) newErrors.nsinistre = "Le numéro de sinistre est requis";
    if (!data.referencePiece) newErrors.referencePiece = "La référence de la pièce est obligatoire";
    if (!data.pieceJointe) newErrors.pieceJointe = "La pièce jointe est obligatoire";
    if (!data.natureBeneficiaire) newErrors.natureBeneficiaire = "La nature du bénéficiaire est requise";
    if (!data.objet) newErrors.objet = "L'objet est requis";
    if (!data.montantAccord) newErrors.montantAccord = "Le montant est requis";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleReset = () => {
    setFormData({
    ncourrier: "",
    nsinistre: "",
    referencePiece: "",
    emetteur: `${userInfo.user.unom} ${userInfo.user.uprenom}`,
    typeSinistre: "",
    objet: "",
    pieceJointe: null,
    natureBeneficiaire: "",
    montantAccord: "",
    });
    setErrors({});
    setIsSubmitting(false);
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
      const response = await createCourrier(formData);
      console.log("data", formData)
      if (response) {
        showSuccessToast({
          title: 'Déclaration soumise avec succès!',
          timer: 3000
        });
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

    // Vérifier si tous les champs requis sont remplis pour activer la prévisualisation
    useEffect(() => {
      const requiredFields = [
        'ncourrier', 'nsinistre', 'emetteur', 
        'referencePiece', 'typeSinistre', 'objet', 
        'pieceJointe', 'natureBeneficiaire','montantAccord'
      ];
      
      const allRequiredFieldsFilled = requiredFields.every(
        field => formData[field] && formData[field].toString().trim() !== ''
      );
      
      setIsSubmitting(allRequiredFieldsFilled);
    }, [formData]);

  return (
    <div
      className="modal fade"
      id={`${targetButton}`}
      tabIndex="-1"
      aria-labelledby={`${targetButton}ModalLabel`}
      aria-hidden="true"
    >
      <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <form onSubmit={handleSubmit}>
            <div className="modal-header bg-primary text-white">
              <h1 className="modal-title fs-5 fw-bold" id="addelementModalLabel">
                Nouveau courrier
              </h1>
              <button
                type="button"
                className="btn-close btn-close-white"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body">
              <div className="row mb-4">
                <label className="col-md-3 col-form-label">
                  Type de courrier <span className="text-danger">*</span>
                </label>
                <div className="col-md-9">
                  <select
                    className="form-select"
                    value={activeForm}
                    onChange={(e) => setActiveForm(e.target.value)}
                    required
                  >
                    {formTypeOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit} id="formGlobal">
                  {renderForm()}
                </form>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline-secondary"
                data-bs-dismiss="modal"
                onClick={handleReset}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Annuler
              </button>
              <button type="submit" form="formGlobal" className="btn btn-primary">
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
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCourrierModal;