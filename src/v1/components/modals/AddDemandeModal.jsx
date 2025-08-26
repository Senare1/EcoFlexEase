import React, { useMemo, useState, useCallback } from "react";
import Select from "react-select";
// import '../../../assets/css/demande.css';
import Swal from "sweetalert2";
import { useAuth } from "../contexts/AuthContext";
import MultipleSelectData from "../layout/MultipleSelectData";
import useStore from "../../pages/assurés/stores/useStore";
import showSuccessToast from "../ui/showSuccessToast";
import './../../../assets/css/demande.css'

const AddDemandeModal = ({ targetButton, selectedNature = "incorporation" }) => {
  const [formData, setFormData] = useState({
    naturecourrier: "",
    numPolice: "",
    selectedVehicules: {
      retirable: [],
      incorporable: [],
      incorporableOrRetirable: []
    }
  });

  const handleClose = () => {
    setFormData({
    naturecourrier: "",
    numPolice: "",
    selectedVehicules: {
      retirable: [],
      incorporable: [],
      incorporableOrRetirable: []
    }
  })
  }
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { vehiculesByPolice, fetchVehiculesByPolice, createDemande } = useStore();
  const [activeForm, setActiveForm] = useState(selectedNature);
  const [selectedRows, setSelectedRows] = useState({
    retirable: [],
    incorporable: [],
    incorporableOrRetirable: []
  });
  const { userInfo } = useAuth();
  const [showSummary, setShowSummary] = useState(false);

  // Données statiques pour les tests
  const tableData = useMemo(() => [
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
      id: 2,
      codeIntermediaire: "INT001",
      numeroPolice: "2023-000011188337",
      codeRisque: "RISK001",
      typeVehicule: "Voiture",
      premiereCirculation: "01/01/2020",
      marque: "Toyota",
      immatriculation: "AB-123-CD",
    },
  ], []);

  const label = "Détails véhicule";
  const elementKeys = ["immatriculation", "premiereCirculation", "marque", "typeVehicule"];

  const columnIncorporation = [
    "Code intermédiaire",
    "Nº police",
    "Code risque",
    "Type véhicule",
    "1ère circulation",
    "Marque",
    "Immatriculation"
  ];

  const elementKeysIncorporation = [
    "codeIntermediaire",
    "numeroPolice",
    "codeRisque",
    "typeVehicule",
    "premiereCirculation",
    "marque",
    "immatriculation"
  ];

  // Options pour le sélecteur de police
  const numPoliceOptions = useMemo(() => {
    if (!userInfo?.polices) return [];
    const uniqueNumPolices = [...new Set(userInfo.polices.map(a => a.NUMEPOLI))];
    return uniqueNumPolices.map(num => ({ value: num, label: num }));
  }, [userInfo?.polices]);

  // Gestionnaire de sélection de police
  const handlePolice = useCallback(async (selectedOption) => {
    const numPolice = selectedOption?.value || "";
    setFormData(prev => ({ ...prev, numPolice }));
    
    if (numPolice) {
      await fetchVehiculesByPolice(numPolice);
    }
  }, [fetchVehiculesByPolice]);

  // Handlers de sélection
  const handleRowSelectIncorporableOrRetirable = useCallback((selectedItems) => {
    setSelectedRows(prev => ({
      ...prev,
      incorporableOrRetirable: selectedItems
    }));
    setFormData(prev => ({
      ...prev,
      selectedVehicules: {
        ...prev.selectedVehicules,
        incorporableOrRetirable: selectedItems
      }
    }));
  }, []);

  const handleRowSelectRenouvelableIncorporable = useCallback((selectedItems) => {
    setSelectedRows(prev => ({
      ...prev,
      incorporable: selectedItems
    }));
    setFormData(prev => ({
      ...prev,
      selectedVehicules: {
        ...prev.selectedVehicules,
        incorporable: selectedItems
      }
    }));
  }, []);

  const handleRowSelectRenouvelableRetirable = useCallback((selectedItems) => {
    setSelectedRows(prev => ({
      ...prev,
      retirable: selectedItems
    }));
    setFormData(prev => ({
      ...prev,
      selectedVehicules: {
        ...prev.selectedVehicules,
        retirable: selectedItems
      }
    }));
  }, []);

  // Vérifier si au moins un véhicule est sélectionné
  const hasSelectedVehicles = useCallback(() => {
    if (activeForm === "renouvellement") {
      return selectedRows.incorporable.length > 0 || selectedRows.retirable.length > 0;
    } else {
      return selectedRows.incorporableOrRetirable.length > 0;
    }
  }, [activeForm, selectedRows]);

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!hasSelectedVehicles()) {
      Swal.fire({
        icon: 'warning',
        title: 'Sélection requise',
        text: 'Veuillez sélectionner au moins un véhicule avant de soumettre.',
      });
      return;
    }
    
    setIsSubmitting(true);
    try {
      const response = await createDemande({
        ...formData,
        naturecourrier: activeForm
      });
      
      if (response) {
        showSuccessToast({
          title: 'Déclaration soumise avec succès!',
          timer: 3000
        });
        document.getElementById('closeModal').click();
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

  // Afficher le résumé des sélections
  const handleShowSummary = () => {
    if (!hasSelectedVehicles()) {
      Swal.fire({
        icon: 'info',
        title: 'Aucune sélection',
        text: 'Veuillez sélectionner au moins un véhicule pour voir le résumé.',
      });
      return;
    }
    setShowSummary(!showSummary);
  };

  // Données à afficher selon le type de formulaire
  const getDataToDisplay = () => {
    if (activeForm === "renouvellement") {
      return {
        incorporable: vehiculesByPolice?.renouvellable?.incorporable || tableData,
        retirable: vehiculesByPolice?.renouvellable?.retirable || tableData
      };
    } else {
      return vehiculesByPolice?.incorporableOrRetirable || tableData;
    }
  };

  return (
    <div 
      className="modal fade" 
      id={targetButton} 
      tabIndex={-1} 
      aria-labelledby={`${targetButton}Label`} 
      aria-hidden="true">
        <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content border-0 shadow-lg">
            {/* Header */}
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title fs-5 fw-bold" id={`${targetButton}Label`}>
                Nouvelle demande
              </h5>
              <button 
                id="closeModal"
                type="button" 
                className="btn-close btn-close-white" 
                data-bs-dismiss="modal" 
                aria-label="Close"
                onClick={handleClose}
              ></button>
            </div>
            {/* Body */}
            <div className="modal-body p-4">
              {/* Onglets */}
              <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <div className="d-flex border-bottom">
                  {["incorporation", "retrait", "renouvellement"].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={`btn btn-tab ${activeForm === tab ? 'active' : ''}`}
                      onClick={() => {
                        setActiveForm(tab);
                        setSelectedRows({
                          retirable: [],
                          incorporable: [],
                          incorporableOrRetirable: []
                        });
                        setShowSummary(false);
                      }}
                    >
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Résumé pour renouvellement */}
              {showSummary && activeForm === "renouvellement" && (
                <div className="card border-info mb-3">
                  <div className="card-header bg-info text-white fw-bold">
                    Résumé des véhicules sélectionnés
                  </div>
                  <div className="card-body">
                    {selectedRows.incorporable.length > 0 && (
                      <>
                        <h6 className="text-center border p-2">Véhicules à incorporer</h6>
                        <ul className="list-group mb-3">
                          {selectedRows.incorporable.map(vehicule => (
                            <li key={vehicule.id} className="list-group-item">
                              {vehicule.immatriculation} - {vehicule.marque} ({vehicule.typeVehicule})
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                    {selectedRows.retirable.length > 0 && (
                      <>
                        <h6 className="text-center border p-2">Véhicules à retirer</h6>
                        <ul className="list-group">
                          {selectedRows.retirable.map(vehicule => (
                            <li key={vehicule.id} className="list-group-item">
                              {vehicule.immatriculation} - {vehicule.marque} ({vehicule.typeVehicule})
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* Résumé pour incorporation/retrait */}
              {showSummary && (activeForm === "incorporation" || activeForm === "retrait") && (
                <div className="card border-info mb-3">
                  <div className="card-header bg-info text-white fw-bold">
                    Résumé des véhicules sélectionnés
                  </div>
                  <div className="card-body">
                    <ul className="list-group">
                      {selectedRows.incorporableOrRetirable.map(vehicule => (
                        <li key={vehicule.id} className="list-group-item">
                          {vehicule.immatriculation} - {vehicule.marque} ({vehicule.typeVehicule})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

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
                        onSelectedElements={handleRowSelectIncorporableOrRetirable}
                        columns={columnIncorporation}
                        elementKeys={elementKeysIncorporation}
                        rows={getDataToDisplay()}
                        selectedRows={selectedRows.incorporableOrRetirable}
                      />
                    </div>
                    
                    <div className="d-flex justify-content-end mt-3">
                      <button 
                        type="button" 
                        className="btn btn-outline-primary"
                        onClick={handleShowSummary}
                      >
                        <i className="bi bi-file-text me-2"></i>
                        {showSummary ? "Masquer le résumé" : "Résumé"}
                      </button>
                    </div>
                  </div>
                )}

                {/* Renouvellement */}
                {activeForm === "renouvellement" && (
                  <div className="tab-pane show active">
                    <div className="row g-1 mb-3">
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
                      {/* Tableau 1 - Véhicules à incorporer */}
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
                            onSelectedElements={handleRowSelectRenouvelableIncorporable}
                            rows={getDataToDisplay().incorporable}
                            label={label}
                            elementKeys={elementKeys}
                            selectedRows={selectedRows.incorporable}
                          />
                        </div>
                      </div>

                      {/* Tableau 2 - Véhicules à retirer */}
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
                            onSelectedElements={handleRowSelectRenouvelableRetirable}
                            rows={getDataToDisplay().retirable}
                            label={label}
                            elementKeys={elementKeys}
                            selectedRows={selectedRows.retirable}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="d-flex justify-content-end mt-3">
                      <button 
                        type="button" 
                        className="btn btn-outline-primary"
                        onClick={handleShowSummary}
                      >
                        <i className="bi bi-check-circle me-2"></i>
                        {showSummary ? "Masquer le résumé" : "Vérifier"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </form>
            </div>
                    {/* Footer */}
        <div className="modal-footer bg-light">
          <button 
            type="button" 
            className="btn btn-outline-secondary" 
            data-bs-dismiss="modal"
            onClick={handleClose}
          >
            <i className="bi bi-x-lg me-2"></i>
            Fermer
          </button>
          <button 
            type="submit" 
            form="formGlobal"
            className="btn btn-primary"
            disabled={isSubmitting || !hasSelectedVehicles()}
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
  );
};

export default AddDemandeModal;