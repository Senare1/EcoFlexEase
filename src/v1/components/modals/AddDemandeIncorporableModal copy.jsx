import React, { useMemo, useState, useCallback, useRef } from "react";
import Select from "react-select";
import Swal from "sweetalert2";
import { useAuth } from "../contexts/AuthContext";
import MultipleSelectData from "../layout/MultipleSelectData";
import useStore from "../../pages/assurés/stores/useStore";
import showSuccessToast from "../ui/showSuccessToast";
import './../../../assets/css/demande.css'

const AddDemandeIncorporableModal = ({ targetButton }) => {
  const [formData, setFormData] = useState({
    naturecourrier: "",
    numPolice: "",
    selectedVehicules: []
  });


  const handleClose = () => {
    setFormData({
      naturecourrier: "",
      numPolice: "",
      selectedVehicules: [],
    })
  }

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { vehiculesByPolice, fetchVehiculesByPolice, createDemande } = useStore();
  const [selectedRows, setSelectedRows] = useState([]);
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
    setFormData(prev => ({ ...prev, numPolice: numPolice }));

    if (numPolice) {
      await fetchVehiculesByPolice(numPolice);
    }
  }, [fetchVehiculesByPolice]);

  // Handlers de sélection
  const handleRowSelectRetirable = useCallback((selectedItems) => {
    setSelectedRows(prev => ({
      ...prev,
      selectedItems
    }));
    setFormData(prev => ({
      ...prev,
      selectedItems
    }));
  }, []);

  // Vérifier si au moins un véhicule est sélectionné
  const hasSelectedVehicles = useCallback(() => {
    return selectedRows.length > 0
  }, [selectedRows]);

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
          <div className="modal-content border-0 shadow-lg">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title fs-5 fw-bold" id={`${targetButton}Label`}>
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
              <form onSubmit={handleSubmit}>
                <div className="tab-content">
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
                        onSelectedElements={handleRowSelectRetirable}
                        columns={columnIncorporation}
                        elementKeys={elementKeysIncorporation}
                        rows={tableData}
                        selectedRows={selectedRows.incorporableOrRetirable}
                      />
                    </div>

                    <div className="d-flex justify-content-end mt-3">
                      <button
                        type="button"
                        className="btn btn-primary"
                        data-bs-toggle="modal"
                        data-bs-target="#modalLabel"
                        onClick={() => setShowSummary(true)}
                      >
                        <i className="bi bi-file-text me-2"></i>
                        Résumé
                      </button>
                    </div>
                  </div>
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
      {/* Modal Prévisualisation */}
      {showSummary && (
        <div
          className="modal fade"
          id="modalLabel"
          tabIndex={-1}
          aria-labelledby="modalLabel"
          aria-hidden="true"
        >
          <div
            className={`modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable`}
          >
            <div className="modal-content">
              {/* Header */}
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title fw-bold" id="modalLabel">
                  Prévisualisation des éléments selectionnés
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>

              {/* Body (contenu passé en children) */}
              <div className="modal-body">
                <h4 className="text-center">Tous vos selections</h4>
              </div>

              {/* Footer (optionnel, uniquement si tu passes des actions dans children) */}
              <div className="modal-footer bg-light">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  data-bs-dismiss="modal"
                >
                  <i className="bi bi-x-lg me-2"></i>
                  Retour
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  onClick={handleSubmit}
                >
                  <i className="bi bi-check-circle me-2"></i>
                  Envoyer
                </button>
              </div>
            </div>
          </div>
        </div>

      )}
    </>
  );
};

export default AddDemandeIncorporableModal;