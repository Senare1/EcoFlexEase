import React, { useMemo, useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import Select from "react-select"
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

  // Données fictives pour le tableau
  const tableData = [
    {
      id: 1,
      codeIntermediaire: "INT001|",
      numeroPolice: "2023-000011188337",
      codeRisque: "RISK001",
      typeVehicule: "Voiture",
      premiereCirculation: "01/01/2020",
      marque: "Toyota",
      immatriculation: "AB-123-CD",
    },
    {
      id: 2,
      codeIntermediaire: "INT002",
      numeroPolice: "2025-0000118374337",
      codeRisque: "RISK002",
      typeVehicule: "Camion",
      premiereCirculation: "15/06/2019",
      marque: "Ford",
      immatriculation: "EF-456-GH",
    },
    {
      id: 3,
      codeIntermediaire: "INT003",
      numeroPolice: "2024-000011093337",
      codeRisque: "RISK003",
      typeVehicule: "Moto",
      premiereCirculation: "30/11/2021",
      marque: "Honda",
      immatriculation: "IJ-789-KL",
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleRowSelect = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Données du formulaire:", formData);
    console.log("Lignes sélectionnées:", selectedRows);
  };
  //Récupération des infos de l'utilisateur
  const { userInfo } = useAuth();

  const { numPoliceOptions } = useMemo(() => {
    const uniqueNumPolices = [...new Set(userInfo.polices.map(a => a.NUMEPOLI))];
    return {
      numPoliceOptions: uniqueNumPolices.map(num => ({ value: num, label: num })),
    };
  }, []);



  return (
    <div
      className="modal fade"
      id={`${targetButton}`}
      tabIndex="-1"
      role="dialog"
      aria-labelledby={`${targetButton}ModalLabel`}
      aria-hidden="true"
    >
      <div className="modal-dialog modal-xl" role="document">
        {" "}
        {/* Changé en modal-xl pour plus d'espace */}
        <div className="modal-content">
          <form onSubmit={handleSubmit}>
            <div className="modal-header">
              <h5 className="modal-title" id="addelementModalLabel">
                Nouvelle demande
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
              {/* Boutons de sélection */}
              <div className="row mb-4">
                <div className=" d-flex justify-content-between">
                  <button
                    type="button"
                    className={`btn mx-2 ${
                      activeForm === "incorporation"
                        ? "btn-primary"
                        : "btn-light"
                    }`}
                    onClick={() => setActiveForm("incorporation")}
                  >
                    Incorporation
                  </button>
                  <button
                    type="button"
                    className={`btn mx-2 ${
                      activeForm === "retrait"
                        ? "btn-primary"
                        : "btn-light"
                    }`}
                    onClick={() => setActiveForm("retrait")}
                  >
                    Retrait
                  </button>
                  <button
                    type="button"
                    className={`btn mx-2 ${
                      activeForm === "renouvellement"
                        ? "btn-primary"
                        : "btn-light"
                    }`}
                    onClick={() => setActiveForm("renouvellement")}
                  >
                    Renouvellement
                  </button>
                </div>
              </div>

              {/* Formulaire Incorporation/Retrait */}
              {activeForm === "incorporation" && (
                <>
                  <div className="row g-3 mb-4">
            <div className="col-12 col-md-6 col-lg-4 py-1">
              <label className="control-label">Numéro police</label>
              <Select
                options={numPoliceOptions}
                placeholder="-- Sélectionner --"
                value={formData.npolice}
                isClearable
                onChange={handleChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>
                  </div>

                  {/* Tableau ajouté */}
                  <div className="table-responsive mt-4">
                    {/* Conteneur flex pour aligner le champ de recherche à droite */}
                    <div className="d-flex justify-content-end mb-3">
                      <div className="input-group" style={{ width: "300px" }}>
                        <input
                          className="form-control"
                          type="search"
                          placeholder="Rechercher..."
                          aria-label="Rechercher"
                        />
                       
                      </div>
                    </div>

                    <table className="table table-bordered table-hover">
                      <thead className="table-light thead-dark">
                        <tr>
                          <th>Sélection</th>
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
                        {tableData.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <input
                                type="checkbox"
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
                   <div className="d-flex justify-content-end">
                        <button type="button" className="btn btn-light d-flex justify-content-end">
                          Resumé
                        </button>
                      </div>
                </>
              )}
              {/* Formulaire Incorporation/Retrait */}
              {activeForm === "retrait" && (
                <>
                  <div className="row g-3 mb-4">
            <div className="col-12 col-md-6 col-lg-4 py-1">
              <label className="control-label">Numéro police</label>
              <Select
                options={numPoliceOptions}
                placeholder="-- Sélectionner --"
                value={formData.npolice}
                isClearable
                onChange={handleChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>
                  </div>
                  {/* Tableau ajouté */}
                  <div className="table-responsive mt-4">
                    {/* Conteneur flex pour aligner le champ de recherche à droite */}
                    <div className="d-flex justify-content-end mb-3">
                      <div className="input-group" style={{ width: "300px" }}>
                        <input
                          className="form-control"
                          type="search"
                          placeholder="Rechercher..."
                          aria-label="Rechercher"
                        />
                       
                      </div>
                    </div>

                    <table className="table table-bordered table-hover">
                      <thead className="table-light thead-dark">
                        <tr>
                          <th>Sélection</th>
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
                        {tableData.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <input
                                type="checkbox"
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
                   <div className="d-flex justify-content-end">
                        <button type="button" className="btn btn-light d-flex justify-content-end">
                          Resumé
                        </button>
                      </div>
                </>
              )}

              {/* Formulaire Renouvellement (inchangé) */}
              {activeForm === "renouvellement" && (
                <>
                  <div className="row g-3 mb-4">
            <div className="col-12 col-md-6 col-lg-4 py-1">
              <label className="control-label">Numéro police</label>
              <Select
                options={numPoliceOptions}
                placeholder="-- Sélectionner --"
                value={formData.npolice}
                isClearable
                onChange={handleChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>

                  </div>
                  <div className="mt-4">
                    {/* Conteneur flex pour aligner le champ de recherche à droite */}

                    {/* Conteneur des deux tableaux côte à côte */}
                    <div className="row">
                      {/* Premier tableau */}
                      <div className="col-md-6">
                        <h6 className=" mb-3">
                          Sélectionner les véhicules à incorporer
                        </h6>
                        <div className="d-flex justify-content-end mb-3">
                          <div
                            className="input-group"
                            style={{ width: "200px" }}
                           
                          >
                            <input
                              className="form-control"
                              type="search"
                              placeholder="Rechercher..."
                              aria-label="Rechercher"
                            />
                           
                          </div>
                        </div>
                        <table className="table table-bordered table-hover">
                          <thead className="table-light thead-dark">
                            <tr>
                              <th>Sélection</th>
                              <th>Immatr. | Mise en circ. | Marque | Genre</th>
                            </tr>
                          </thead>
                          <tbody>
                            {tableData.slice(0, 4).map((item) => (
                              <tr key={`table1-${item.id}`}>
                                <td>
                                  <input
                                    type="checkbox"
                                    checked={selectedRows.includes(item.id)}
                                    onChange={() => handleRowSelect(item.id)}
                                  />
                                </td>
                                <td>{item.codeIntermediaire}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {/* Deuxième tableau */}
                      <div className="col-md-6">
                        <h6 className="mb-3">
                          Déchocher les véhicules à retirer
                        </h6>
                        <div className="d-flex justify-content-end mb-3 ">
                          <div
                            className="input-group"
                            style={{ width: "200px" }}
                          >
                            <input
                              className="form-control"
                              type="search"
                              placeholder="Rechercher..."
                              aria-label="Rechercher"
                            
                              
                            />
                         
                          </div>
                        </div>
                        <table className="table table-bordered table-hover">
                          <thead className="table-light thead-dark">
                            <tr>
                              <th>Sélection</th>
                              <th>Immatr. | Mise en circ. | Marque | Genre</th>
                            </tr>
                          </thead>
                          <tbody>
                            {tableData.slice(0, 3).map((item) => (
                              <tr key={`table2-${item.id}`}>
                                <td>
                                  <input
                                    type="checkbox"
                                    checked={selectedRows.includes(item.id) || "checked"}
                                    onChange={() => handleRowSelect(item.id)}
                                  />
                                </td>
                                <td>{`${item.immatriculation} | ${item.premiereCirculation} | ${item.marque} | ${item.typeVehicule}`}</td>
                              
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex justify-content-end">
                        <button type="button" className="btn btn-light d-flex justify-content-end">
                          Verifier
                        </button>
                      </div>
                </>
              )}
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

export default AddDemandeModal;
