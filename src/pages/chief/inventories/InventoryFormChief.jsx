import React, { useEffect, useReducer, useState } from 'react';
import ReactDOM from 'react-dom';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import NotFound from '../../NotFound';
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../constants/constants';
import Select from 'react-select';
import useInventoryStore from './InventoryStore';
import showSuccessToast from '../../../components/ui/ui/showSuccessToast';

const optionsImages = [
  { id: "image_top", label: "Image du haut" },
  { id: "image_down", label: "Image du bas" },
  { id: "image_left", label: "Image de gauche" },
  { id: "image_right", label: "Image de droite" },
];

const initialState = {
  occupant_type: null,
  occupant_id: null,
  occupantType: "",
  occupant_type_name: "",
  inventory_date: "",
  material_state: "",
  material_status: "",
  observation: "",
  material_acquiry_date: '',
  material_acquiry_value: '',
  material_model: '',
  code_immobilisation: '',
  url_material_photo: '',
  material_designation_name: "",
  material_description: "",
  material_label: "",
  session_id: "",
  image_top: "",
  image_left: "",
  image_right: "",
  image_down: "",
  image_top_real: "",
  image_left_real: "",
  image_right_real: "",
  image_down_real: ""
};

function formReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return { ...state, [action.field]: action.value };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

const InventoryForm = ({ isOpen, onClose, material = null }) => {
  const [stateOptions, setStateOptions] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [session, setSession] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [material_localisation,setMaterialLocalisation] = useState(material?.localisation ||'')

  const [sessions,setSessions] = useState([])

  const {fetchResources} = useInventoryStore();

  useEffect(() => {
    if (material?.localisation !== undefined) {
      setMaterialLocalisation(material.localisation);
    }
  }, [material?.localisation]);
  

  //Recupérer toute les sessions
  useEffect(()=>{
    const fetchSession = async () => {
      try {
        const response = await api.get('/inventory_sessions');
        if (response.data.status) {
        setSessions(response.data.inventory_sessions);
        } else {
        setError("Impossible de récupérer les sessions.");
        }
    } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
    }
  }
    fetchSession()
  },[])
 

        useEffect(()=>{
          const now = new Date();
          const defaultTime = now.toISOString().slice(0,16);
          dispatch({ type: "UPDATE_FIELD", field: 'inventory_date', value: defaultTime });
      },[])

  useEffect(() => {
    if (!isOpen) return;

    const fetchSession = async () => {
      try {
        const response = await api.get("/commons/currentSession");
        if (response.data.status) {
          setSession(response.data.session);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération de la session :", error);
        setNotFound(true);
      }
    };

    const fetchEnums = async () => {
      try {
        const response = await api.get('/commons/getMaterialAttributes');
        setStatusOptions(response.data.attributes?.status || []);
        setStateOptions(response.data.attributes?.state || []);
      } catch (error) {
        console.error('Erreur lors de la récupération des énumérations :', error);
      }
    };

    fetchSession();
    fetchEnums();
  }, [isOpen]);

  const handleInventoryDate = (e) => {
    const selectedDate = e.target.value;
    if (selectedDate && session && (selectedDate < session.start_date || (session.end_date && selectedDate > session.end_date))) {
      setError("La date doit être comprise entre les dates de la session.");
      return;
    }
    dispatch({ type: "UPDATE_FIELD", field: "inventory_date", value: selectedDate });
    setError('');
  };

  const handlePhotoSize = (e, field) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Le fichier sélectionné n'est pas une image.");
      return;
    }

    const maxSize = 2 * 1024 ** 2; // 2MB
    if (file.size > maxSize) {
      setError("L'image est trop lourde (max 2MB).");
      return;
    }

    dispatch({ type: "UPDATE_FIELD", field: `${field}_real`, value: file });
    dispatch({ type: "UPDATE_FIELD", field, value: URL.createObjectURL(file) });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!state.material_state || !state.material_status) {
      setError("L'état et le statut du matériel sont obligatoires.");
      return;
    }

    if (state.inventory_date && session && (state.inventory_date < session.start_date || 
        (session.end_date && state.inventory_date > session.end_date))) {
      setError("La date doit être comprise entre les dates de la session.");
      return;
    }

    setIsLoading(true);

    const formData = new FormData();
    formData.append("material_id", material.id);
    formData.append("code_immobilisation", material.code_immobilisation);
    formData.append("material_localisation", material_localisation);
    formData.append("observation", state.observation);
    formData.append("material_label", state.material_label);
    formData.append("material_description", state.material_description);
    formData.append("material_model", material.materialModel);
    formData.append("material_acquiry_value", material.acquiry_value);
    formData.append("material_acquiry_date", material.acquiry_date);
    formData.append("material_state", state.material_state);
    formData.append("material_status", state.material_status);
    formData.append("inventory_date", state.inventory_date);
    formData.append("inventory_session_id", session.id);
    formData.append("material_designation_name", material.designation_name);

    // Ajout des images seulement si elles existent
    if (state.image_top_real) formData.append("material_image_top", state.image_top_real);
    if (state.image_down_real) formData.append("material_image_down", state.image_down_real);
    if (state.image_left_real) formData.append("material_image_left", state.image_left_real);
    if (state.image_right_real) formData.append("material_image_right", state.image_right_real);

    try {
      const response = await api.post("/inventories", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });


      if (response.data.status) {
        showSuccessToast({title: response.data.message || "Inventaire enregistré avec succès"}); 
        fetchResources();
        setTimeout(() => {
          onClose();
          navigate('/chief/inventories/all');
        }, 2000);
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <>
      <div style={OVERLAY_STYLES} onClick={onClose} role="presentation" />
      <div 
        style={MODAL_STYLES} 
        role="dialog" 
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          style={CLOSE_BUTTON_STYLES}
          onClick={onClose}
          aria-label="Fermer la modal"
          type='button'
        >
          <span style={{ fontWeight: "bolder", fontSize: "2rem", color: "gray" }}>×</span>
        </button>

        {!notFound ? (
          <div className="container-fluid" style={{ maxHeight: '90vh', overflowY: 'auto' }}>

            <div className="card card-primary">
              <div className="card-header">
                <h3 className="card-title">Fiche d'inventaire</h3>
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="card-body">
                  <div className="row">
                    <div className="col-12 mb-3">
                      <div className="alert alert-info p-3" style={{ backgroundColor: '#e7f5ff', borderColor: '#a5d8ff' }}>
                        <div className="d-flex flex-wrap align-items-center justify-content-between">
                          <div className="mb-2 mb-md-0">
                            <strong className="text-primary fs-900 ml-2">{session?.name}</strong> 
                            <span className="mx-2 text-muted">|</span>
                            <span className="text-dark">Début: {session?.start_date}</span>
                            <span className="mx-2 text-muted">|</span>
                            <span className="text-dark">Fin: {session?.end_date || "En cours"}</span>
                          </div>
                          
                          <div className='col-12 mt-2'>
                            <Select 
                              id='session'
                              name='session'
                              options={sessions.map((session) => ({
                                value: session,
                                label: session.name
                              }))}
                              value={sessions.map((session) => ({
                                value: session,
                                label: session.name
                              })).find(ses => ses.value === session)}
                              onChange={(e) => setSession(e?.value || "")}
                              noOptionsMessage={() => "Aucune session disponible."}
                              classNamePrefix='select'
                              placeholder='Choisir la session...'
                              styles={{
                                control: (base) => ({
                                  ...base,
                                  backgroundColor: '#f8f9fa',
                                  borderColor: '#ced4da',
                                  boxShadow: 'none',
                                  '&:hover': {
                                    borderColor: '#adb5bd'
                                  }
                                }),
                                menu: (base) => ({
                                  ...base,
                                  backgroundColor: '#f8f9fa',
                                  border: '1px solid #dee2e6'
                                }),
                                option: (base, { isFocused, isSelected }) => ({
                                  ...base,
                                  backgroundColor: isSelected 
                                    ? '#0d6efd' 
                                    : isFocused 
                                      ? '#e9ecef' 
                                      : '#f8f9fa',
                                  color: isSelected ? 'white' : '#212529',
                                  '&:active': {
                                    backgroundColor: '#0d6efd',
                                    color: 'white'
                                  }
                                }),
                                singleValue: (base) => ({
                                  ...base,
                                  color: '#212529'
                                })
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="accordion" id="materialInfoAccordion">
                      <div className="accordion-item">
                        <h2 className="accordion-header" id="headingMaterialInfo">
                          <button 
                            className="accordion-button" 
                            style={{ backgroundColor: '#e7f5ff', borderColor: '#a5d8ff' }}
                            type="button" 
                            data-bs-toggle="collapse" 
                            data-bs-target="#collapseMaterialInfo" 
                            aria-expanded="true" 
                            aria-controls="collapseMaterialInfo"
                          >
                            Informations du matériel
                          </button>
                        </h2>
                        <div 
                          id="collapseMaterialInfo" 
                          className="accordion-collapse collapse" 
                          aria-labelledby="headingMaterialInfo" 
                          data-bs-parent="#materialInfoAccordion"
                        >
                          <div className="accordion-body">
                            <div className="row">
                              <div className="col-md-6">
                                <div className="form-group">
                                  <label>Matériel</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    value={material?.designation_name || ''}
                                    disabled
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="form-group">
                                  <label>Code immobilisation</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    value={material?.code_immobilisation || ''}
                                    disabled
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="row mt-3">
                              <div className="col-md-6">
                                <div className="form-group">
                                  <label>Nature occupant actuel</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    value={material?.occupantType || ''}
                                    disabled
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="form-group">
                                  <label>Occupant actuel</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    value={material?.occupant || ''}
                                    disabled
                                          />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                    </div>
                  </div>

                  <div className="row mt-3">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="material_state">État du matériel *</label>
                        <select
                          value={state.material_state}
                          onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_state', value: e.target.value })}
                          className="form-control"
                          required
                        >
                          <option value="">Sélectionnez un état</option>
                          {stateOptions.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="material_status">Statut du matériel *</label>
                        <select
                          value={state.material_status}
                          onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_status', value: e.target.value })}
                          className="form-control"
                          required
                        >
                          <option value="">Sélectionnez un statut</option>
                          {statusOptions.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="row mt-3">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="inventory_date">Date de réalisation</label>
                        <input
                          type="datetime-local"
                          className="form-control"
                          value={state.inventory_date}
                          onChange={handleInventoryDate}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="observation">Observation</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder='Une observation sur le matériel'
                          value={state.observation}
                          onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'observation', value: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row mt-3">
                    <div className="col">
                      <div className="form-group">
                        <label htmlFor="material_description">Description</label>
                        <textarea
                          placeholder='Decrire le matériel'
                          className="form-control"
                          rows="2"
                          value={state.material_description}
                          onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_description', value: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="col">
                      <div className="form-group">
                        <label htmlFor="material_description">Localisation</label>
                        <textarea
                          className="form-control"
                          rows="2"
                          value={material_localisation}
                          onChange={(e) => setMaterialLocalisation(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row mt-4">
                    <div className="col-12">
                      <h5 className="text-center mb-3">Galerie du matériel</h5>
                      <div className="d-flex flex-wrap justify-content-around">
                        {optionsImages.map(({ id, label }) => (
                          <div key={id} className="mb-3" style={{ width: '150px' }}>
                            <label className="d-block text-center">{label}</label>
                            <div className="border p-1">
                              {state[id] ? (
                                <img 
                                  src={state[id]} 
                                  alt={label} 
                                  className="img-fluid d-block mx-auto"
                                  style={{ height: '100px', objectFit: 'cover' }}
                                />
                              ) : (
                                <div 
                                  className="d-flex align-items-center justify-content-center"
                                  style={{ height: '100px', backgroundColor: '#f8f9fa' }}
                                >
                                  <i className="fas fa-image fa-3x text-muted"></i>
                                </div>
                              )}
                              <input
                                type="file"
                                id={id}
                                accept="image/*"
                                onChange={(e) => handlePhotoSize(e, id)}
                                className="d-none"
                              />
                              <label 
                                htmlFor={id}
                                className="btn btn-sm btn-block btn-outline-primary mt-1"
                              >
                                Choisir
                              </label>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {error && (
                    <div className="alert alert-danger mt-3">
                      {error}
                    </div>
                  )}
                </div>

                <div className="card-footer text-right">
                  <button 
                    type="button" 
                    className="btn btn-secondary mr-2" 
                    onClick={onClose}
                  >
                    Annuler
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-success" 
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true"></span>
                        Envoi en cours...
                      </>
                    ) : 'Valider l\'inventaire'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          <div className="container-fluid">
            <NotFound />
          </div>
        )}
      </div>
    </>,
    document.getElementById('portal')
  );
};

export default React.memo(InventoryForm);