import React, { useEffect, useState, useCallback } from "react";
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
    emetteur: `${userInfo?.user?.unom || ""} ${userInfo?.user?.uprenom || ""}`.trim(),
    typeSinistre: "",
    objet: "",
    pieceJointe: null,
    natureBeneficiaire: "",
    montantAccord: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [activeForm, setActiveForm] = useState("devisfactture");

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
    { value: "client", label: "Client" },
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

  const devisObjetOptions = [
    "S3-Devis ou facture pro forma (materiel auto RC)",
    "S3-Devis ou facture pro forma (materiel auto Dommage)",
    "S3-Devis ou facture pro forma (corporel)"
  ]

  const nonAccordObjetOptions = [
    "S5-Non accord de reglement (corporel) auto",
    "S5-Non accord de reglement (materiel) auto"
  ]

  const accordObjetOptions = [
    "S1-Accord de reglement (corporel) auto",
    "S1-Accord de reglement (materiel) auto",
    "S1-Accord de reglement pour bon de prise en charge"
  ]

  // Gestionnaire de changement générique
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));

    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e) => {
    setFormData(prevState => ({
      ...prevState,
      pieceJointe: e.target.files[0],
    }));

    if (errors.pieceJointe) {
      setErrors(prev => ({ ...prev, pieceJointe: "" }));
    }
  };

  // Mise à jour automatique de l'objet basé sur le type de sinistre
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

  // Fonction de validation spécifique à chaque type de formulaire
  const validateForm = useCallback(() => {
    const newErrors = {};

    // Validation commune à tous les formulaires
    if (!formData.ncourrier?.trim()) newErrors.ncourrier = "Le numéro de courrier est requis";
    if (!formData.nsinistre?.trim()) newErrors.nsinistre = "Le numéro de sinistre est requis";
    if (!formData.pieceJointe) newErrors.pieceJointe = "La pièce jointe est obligatoire";
    if (!formData.objet?.trim()) newErrors.objet = "L'objet est requis";

    // Validation spécifique selon le type de formulaire
    switch (activeForm) {
      case "pvconstat":
        if (!formData.referencePiece?.trim()) newErrors.referencePiece = "La référence de la pièce est obligatoire";
        if (!formData.typeSinistre?.trim()) newErrors.typeSinistre = "Le type de sinistre est requis";
        break;

      case "accordsreglement":
      case "nonaccordsreglement":
      case "devisfactture":
        if (!formData.natureBeneficiaire?.trim()) newErrors.natureBeneficiaire = "La nature du bénéficiaire est requise";
        if (!formData.montantAccord || parseFloat(formData.montantAccord) <= 0) {
          newErrors.montantAccord = "Un montant valide est requis";
        }
        break;

      case "autre":
        if (!formData.natureBeneficiaire?.trim()) newErrors.natureBeneficiaire = "La nature du bénéficiaire est requise";
        if (!formData.montantAccord || parseFloat(formData.montantAccord) <= 0) {
          newErrors.montantAccord = "Un montant valide est requis";
        }
        break;

      default:
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, activeForm]);

  // Réinitialisation du formulaire
  const handleReset = () => {
    setFormData({
      ncourrier: "",
      nsinistre: "",
      referencePiece: "",
      emetteur: `${userInfo?.user?.unom || ""} ${userInfo?.user?.uprenom || ""}`.trim(),
      typeSinistre: "",
      objet: "",
      pieceJointe: null,
      natureBeneficiaire: "",
      montantAccord: "",
    });
    setErrors({});
    setIsSubmitting(false);
  };

  const handleActiveForm = async (e) => {
    handleReset();
    setActiveForm(e.target.value)
  }
  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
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

      if (response?.success) {
        showSuccessToast({
          title: 'Courrier soumis avec succès!',
          timer: 3000
        });
        handleReset();
        // Fermer le modal
        document.querySelector(`#${targetButton}`).classList.remove('show');
        document.body.classList.remove('modal-open');
        document.querySelector('.modal-backdrop')?.remove();
      } else {
        throw new Error(response?.message || 'Erreur lors de la soumission');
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

  // Rendu conditionnel des formulaires
  const renderForm = () => {
    const commonInputClass = (fieldName) =>
      `form-control ${errors[fieldName] ? 'is-invalid' : ''}`;

    switch (activeForm) {
      case "pvconstat":
        return (
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('ncourrier')}
                name="ncourrier"
                placeholder="Exemple : N-125-256"
                value={formData.ncourrier}
                onChange={handleChange}
                required
                disabled
              />
              {errors.ncourrier && <div className="invalid-feedback">{errors.ncourrier}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('nsinistre')}
                name="nsinistre"
                placeholder="Exemple : 0125-5455"
                value={formData.nsinistre}
                onChange={handleChange}
                required
              />
              {errors.nsinistre && <div className="invalid-feedback">{errors.nsinistre}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Référence de la pièce <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('referencePiece')}
                name="referencePiece"
                placeholder="Exemple : Ref-58954-5"
                value={formData.referencePiece}
                onChange={handleChange}
              />
              {errors.referencePiece && <div className="invalid-feedback">{errors.referencePiece}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Émetteur <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('emetteur')}
                name="emetteur"
                placeholder="Exemple : CMPTTP BURKINA"
                value={formData.emetteur}
                onChange={handleChange}
                required
                disabled
              />
              {errors.emetteur && <div className="invalid-feedback">{errors.emetteur}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="typeSinistre" className="form-label">
                Type sinistre <span className="text-danger">*</span>
              </label>
              <select
                className={commonInputClass('typeSinistre')}
                name="typeSinistre"
                value={formData.typeSinistre}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionner...</option>
                {typeSinistres.map((opt, index) => (
                  <option key={index} value={opt}>{opt}</option>
                ))}
              </select>
              {errors.typeSinistre && <div className="invalid-feedback">{errors.typeSinistre}</div>}
            </div>

            <div className="col-md-6">
              <label htmlFor="objet" className="form-label">
                Objet <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className={commonInputClass('objet')}
                placeholder="Objet auto selectionné après type sinistre"
                name="objet"
                value={formData.objet}
                disabled
              />
              {errors.objet && <div className="invalid-feedback">{errors.objet}</div>}
            </div>

            <div className="col-12">
              <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
              <input
                type="file"
                className={commonInputClass('pieceJointe')}
                name="pieceJointe"
                onChange={handleFileChange}
                required
              />
              {errors.pieceJointe && <div className="invalid-feedback">{errors.pieceJointe}</div>}
            </div>
          </div>
        );

      case "accordsreglement":
           return (
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('ncourrier')}
                name="ncourrier"
                placeholder="Exemple : N-125-256"
                value={formData.ncourrier}
                onChange={handleChange}
                required
                disabled
              />
              {errors.ncourrier && <div className="invalid-feedback">{errors.ncourrier}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('nsinistre')}
                name="nsinistre"
                placeholder="Exemple : 0001-255"
                value={formData.nsinistre}
                onChange={handleChange}
                required
              />
              {errors.nsinistre && <div className="invalid-feedback">{errors.nsinistre}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Nature du bénéficiaire <span className="text-danger">*</span></label>
              <select
                className={commonInputClass('natureBeneficiaire')}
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
              {errors.natureBeneficiaire && <div className="invalid-feedback">{errors.natureBeneficiaire}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Émetteur <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('emetteur')}
                name="emetteur"
                placeholder="Exemple SONABEL"
                value={formData.emetteur}
                onChange={handleChange}
                required
                disabled
              />
              {errors.emetteur && <div className="invalid-feedback">{errors.emetteur}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Objet <span className="text-danger">*</span></label>
              <select
                className={commonInputClass('objet')}
                name="objet"
                value={formData.objet}
                onChange={handleChange}
                required
              >
                <option value="">--Sélectionner--</option>
                {accordObjetOptions.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.objet && <div className="invalid-feedback">{errors.objet}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Montant <span className="text-danger">*</span></label>
              <input
                type="number"
                className={commonInputClass('montantAccord')}
                name="montantAccord"
                placeholder="Exemple : 250000"
                value={formData.montantAccord}
                onChange={handleChange}
                min="0"
                required
              />
              {errors.montantAccord && <div className="invalid-feedback">{errors.montantAccord}</div>}
            </div>

            <div className="col-12">
              <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
              <input
                type="file"
                className={commonInputClass('pieceJointe')}
                name="pieceJointe"
                onChange={handleFileChange}
                required
              />
              {errors.pieceJointe && <div className="invalid-feedback">{errors.pieceJointe}</div>}
            </div>
          </div>
        );
      case "nonaccordsreglement":
           return (
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('ncourrier')}
                name="ncourrier"
                placeholder="Exemple : N-125-256"
                value={formData.ncourrier}
                onChange={handleChange}
                required
                disabled
              />
              {errors.ncourrier && <div className="invalid-feedback">{errors.ncourrier}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('nsinistre')}
                name="nsinistre"
                placeholder="Exemple : 0001-255"
                value={formData.nsinistre}
                onChange={handleChange}
                required
              />
              {errors.nsinistre && <div className="invalid-feedback">{errors.nsinistre}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Nature du bénéficiaire <span className="text-danger">*</span></label>
              <select
                className={commonInputClass('natureBeneficiaire')}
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
              {errors.natureBeneficiaire && <div className="invalid-feedback">{errors.natureBeneficiaire}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Émetteur <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('emetteur')}
                name="emetteur"
                placeholder="Exemple SONABEL"
                value={formData.emetteur}
                onChange={handleChange}
                required
                disabled
              />
              {errors.emetteur && <div className="invalid-feedback">{errors.emetteur}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Objet <span className="text-danger">*</span></label>
              <select
                className={commonInputClass('objet')}
                name="objet"
                value={formData.objet}
                onChange={handleChange}
                required
              >
                <option value="">--Sélectionner--</option>
                {nonAccordObjetOptions.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.objet && <div className="invalid-feedback">{errors.objet}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Montant <span className="text-danger">*</span></label>
              <input
                type="number"
                className={commonInputClass('montantAccord')}
                name="montantAccord"
                placeholder="Exemple : 250000"
                value={formData.montantAccord}
                onChange={handleChange}
                min="0"
                required
              />
              {errors.montantAccord && <div className="invalid-feedback">{errors.montantAccord}</div>}
            </div>

            <div className="col-12">
              <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
              <input
                type="file"
                className={commonInputClass('pieceJointe')}
                name="pieceJointe"
                onChange={handleFileChange}
                required
              />
              {errors.pieceJointe && <div className="invalid-feedback">{errors.pieceJointe}</div>}
            </div>
          </div>
        );
      case "devisfactture":
        return (
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('ncourrier')}
                name="ncourrier"
                placeholder="Exemple : N-125-256"
                value={formData.ncourrier}
                onChange={handleChange}
                required
                disabled
              />
              {errors.ncourrier && <div className="invalid-feedback">{errors.ncourrier}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('nsinistre')}
                name="nsinistre"
                placeholder="Exemple : 0001-255"
                value={formData.nsinistre}
                onChange={handleChange}
                required
              />
              {errors.nsinistre && <div className="invalid-feedback">{errors.nsinistre}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Nature du bénéficiaire <span className="text-danger">*</span></label>
              <select
                className={commonInputClass('natureBeneficiaire')}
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
              {errors.natureBeneficiaire && <div className="invalid-feedback">{errors.natureBeneficiaire}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Émetteur <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('emetteur')}
                name="emetteur"
                placeholder="Exemple SONABEL"
                value={formData.emetteur}
                onChange={handleChange}
                required
                disabled
              />
              {errors.emetteur && <div className="invalid-feedback">{errors.emetteur}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Objet <span className="text-danger">*</span></label>
              <select
                className={commonInputClass('objet')}
                name="objet"
                value={formData.objet}
                onChange={handleChange}
                required
              >
                <option value="">--Sélectionner--</option>
                {devisObjetOptions.map((option, index) => (
                  <option key={index} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              {errors.objet && <div className="invalid-feedback">{errors.objet}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Montant <span className="text-danger">*</span></label>
              <input
                type="number"
                className={commonInputClass('montantAccord')}
                name="montantAccord"
                placeholder="Exemple : 250000"
                value={formData.montantAccord}
                onChange={handleChange}
                min="0"
                required
              />
              {errors.montantAccord && <div className="invalid-feedback">{errors.montantAccord}</div>}
            </div>

            <div className="col-12">
              <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
              <input
                type="file"
                className={commonInputClass('pieceJointe')}
                name="pieceJointe"
                onChange={handleFileChange}
                required
              />
              {errors.pieceJointe && <div className="invalid-feedback">{errors.pieceJointe}</div>}
            </div>
          </div>
        );

      case "autre":
        return (
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('ncourrier')}
                name="ncourrier"
                placeholder="Exemple : GF-0725-0001"
                value={formData.ncourrier}
                onChange={handleChange}
                required
                disabled
              />
              {errors.ncourrier && <div className="invalid-feedback">{errors.ncourrier}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('nsinistre')}
                name="nsinistre"
                placeholder="Exemple : 0001-255"
                value={formData.nsinistre}
                onChange={handleChange}
                required
              />
              {errors.nsinistre && <div className="invalid-feedback">{errors.nsinistre}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Nature du bénéficiaire <span className="text-danger">*</span></label>
              <select
                className={commonInputClass('natureBeneficiaire')}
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
              {errors.natureBeneficiaire && <div className="invalid-feedback">{errors.natureBeneficiaire}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Émetteur <span className="text-danger">*</span></label>
              <input
                type="text"
                className={commonInputClass('emetteur')}
                name="emetteur"
                placeholder="Exemple SONABEL"
                value={formData.emetteur}
                onChange={handleChange}
                required
                disabled
              />
              {errors.emetteur && <div className="invalid-feedback">{errors.emetteur}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Objet <span className="text-danger">*</span></label>
              <input
                className={commonInputClass('objet')}
                name="objet"
                placeholder="S6-Declaration de sinistre"
                value={formData.objet}
                onChange={handleChange}
                required
              />
              {errors.objet && <div className="invalid-feedback">{errors.objet}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Montant <span className="text-danger">*</span></label>
              <input
                type="number"
                className={commonInputClass('montantAccord')}
                name="montantAccord"
                placeholder="Exemple : 250000"
                value={formData.montantAccord}
                onChange={handleChange}
                min="0"
                required
              />
              {errors.montantAccord && <div className="invalid-feedback">{errors.montantAccord}</div>}
            </div>

            <div className="col-12">
              <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
              <input
                type="file"
                className={commonInputClass('pieceJointe')}
                name="pieceJointe"
                onChange={handleFileChange}
                required
              />
              {errors.pieceJointe && <div className="invalid-feedback">{errors.pieceJointe}</div>}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div
      className="modal fade"
      id={targetButton}
      tabIndex={-1}
      aria-labelledby={`${targetButton}ModalLabel`}
      aria-hidden="true"
    >
      <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h1 className="modal-title fs-5 fw-bold" id="addelementModalLabel">
              Nouveau courrier
            </h1>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Close"
              onClick={handleReset}
            ></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row mb-4">
                <label className="col-md-3 col-form-label">
                  Type de courrier <span className="text-danger">*</span>
                </label>
                <div className="col-md-9">
                  <select
                    className="form-select"
                    value={activeForm}
                    onChange={handleActiveForm}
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

              {renderForm()}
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
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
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
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCourrierModal;