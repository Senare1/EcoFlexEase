import React, { useMemo, useState } from "react";
import Select from "react-select";
import '../.././../assets/css/demande.css';

const AddDemandeModal = ({ targetButton }) => {
  const [formData, setFormData] = useState({
    ncourrier: "",
    typecourrier: "",
    naturecourier: "",
    npolice: "",
    nsinistre: "",
    immatriculation: "",
    objet: "",
    nchrono: "",
    envoyerpar: "",
  });

  const [activeForm, setActiveForm] = useState("incorporation");
  const [selectedRows, setSelectedRows] = useState([]);
  const numPoliceOptions = [];
  // const { userInfo } = useAuth();

  const tableData = [
    {
      id: 1,
      codeIntermediaire: "INT001",
      numeroPolice: "2023-000011188337",
      codeRisque: "RISK001",
      typeVehicule: "Voiture",
      premiereCirculation: "01/01/2020",
      marque: "Toyota",
      immatriculation: "AB-123-CD",
    },
    // ... autres données
  ];

  // const { numPoliceOptions } = useMemo(() => {
  //   const uniqueNumPolices = [...new Set(userInfo.polices.map(a => a.NUMEPOLI))];
  //   return {
  //     numPoliceOptions: uniqueNumPolices.map(num => ({ value: num, label: num })),
  //   };
  // }, [userInfo.polices]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRowSelect = (id) => {
    setSelectedRows(prev =>
      prev.includes(id) ? prev.filter(rowId => rowId !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Données:", { formData, selectedRows });
  };

  return (
    <div className="modal fade" id={targetButton} tabIndex="-1" aria-labelledby={`${targetButton}Label`} aria-hidden="true">
      <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content border-0 shadow-lg">
          <form onSubmit={handleSubmit}>
            {/* Header */}
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title fs-5 fw-bold" id={`${targetButton}Label`}>
                Nouvelle demande
              </h5>
              <button 
                type="button" 
                className="btn-close btn-close-white" 
                data-bs-dismiss="modal" 
                aria-label="Close"
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body p-4">
              {/* Onglets */}
              <div className="mb-4">
                <div className="d-flex border-bottom">
                  {["incorporation", "retrait", "renouvellement"].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={`btn btn-tab ${activeForm === tab ? 'active' : ''}`}
                      onClick={() => setActiveForm(tab)}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              {/* Contenu des onglets */}
              <div className="tab-content">
                {/* Incorporation/Retrait */}
                {(activeForm === "incorporation" || activeForm === "retrait") && (
                  <div className="tab-pane show active">
                    <div className="row g-1 mb-1">
                      <div className="col-12 col-md-6 col-lg-4">
                        <label className="form-label fw-semibold">Numéro police</label>
                        <Select
                          name="npolice"
                          options={numPoliceOptions}
                          placeholder="-- Sélectionner --"
                          value={numPoliceOptions.find(opt => opt.value === formData.npolice)}
                          onChange={(selected) => 
                            setFormData({...formData, npolice: selected?.value || ""})
                          }
                          classNamePrefix="react-select"
                          noOptionsMessage={() => "Aucune option disponible"}
                        />
                      </div>
                    </div>

                    {/* Tableau */}
                    <div className="card border-0 shadow-sm">
                      <div className="card-header bg-white border-0 d-flex justify-content-end">
                        <div className="input-group" style={{ width: "300px" }}>
                          <input
                            className="form-control border-end-0"
                            type="search"
                            placeholder="Rechercher..."
                          />
                          <span className="input-group-text bg-white">
                            <i className="bi bi-search"></i>
                          </span>
                        </div>
                      </div>
                      
                      <div className="table-responsive">
                        <table className="table table-hover align-middle">
                          <thead className="table-light">
                            <tr>
                              <th width="50">#</th>
                              <th>Code intermédiaire</th>
                              <th>Nº police</th>
                              <th>Code risque</th>
                              <th>Type véhicule</th>
                              <th>1ère circulation</th>
                              <th>Marque</th>
                              <th>Immatriculation</th>
                            </tr>
                          </thead>
                          <tbody>
                            {tableData.map(item => (
                              <tr key={item.id}>
                                <td>
                                  <input
                                    type="checkbox"
                                    className="form-check-input"
                                    checked={selectedRows.includes(item.id)}
                                    onChange={() => handleRowSelect(item.id)}
                                  />
                                </td>
                                <td>{item.codeIntermediaire}</td>
                                <td>{item.numeroPolice}</td>
                                <td>{item.codeRisque}</td>
                                <td>{item.typeVehicule}</td>
                                <td>{item.premiereCirculation}</td>
                                <td>{item.marque}</td>
                                <td>{item.immatriculation}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    
                    <div className="d-flex justify-content-end mt-1">
                      <button type="button" className="btn btn-outline-primary">
                        <i className="bi bi-file-text me-2"></i>
                        Résumé
                      </button>
                    </div>
                  </div>
                )}

                {/* Renouvellement */}
                {activeForm === "renouvellement" && (
                  <div className="tab-pane show active">
                    <div className="row g-1 mb-1">
                      <div className="col-12 col-md-6 col-lg-4">
                        <label className="form-label fw-semibold">Numéro police</label>
                        <Select
                          name="npolice"
                          options={numPoliceOptions}
                          placeholder="-- Sélectionner --"
                          value={numPoliceOptions.find(opt => opt.value === formData.npolice)}
                          onChange={(selected) => 
                            setFormData({...formData, npolice: selected?.value || ""})
                          }
                          classNamePrefix="react-select"
                          noOptionsMessage={() => "Aucune option disponible"}
                        />
                      </div>
                    </div>

                    <div className="row g-1">
                      {/* Tableau 1 */}
                      <div className="col-md-6">
                        <div className="card border-0 shadow-sm h-100">
                          <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
                            <h6 className="mb-0 fw-semibold">Véhicules à incorporer</h6>
                            <div className="input-group" style={{ width: "200px" }}>
                              <input 
                                className="form-control" 
                                type="search" 
                                placeholder="Rechercher..." 
                              />
                            </div>
                          </div>
                          
                          <div className="table-responsive">
                            <table className="table table-hover">
                              <thead className="table-light">
                                <tr>
                                  <th>#</th>
                                  <th>Détails véhicule</th>
                                </tr>
                              </thead>
                              <tbody>
                                {tableData.slice(0, 4).map(item => (
                                  <tr key={`inc-${item.id}`}>
                                    <td>
                                      <input
                                        type="checkbox"
                                        className="form-check-input"
                                        checked={selectedRows.includes(item.id)}
                                        onChange={() => handleRowSelect(item.id)}
                                      />
                                    </td>
                                    <td>
                                      {item.immatriculation} | {item.premiereCirculation}
                                      {item.marque} | {item.typeVehicule}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>

                      {/* Tableau 2 */}
                      <div className="col-md-6">
                        <div className="card border-0 shadow-sm h-100">
                          <div className="card-header bg-white border-0 d-flex justify-content-between align-items-center">
                            <h6 className="mb-0 fw-semibold">Véhicules à retirer</h6>
                            <div className="input-group" style={{ width: "200px" }}>
                              <input 
                                className="form-control" 
                                type="search" 
                                placeholder="Rechercher..." 
                              />
                            </div>
                          </div>
                          
                          <div className="table-responsive">
                            <table className="table table-hover">
                              <thead className="table-light">
                                <tr>
                                  <th>#</th>
                                  <th>Détails véhicule</th>
                                </tr>
                              </thead>
                              <tbody>
                                {tableData.slice(0, 3).map(item => (
                                  <tr key={`ret-${item.id}`}>
                                    <td>
                                      <input
                                        type="checkbox"
                                        className="form-check-input"
                                        checked={selectedRows.includes(item.id)}
                                        onChange={() => handleRowSelect(item.id)}
                                      />
                                    </td>
                                    <td>
                                      {item.immatriculation} | {item.premiereCirculation}
                                      {item.marque} | {item.typeVehicule}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="d-flex justify-content-end mt-1">
                      <button type="button" className="btn btn-outline-primary">
                        <i className="bi bi-check-circle me-2"></i>
                        Vérifier
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="modal-footer bg-light">
              <button 
                type="button" 
                className="btn btn-outline-secondary" 
                data-bs-dismiss="modal"
              >
                <i className="bi bi-x-lg me-2"></i>
                Fermer
              </button>
              <button type="submit" className="btn btn-primary">
                <i className="bi bi-save me-2"></i>
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default AddDemandeModal;