import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import Select from 'react-select';
import Swal from 'sweetalert2';
import api from '../../../services/api';
import useGrantingStore from './GrantingStore';

const beneficiaryTypeOptions = [
  { key: "offices", label: "Bureau" },
  { key: "agencies", label: "Agence" },
  { key: "partitions", label: "Partition" },
  { key: "users", label: "Employé" },
];

const MODAL_STYLES = {
  position: "fixed",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  backgroundColor: "#FFF",
  padding: "2rem",
  zIndex: 1000,
  width: "80%",
  maxWidth: "600px",
  maxHeight: "80vh",
  borderRadius: "8px",
  boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
  overflowY: "auto"
};

const OVERLAY_STYLES = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  zIndex: 999
};

const CLOSE_BUTTON_STYLES = {
  position: "absolute",
  top: "10px",
  right: "10px",
  background: "none",
  border: "none",
  fontSize: "1.5rem",
  cursor: "pointer",
  color: "#666"
};

const GrantingCUModal = ({ isOpen, onClose, resource = null, material = null }) => {
  const [formData, setFormData] = useState({
    beneficiaryType: "",
    beneficiaryId: "",
    material_id: "",
    granting_date: "",
    expire_date: "",
    granting_motive_id: ""
  });
  
  const {
    resources,
    sub_resources,
    selected,
    fetchResources,
    createResource,
    updateResource,
  } = useGrantingStore();

  const [errors, setErrors] = useState({});
  const [beneficiaryOptions, setBeneficiaryOptions] = useState([]);
  const [grantingMotives, setGrantingMotives] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialisation des données
  useEffect(() => {
    if (isOpen) {
      if (resource) {
        // Mode édition - initialiser avec la ressource existante
        setFormData({
          beneficiaryType: resource.beneficiary_type,
          beneficiaryId: resource.beneficiary_id,
          material_id: resource.material_id,
          granting_date: resource.granting_date?.split('T')[0] || "",
          expire_date: resource.endGrantingDate?.split('T')[0] || "",
          granting_motive_id: resource.motive_id
        });
      } else if (material) {
        // Mode création avec matériel pré-sélectionné
        setFormData(prev => ({
          ...prev,
          material_id: material.id
        }));
      } else {
        // Mode création normal
        setFormData({
          beneficiaryType: "",
          beneficiaryId: "",
          material_id: "",
          granting_date: "",
          expire_date: "",
          granting_motive_id: ""
        });
      }
    }
  }, [isOpen, resource, material]);

  // Charger les bénéficiaires quand le type change
  useEffect(() => {
    const fetchBeneficiaries = async () => {
      if (!formData.beneficiaryType) return;
      
      try {
        const response = await api.get(`/${formData.beneficiaryType}`);
        if (response.data.status) {
          setBeneficiaryOptions(response.data[formData.beneficiaryType]);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des bénéficiaires:", error);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger les bénéficiaires'
        });
      }
    };

    fetchBeneficiaries();
  }, [formData.beneficiaryType]);

  // Charger les données initiales
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [motivesResponse, materialsResponse] = await Promise.all([
          api.get('/granting_motives'),
          api.get('/materials'),
        ]);

        if (motivesResponse.data.status) {
          setGrantingMotives(motivesResponse.data.granting_motives);
        }
        if (materialsResponse.data.status) {
          setMaterials(materialsResponse.data.materials);
        }
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger les données initiales'
        });
      }
    };

    if (isOpen) fetchInitialData();
  }, [isOpen]);

  // Gestion des touches (Escape pour fermer)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleReset = () => {
    setFormData({
      beneficiaryType: "",
      beneficiaryId: "",
      material_id: material?.id || "",
      granting_date: "",
      expire_date: "",
      granting_motive_id: ""
    });
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.material_id) newErrors.material_id = "Matériel requis";
    if (!formData.beneficiaryType) newErrors.beneficiaryType = "Type de bénéficiaire requis";
    if (!formData.beneficiaryId) newErrors.beneficiaryId = "Bénéficiaire requis";
    if (!formData.granting_motive_id) newErrors.granting_motive_id = "Motif requis";
    if (!formData.granting_date) newErrors.granting_date = "Date d'octroi requise";
    
    // Validation des dates
    if (formData.expire_date && new Date(formData.expire_date) < new Date(formData.granting_date)) {
      newErrors.expire_date = "La date d'expiration doit être postérieure à la date d'octroi";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const payload = {
        beneficiary_id: formData.beneficiaryId,
        beneficiary_type: formData.beneficiaryType,
        material_id: formData.material_id,
        granting_date: formData.granting_date,
        expire_date: formData.expire_date,
        granting_motive_id: formData.granting_motive_id
      };

      let response;
      if (resource) {
        // Mode édition
        response = await api.put(`/grantings/${resource.id}`, payload);
      } else {
        // Mode création
        response = await api.post('/grantings', payload);
      }

      if (response.data.status) {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: resource ? 'Octroi mis à jour avec succès' : 'Octroi créé avec succès'
        });
        fetchResources()
        onClose(true); // Indique un succès pour rafraîchir les données
      }
    } catch (error) {
      console.error("Erreur lors de l'enregistrement:", error);
      
      let errorMessage = "Une erreur est survenue";
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.response?.data?.errors) {
        // Gestion des erreurs de validation du serveur
        setErrors(error.response.data.errors);
        return;
      }

      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: errorMessage
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <>
      <div style={OVERLAY_STYLES} onClick={onClose} role="presentation" />
      <div style={MODAL_STYLES} role="dialog" aria-modal="true">
        <form onSubmit={handleSubmit}>
          <button
            style={CLOSE_BUTTON_STYLES}
            onClick={onClose}
            aria-label="Fermer la modal"
            type="button"
          >
            <span className="text-danger" style={{ fontWeight: "bolder", fontSize: "2rem" }}>×</span>
          </button>
          
          <div style={{ padding: '1rem' }}>
            <div className="d-flex justify-content-center card">
              <h3 className="text-center card-title bg-primary p-2 border border-2 rounded text-white" style={{ width: '100%' }}>
                {resource ? 'Modifier un octroi' : 'Enregistrement d\'un nouvel octroi'}
              </h3>
            </div>
            
            <div className="container-fluid mt-3">
              {/* Champ Matériel */}
              <div className="form-group mb-3">
                <label htmlFor="material" className="form-label">Matériel à octroyer *</label>
                <Select
                  id="material"
                  options={materials?.map((option) => ({
                    value: option.id,
                    label: option.designation_name || option.code_immobilisation,
                  }))}
                  onChange={(selectedOption) => 
                    setFormData({...formData, material_id: selectedOption?.value || ""})
                  }
                  // value={materials.find(m => m.id === formData.material_id)}
                  classNamePrefix="select"
                  placeholder="Sélectionner le matériel"
                  isSearchable={true}
                  isDisabled={!!material} // Désactivé si matériel passé en prop
                  noOptionsMessage={() => "Aucun matériel disponible"}
                  styles={{
                    control: (base, { isFocused }) => ({
                      ...base,
                      borderColor: errors.material_id ? '#dc3545' : isFocused ? '#80bdff' : '#ced4da',
                      '&:hover': {
                        borderColor: errors.material_id ? '#dc3545' : '#80bdff',
                      },
                    }),
                  }}
                />
                {errors.material_id && (
                  <div className="text-danger small mt-1">{errors.material_id}</div>
                )}
              </div>

              {/* Champ Type de bénéficiaire */}
              <div className="form-group mb-3">
                <label htmlFor="beneficiary_type" className="form-label">Type de bénéficiaire *</label>
                <select
                  id="beneficiary_type"
                  onChange={(e) => setFormData({
                    ...formData, 
                    beneficiaryType: e.target.value,
                    beneficiaryId: ""
                  })}
                  className={`form-control ${errors.beneficiaryType ? "is-invalid" : ""}`}
                  value={formData.beneficiaryType || ""}
                >
                  <option value="">Sélectionner le type...</option>
                  {beneficiaryTypeOptions.map((option) => (
                    <option key={option.key} value={option.key}>
                      {option.label}
                    </option>
                  ))}
                </select>
                {errors.beneficiaryType && (
                  <div className="text-danger small mt-1">{errors.beneficiaryType}</div>
                )}
              </div>

              {/* Champ Bénéficiaire */}
              <div className="form-group mb-3">
                <label htmlFor="beneficiary" className="form-label">Bénéficiaire *</label>
                <Select
                  id="beneficiary"
                  options={beneficiaryOptions?.map((option) => ({
                    value: option.id,
                    label: option.name || option.fullName || option.number,
                  }))}
                  onChange={(selectedOption) => 
                    setFormData({...formData, beneficiaryId: selectedOption?.value || ""})
                  }
                  // value={beneficiaryOptions.find(b => b.id === formData.beneficiaryId)}
                  classNamePrefix="select"
                  placeholder="Sélectionner le bénéficiaire"
                  isSearchable={true}
                  noOptionsMessage={() => "Aucun bénéficiaire disponible"}
                  isDisabled={!formData.beneficiaryType}
                  styles={{
                    control: (base, { isFocused }) => ({
                      ...base,
                      borderColor: errors.beneficiaryId ? '#dc3545' : isFocused ? '#80bdff' : '#ced4da',
                      '&:hover': {
                        borderColor: errors.beneficiaryId ? '#dc3545' : '#80bdff',
                      },
                    }),
                  }}
                />
                {errors.beneficiaryId && (
                  <div className="text-danger small mt-1">{errors.beneficiaryId}</div>
                )}
              </div>

              {/* Champ Date d'octroi */}
              <div className="form-group mb-3">
                <label htmlFor="granting_date" className="form-label">Date d'octroi *</label>
                <input
                  id="granting_date"
                  type="date"
                  className={`form-control ${errors.granting_date ? "is-invalid" : ""}`}
                  onChange={(e) => setFormData({...formData, granting_date: e.target.value})}
                  value={formData.granting_date || ""}
                />
                {errors.granting_date && (
                  <div className="text-danger small mt-1">{errors.granting_date}</div>
                )}
              </div>

              {/* Champ Date d'expiration */}
              <div className="form-group mb-3">
                <label htmlFor="expire_date" className="form-label">Date d'expiration</label>
                <input
                  id="expire_date"
                  type="date"
                  className={`form-control ${errors.expire_date ? "is-invalid" : ""}`}
                  onChange={(e) => setFormData({...formData, expire_date: e.target.value})}
                  value={formData.expire_date || ""}
                  min={formData.granting_date}
                />
                {errors.expire_date && (
                  <div className="text-danger small mt-1">{errors.expire_date}</div>
                )}
              </div>

              {/* Champ Motif */}
              <div className="form-group mb-3">
                <label htmlFor="granting_motive" className="form-label">Motif de l'octroi *</label>
                <Select
                  id="granting_motive"
                  options={grantingMotives?.map((option) => ({
                    value: option.id,
                    label: option.name,
                  }))}
                  onChange={(selectedOption) => 
                    setFormData({...formData, granting_motive_id: selectedOption?.value || ""})
                  }
                  // value={grantingMotives.find(m => m.id === formData.granting_motive_id)}
                  classNamePrefix="select"
                  placeholder="Sélectionner le motif"
                  isSearchable={true}
                  noOptionsMessage={() => "Aucun motif disponible"}
                  styles={{
                    control: (base, { isFocused }) => ({
                      ...base,
                      borderColor: errors.granting_motive_id ? '#dc3545' : isFocused ? '#80bdff' : '#ced4da',
                      '&:hover': {
                        borderColor: errors.granting_motive_id ? '#dc3545' : '#80bdff',
                      },
                    }),
                  }}
                />
                {errors.granting_motive_id && (
                  <div className="text-danger small mt-1">{errors.granting_motive_id}</div>
                )}
              </div>
            </div>
          </div>

          <div className="d-flex justify-content-center" style={{ gap: "20px", padding: "0 1rem 1rem" }}>
            <button
              type="submit"
              className="btn btn-primary px-4"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Enregistrement...
                </>
              ) : resource ? 'Mettre à jour' : 'Enregistrer'}
            </button>
            <button 
              type="button" 
              onClick={handleReset} 
              className="btn btn-secondary px-4"
            >
              Réinitialiser
            </button>
          </div>
        </form>
      </div>
    </>,
    document.getElementById('portal')
  );
};

export default GrantingCUModal;