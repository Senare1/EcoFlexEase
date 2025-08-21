import React, { useState } from "react";

const AddCourrierModal = ({ targetButton }) => {
  const [formData, setFormData] = useState({
    ncourrier: "",
    nsinistre: "",
    referencePiece: "",
    emetteur: "CMPTP BURKINA",
    typeSinistre: "",
    objet: "",
    pieceJointe: null,
    // Champs spécifiques PV Constat
    detailsPv: "",
    // Champs spécifiques Accords
    natureBeneficiaire: "",
    montantAccord: "",
    // Champs spécifiques Non-Accords
    motifRefus: "",
    // Champs spécifiques Devis/Factures
    montantDevis: "",
    Autre:""
  });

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

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Données du formulaire:", formData);
  };

  // Options pour la liste déroulante
  const formTypeOptions = [
    { value: "devisfactture", label: "Devis/Factures proforma" },
    { value: "pvconstat", label: "PV constat" },
    { value: "accordsreglement", label: "Accords de règlements" },
    { value: "nonaccordsreglement", label: "Non accords de règlements" },
    { value: "autre", label: "Autre" },
  ];

  // Options communes
  const typeSinistreOptions = [
    { value: "", label: "Sélectionner..." },
    { value: "accident", label: "Accident" },
    { value: "vol", label: "Vol" },
    { value: "incendie", label: "Incendie" },
    { value: "degats", label: "Dégâts des eaux" },
  ];

  const natureBeneficiaireOptions = [
    { value: "", label: "Sélectionner..." },
    { value: "particulier", label: "Particulier" },
    { value: "garagiste", label: "Garagiste" },
    { value: "hopital", label: "Hôpital" },
    { value: "expert", label: "Expert" },
  ];

  // Formulaires spécifiques pour chaque type
  const renderPvConstatForm = () => (
    <div className="row g-3">
      <div className="col-md-6">
        <label className="form-label">Numéro courrier <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="ncourrier"
          value={formData.ncourrier || "GF-0725-0001"}
          onChange={handleChange}
          required
          disabled
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Numéro sinistre </label>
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
        <label className="form-label">Référence de la pièce</label>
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
          value={formData.emetteur || "CMPTTP BURKINA"}
          onChange={handleChange}
          required
          disabled
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Type sinistre <span className="text-danger">*</span></label>
        <select
          className="form-select"
          name="typeSinistre"
          value={formData.typeSinistre || "GF-0725-0001"}
          onChange={handleChange}
          required
        >
          {typeSinistreOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      <div className="col-md-6">
        <label className="form-label">Objet <span className="text-danger">*</span></label>
        <select
          className="form-select"
          name="objet"
          value={formData.objet || "S5-PV de constat"}
          onChange={handleChange}
          required
          disabled
        >
          {typeSinistreOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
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
          value={formData.ncourrier || "GF-0725-0001"}
          onChange={handleChange}
          required
          disabled
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="nsinistre"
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
          disabled
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
        <input
          type="file"
          className="form-control"
          name="pieceJointe"
          onChange={handleFileChange}
          required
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
          {typeSinistreOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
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
          value={formData.montantAccord}
          onChange={handleChange}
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
          value={formData.ncourrier || "GF-0725-0001"}
          onChange={handleChange}
          required
          disabled
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="nsinistre"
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
          disabled
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
        <input
          type="file"
          className="form-control"
          name="pieceJointe"
          onChange={handleFileChange}
          required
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
          {typeSinistreOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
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
          value={formData.montantAccord}
          onChange={handleChange}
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
          value={formData.ncourrier || "GF-0725-0001"}
          onChange={handleChange}
          required
          disabled
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Numéro sinistre <span className="text-danger">*</span></label>
        <input
          type="text"
          className="form-control"
          name="nsinistre"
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
          disabled
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Pièce jointe <span className="text-danger">*</span></label>
        <input
          type="file"
          className="form-control"
          name="pieceJointe"
          onChange={handleFileChange}
          required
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
          {typeSinistreOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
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
          value={formData.montantAccord}
          onChange={handleChange}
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
      default:
        return null;
    }
  };

  return (
    <div
      className="modal fade"
      id={`${targetButton}`}
      tabIndex="-1"
      aria-labelledby={`${targetButton}ModalLabel`}
      aria-hidden="true"
    >
      <div className="modal-dialog modal-xl">
        <div className="modal-content">
          <form onSubmit={handleSubmit}>
            <div className="modal-header bg-primary text-white">
              <h1 className="modal-title fs-5 fw-bold" id="addelementModalLabel">
                Nouveau courrier
              </h1>
              <button
                type="button"
                className="btn-close"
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

              {renderForm()}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                <i className="bi bi-x-lg me-2"></i>
                Fermer
              </button>
              <button type="submit" className="btn btn-primary">
                <i className="bi bi-check-circle me-2"></i>
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCourrierModal;