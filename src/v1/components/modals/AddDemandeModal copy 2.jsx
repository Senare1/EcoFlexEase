import React, { useEffect, useMemo, useState } from "react";
import Select from "react-select";
import '../.././../assets/css/demande.css';
import { useAuth } from "../contexts/AuthContext";
import MultipleSelectData from "../layout/MultipleSelectData";
import useStore from "../../pages/assurés/stores/useStore";
import showSuccessToast from "../ui/showSuccessToast";
import Swal from "sweetalert2";

const AddDemandeModal = ({ targetButton ,selectedNature="incorporation"}) => {
  const [formData, setFormData] = useState({
    naturecourrier: "",
    numPolice: "",
    selectedVehiculeRenouvelables: [],
    selectedVehiculeRetirables: [],
    selectedVehiculeIncoporables: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {vehiculesByPolice,fetchVehiculesByPolice,createDemande} = useStore()

  const [activeForm, setActiveForm] = useState(selectedNature);
  const [selectedRows, setSelectedRows] = useState([]);
  const { userInfo } = useAuth();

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
    {
      id: 3,
      codeIntermediaire: "INT001",
      numeroPolice: "2023-000011188337",
      codeRisque: "RISK001",
      typeVehicule: "Voiture",
      premiereCirculation: "01/01/2020",
      marque: "Toyota",
      immatriculation: "AB-123-CD",
    },
    {
      id: 2,
      codeIntermediaire: "INT001",
      numeroPolice: "2023-000011188337",
      codeRisque: "RISK001",
      typeVehicule: "Voiture",
      premiereCirculation: "01/01/2020",
      marque: "Toyota",
      immatriculation: "AB-123-CD",
    },
    {
      id: 4,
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

  const columns = ["Détails véhicule"]
  const elementKeys = ["immatriculation","premiereCirculation","marque","typeVehicule"]

  const { numPoliceOptions } = useMemo(() => {
    const uniqueNumPolices = [...new Set(userInfo?.polices.map(a => a.NUMEPOLI))];
    return {
      numPoliceOptions: uniqueNumPolices.map(num => ({ value: num, label: num })),
    };
  }, [userInfo?.polices]);



  const columnIncorporation = [
    "Code intermédiaire",
    "Nº police",
    "Code risque",
    "Type véhicule",
    "1ère circulation",
    "Marque",
    "Immatriculation"
  ]

  const elementKeysIncorporation = [
    "codeIntermediaire",
    "numeroPolice",
    "codeRisque",
    "typeVehicule",
    "premiereCirculation",
    "marque",
    "immatriculation"
  ]

  const handleRowSelect = (selected) => {
    setSelectedRows(prev =>
      prev.includes(selected.id) ? prev.filter(rowId => rowId !== selected.id) : [...prev, selected.id]
    );
  };

  const handlePolice = async (e) => {
    setFormData({...formData, numPolice: e?.value || ""})
  }

  useEffect(() => {
    fetchVehiculesByPolice(formData.numPolice);
  },[formData.numPolice])


    const handleSubmit = async (e) => {
      e.preventDefault();      
      try {
        const response = await createDemande(formData);
        console.log("data",formData)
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
                          name="numPolice"
                          options={numPoliceOptions}
                          placeholder="-- Sélectionner --"
                          value={numPoliceOptions.find(opt => opt.value === formData.numPolice)}
                         onChange={handlePolice}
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
                      
                      <MultipleSelectData
                        onSelectedElements={handleRowSelect}
                        columns={columnIncorporation}
                        elementKeys={elementKeysIncorporation}
                        rows={vehiculesByPolice.incorporableOrRetirable || tableData}
                      />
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
                    <div className="row g-1 mb-2">
                      <div className="col-12 col-md-6 col-lg-4">
                        <label className="form-label fw-semibold">Numéro police</label>
                        <Select
                          name="numPolice"
                          options={numPoliceOptions}
                          placeholder="-- Sélectionner --"
                          value={numPoliceOptions.find(opt => opt.value === formData.numPolice)}
                         onChange={handlePolice}
                          classNamePrefix="react-select"
                          noOptionsMessage={() => "Aucune option disponible"}
                        />
                      </div>
                    </div>

                    <div className="row g-3">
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
                              <span className="input-group-text bg-white border-start-0">
                                <i className="bi bi-search"></i>
                              </span>
                            </div>
                          </div>

                          <MultipleSelectData
                            onSelectedElements={handleRowSelect}
                            rows={vehiculesByPolice?.renouvellable?.incorporable || tableData}
                            label={columns}
                            elementKeys={elementKeys}
                          />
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
                              <span className="input-group-text bg-white border-start-0">
                                <i className="bi bi-search"></i>
                              </span>
                            </div>
                          </div>

                          <MultipleSelectData
                            onSelectedElements={handleRowSelect}
                            rows={vehiculesByPolice?.renouvellable?.retirable || tableData}
                            label={columns}
                            elementKeys={elementKeys}
                          />
                        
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
              <button type="submit" 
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
export default AddDemandeModal;