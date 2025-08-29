import React, { useMemo, useState, useCallback, useEffect } from "react";
import Select from "react-select";
import Swal from "sweetalert2";
import { useAuth } from "../contexts/AuthContext";
import MultipleSelectData from "../layout/MultipleSelectData";
import useStore from "../../pages/assurés/stores/useStore";
import showSuccessToast from "../ui/showSuccessToast";
import './../../../assets/css/demande.css'

// Nouveau composant de prévisualisation
const PreviewSelection = ({
  title,
  data = {},
  columnLabels = [],
  elementKeys = [],
  onBack,
  onConfirm
}) => {
  const hasRetirable = data?.retirable && data.retirable.length > 0;
  const hasIncorporable = data?.incorporable && data.incorporable.length > 0;

  return (
    <div className="modal-content">
      {/* Header */}
      <div className="modal-header bg-primary text-white">
        <h5 className="modal-title fw-bold">
          {title}
        </h5>
        <button
          type="button"
          className="btn-close btn-close-white"
          onClick={onBack}
          aria-label="Close"
        />
      </div>

      {/* Body */}
      <div className="modal-body">
        <h4 className="text-center mb-4">Prévisualisation de vos sélections</h4>

        {!hasRetirable && !hasIncorporable ? (
          <div className="alert alert-info text-center">
            Aucun élément sélectionné
          </div>
        ) : (
          <div className="row">
            {hasIncorporable && (
              <div className="col-12 mb-4">
                <h5 className="text-primary mb-3">Véhicules à incorporer</h5>
                <div className="table-responsive">
                  <table className="table table-striped table-hover">
                    <thead className="table-light">
                      <tr>
                        {columnLabels.map((label, index) => (
                          <th key={index}>{label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {data.incorporable.map((item, index) => (
                        <tr key={index}>
                          {elementKeys.map((key, keyIndex) => (
                            <td key={keyIndex}>{item[key] || '-'}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            
            {hasRetirable && (
              <div className="col-12">
                <h5 className="text-primary mb-3">Véhicules à retirer</h5>
                <div className="table-responsive">
                  <table className="table table-striped table-hover">
                    <thead className="table-light">
                      <tr>
                        {columnLabels.map((label, index) => (
                          <th key={index}>{label}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {data.retirable.map((item, index) => (
                        <tr key={index}>
                          {elementKeys.map((key, keyIndex) => (
                            <td key={keyIndex}>{item[key] || '-'}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="modal-footer bg-light">
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={onBack}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Retour
        </button>
        <button
          type="button"
          className="btn btn-primary"
          onClick={onConfirm}
          disabled={!hasRetirable && !hasIncorporable}
        >
          <i className="bi bi-check-circle me-2"></i>
          Confirmer et envoyer
        </button>
      </div>
    </div>
  );
};

const AddDemandeRenouvelableModal = ({ targetButton }) => {
  const [formData, setFormData] = useState({
    naturecourrier: "",
    numPolice: "",
    selectedVehicules: {
      retirable: [],
      incorporable: []
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { vehiculesByPolice, fetchVehiculesByPolice, createDemande } = useStore();
  const { userInfo } = useAuth();
  const [showPreview, setShowPreview] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredData, setFilteredData] = useState([]);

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
      codeIntermediaire: "INT002",
      numeroPolice: "2023-000011188338",
      codeRisque: "RISK002",
      typeVehicule: "Moto",
      premiereCirculation: "01/01/2021",
      marque: "Honda",
      immatriculation: "EF-456-GH",
    },
  ], []);

  const data = vehiculesByPolice.length > 0 ? vehiculesByPolice : tableData;

  // Filtrer les données en fonction du terme de recherche
  useEffect(() => {
    if (!searchTerm) {
      setFilteredData(data);
      return;
    }

    const filtered = data.filter(item =>
      Object.values(item).some(value =>
        value && value.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    setFilteredData(filtered);
  }, [searchTerm, data]);

  // Réinitialiser les données lors de la fermeture du modal
  const handleClose = () => {
    setFormData({
      naturecourrier: "",
      numPolice: "",
      selectedVehicules: {
        retirable: [],
        incorporable: []
      },
    });
    setShowPreview(false);
    setSearchTerm("");
  }

  const label1 = "Liste des vehicules à retirer";
  const label2 = "Liste des vehicules à incorporer";

  const elementKeys = ["NUMEIMMA", "MARQVEHI", "TYPEVEHI"];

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
    "INTERMEDIAIRE1",
    "NUMEPOLI",
    "CODERISQ",
    "TYPEVEHI",
    "DATE_MEC",
    "MARQVEHI",
    "NUMEIMMA"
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
    setFormData(prev => ({ 
      ...prev, 
      numPolice: numPolice,
      selectedVehicules: {
        retirable: [],
        incorporable: []
      }
    }));

    if (numPolice) {
      await fetchVehiculesByPolice(numPolice);
    }
  }, [fetchVehiculesByPolice]);

  // Handlers de sélection des vehicules à incorporer
  const handleRowIncorporableSelect = useCallback((selectedItems) => {
    setFormData(prev => ({
      ...prev,
      selectedVehicules: {
        ...prev.selectedVehicules,
        incorporable: selectedItems
      }
    }));
  }, []);

  // Handlers de sélection des vehicules à retirer
  const handleRowRetirableSelect = useCallback((selectedItems) => {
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
    return formData.selectedVehicules.retirable.length > 0 || 
      formData.selectedVehicules.incorporable.length > 0;
  }, [formData.selectedVehicules]);

  // Afficher la prévisualisation
  const handleShowPreview = () => {
    setShowPreview(true);
  };

  // Revenir du mode prévisualisation
  const handleBackFromPreview = () => {
    setShowPreview(false);
  };

  // Gérer la recherche
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();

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
        naturecourrier: "retrait"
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

  return (
    <>
      <div
        className="modal fade"
        id={targetButton}
        tabIndex={-1}
        aria-labelledby={`${targetButton}Label`}
        aria-hidden="true">
        <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
          {
            showPreview ?
              <PreviewSelection
                title="Prévisualisation des éléments sélectionnés"
                data={formData.selectedVehicules}
                columnLabels={columnIncorporation}
                elementKeys={elementKeysIncorporation}
                onBack={handleBackFromPreview}
                onConfirm={handleSubmit}
              />
              :
              <div className="modal-content border-0 shadow-lg">
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title fs-5 fw-bold" id={`${targetButton}Label`}>
                    Nouveau renouvellement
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
                <div className="modal-body p-4">
                  <form id="formGlobal" onSubmit={handleSubmit}>
                    <div className="bg-white d-flex flex-wrap align-items-center justify-content-between mb-3">
                      <div className="mb-2 me-3" style={{ minWidth: "250px" }}>
                        <label className="form-label fw-semibold">Numéro police</label>
                        <Select
                          name="numPolice"
                          options={numPoliceOptions}
                          placeholder="-- Sélectionner --"
                          value={numPoliceOptions.find(opt => opt.value === formData.numPolice)}
                          onChange={handlePolice}
                          classNamePrefix="react-select"
                          noOptionsMessage={() => "Aucune option disponible"}
                          isClearable
                        />
                      </div>
                      <div className="input-group" style={{ width: "300px" }}>
                        <input
                          className="form-control border-end-0"
                          type="search"
                          placeholder="Rechercher..."
                          value={searchTerm}
                          onChange={handleSearch}
                        />
                        <span className="input-group-text bg-white">
                          <i className="bi bi-search"></i>
                        </span>
                      </div>
                    </div>

                    <div className="row g-3">
                      {/* Tableau 1 - Véhicules à incorporer */}
                      <div className="col-12 col-lg-6 col-xl-6">
                        <div className="card border-0 shadow-sm h-100">
                          <MultipleSelectData
                            onSelectedElements={handleRowIncorporableSelect}
                            rows={filteredData}
                            label={label2}
                            elementKeys={elementKeys}
                            selectedRows={formData.selectedVehicules.incorporable}
                          />
                        </div>
                      </div>

                      {/* Tableau 2 - Véhicules à retirer */}
                      <div className="col-12 col-lg-6 col-xl-6">
                        <div className="card border-0 shadow-sm h-100">
                          <MultipleSelectData
                            onSelectedElements={handleRowRetirableSelect}
                            rows={filteredData}
                            label={label1}
                            elementKeys={elementKeys}
                            selectedRows={formData.selectedVehicules.retirable}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="d-flex justify-content-end mt-3">
                      <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleShowPreview}
                        disabled={!hasSelectedVehicles()}
                      >
                        <i className="bi bi-file-text me-2"></i>
                        Prévisualiser
                      </button>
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
          }
        </div>
      </div>
    </>
  );
};

export default AddDemandeRenouvelableModal;