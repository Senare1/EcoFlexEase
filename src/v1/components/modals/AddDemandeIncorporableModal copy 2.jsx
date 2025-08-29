import React, { useMemo, useState, useCallback } from "react";
import Select from "react-select";
import Swal from "sweetalert2";
import { useAuth } from "../contexts/AuthContext";
import MultipleSelectData from "../layout/MultipleSelectData";
import useStore from "../../pages/assurés/stores/useStore";
import showSuccessToast from "../ui/showSuccessToast";
import './../../../assets/css/demande.css'
import PreviewModal from "../layout/PreviewModal";

const AddDemandeIncorporableModal = ({ targetButton }) => {
  const [formData, setFormData] = useState({
    naturecourrier: "",
    numPolice: "",
    selectedVehicules: []
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);
  const [showSummary, setShowSummary] = useState(false);

  const { vehiculesByPolice, fetchVehiculesByPolice, createDemande } = useStore();
  const { userInfo } = useAuth();

  // Données de test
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

  // Reset modal
  const handleClose = () => {
    setFormData({
      naturecourrier: "",
      numPolice: "",
      selectedVehicules: [],
    });
    setSelectedRows([]);
    setShowSummary(false);
  };

  // Options police
  const numPoliceOptions = useMemo(() => {
    if (!userInfo?.polices) return [];
    const uniqueNumPolices = [...new Set(userInfo.polices.map(a => a.NUMEPOLI))];
    return uniqueNumPolices.map(num => ({ value: num, label: num }));
  }, [userInfo?.polices]);

  // Sélection police
  const handlePolice = useCallback(async (selectedOption) => {
    const numPolice = selectedOption?.value || "";
    setFormData(prev => ({ ...prev, numPolice }));

    if (numPolice) {
      await fetchVehiculesByPolice(numPolice);
    }
  }, [fetchVehiculesByPolice]);

  // Sélection des véhicules
  const handleRowSelect = useCallback((items) => {
    setSelectedRows(items);
    setFormData(prev => ({ ...prev, selectedVehicules: items }));
  }, []);

  const hasSelectedVehicles = selectedRows.length > 0;

  // Soumission
  const handleSubmit = async () => {
    if (!hasSelectedVehicles) {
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
        aria-hidden="true"
      >
        <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content border-0 shadow-lg">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title fw-bold" id={`${targetButton}Label`}>
                Nouvelle incorporation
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

              <div className="card border-0 shadow-sm">
                <MultipleSelectData
                  onSelectedElements={handleRowSelect}
                  columns={columnIncorporation}
                  elementKeys={elementKeysIncorporation}
                  rows={tableData}
                />
              </div>

              {hasSelectedVehicles && (
                <div className="d-flex justify-content-end mt-3">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setShowSummary(true)}
                  >
                    <i className="bi bi-file-text me-2"></i>
                    Résumé
                  </button>
                </div>
              )}
            </div>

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
            </div>
          </div>
        </div>
      </div>

      {/* Prévisualisation */}
      {showSummary && (
        <PreviewModal
          title="Prévisualisation des véhicules sélectionnés"
          data={selectedRows}
          columnLabels={columnIncorporation}
          elementKeys={elementKeysIncorporation}
          onConfirm={handleSubmit}
          onBack={() => setShowSummary(false)}
        />
      )}
    </>
  );
};

export default AddDemandeIncorporableModal;
