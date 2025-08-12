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
    { value: "pvconstat", label: "PV constat" },
    { value: "accordsreglement", label: "Accords de règlements" },
    { value: "nonaccordsreglement", label: "Non accords de règlements" },
    { value: "devisfactture", label: "Devis/Factures proforma" },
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
          value={formData.emetteur || "CMPTTP BURKINA"}
          onChange={handleChange}
          required
          disabled
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Type sinistre <span className="text-danger">*</span></label>
        <select
          className="form-control"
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
          className="form-control"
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
          className="form-control"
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
          className="form-control"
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
          className="form-control"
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
          className="form-control"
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
          className="form-control"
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
          className="form-control"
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
      role="dialog"
      aria-labelledby={`${targetButton}ModalLabel`}
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg" role="document">
        <div className="modal-content">
          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title" id="addelementModalLabel">
                Nouveau courrier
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
  <div className="form-group row mb-4">  {/* form-group row pour alignement horizontal */}
    <label className="col-md-3 col-form-label">Type de courrier <span className="text-danger">*</span></label>
    <div className="col-md-9">
      <select
        className="form-control"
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
                data-dismiss="modal"
              >
                Fermer
              </button>
              <button type="submit" className="btn btn-primary">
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