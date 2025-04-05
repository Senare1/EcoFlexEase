import React, { useContext, useEffect, useReducer, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import SuccessToast from '../../../components/ui/SuccessToast';
import NotFound from '../../NotFound';
import { findUserSubRoute } from '../../../services/redirectUser';

const optionsImages = [
    { id: "image_top", label: "Image du haut" },
    { id: "image_down", label: "Image du bas" },
    { id: "image_left", label: "Image de gauche" },
    { id: "image_right", label: "Image de droite" },
  ];

// État initial du formulaire
const initialState = {
  occupant_type:null,
  occupant_id:null,
  occupantType:"",
  occupant_type_name:"",
  inventory_date: "",
  material_state: "",
  material_status:"",
  observation:"",
  material_acquiry_date:'',
  material_acquiry_value:'',
  material_localisation:'',
  material_model:'',
  code_immobilisation:'',
  url_material_photo:'',
  material_designation_name:"",
  material_description:"",
  material_label:"",
  session_id:"",
  image_top:"",
  image_left:"",
  image_right:"",
  image_dwon:"",
  image_top_real:"",
  image_left_real:"",
  image_right_real:"",
  image_dwon_real:""
};

// Réducteur pour gérer les changements d'état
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

const InventoryForm = ({material_id=null}) => {
  const [stateOptions, setStateOptions] = useState([]);
  const [statusOptions, setStatusOptions] = useState([]);
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [session,setSession] = useState(null)
  const [not_found,setNotFound] = useState(false)

  const role = localStorage.getItem("role");

  const handleInventoryDate = (e) => {
    const selectedDate = e.target.value;
    if (selectedDate && (selectedDate < session.start_date || (session.end_date && (selectedDate > session.end_date )))) {
        setError("La date de fin d'utilisation doit être postérieure à la date du début  ou antérieure à la date de cloture de la session.");
        return;
    }
    dispatch({type:"UPDATE_FIELD",field:"inventory_date",value:selectedDate})
  }
  const handlePhotoSize = (e, field) => {
    const file = e.target.files[0];
  
    if (!file) return;
  
    if (!file.type.startsWith("image/")) {
      setError("Le fichier sélectionné n'est pas une image.");
      return;
    }
  
    const maxSize = 2 * 1024 ** 1024;
    if (file.size > maxSize) {
      setError("L'image est trop lourde.");
      return;
    }
  
    dispatch({ type: "UPDATE_FIELD", field: `${field}_real`, value: file });
    dispatch({ type: "UPDATE_FIELD", field, value: URL.createObjectURL(file) });
  };

useEffect(() => {
    const fetchSession = async () => {
      try {
        const response = await api.get("/commons/currentSession");
        if (response.data.status) {
          setSession(response.data.session);
        }else setNotFound(true)
      } catch (error) {
        console.error("Erreur lors de la récupération de la session :", error);
      }
    };
    fetchSession();
  }, []);

  useEffect(() => {
    const fetchEnums = async () => {
      try {
        const response = await api.get('/commons/getMaterialAttributes');
        setStatusOptions(response.data.attributes?.status || []);
        setStateOptions(response.data.attributes?.state || []);
      } catch (error) {
        console.error('Erreur lors de la récupération des énumérations :', error);
      }
    };
    fetchEnums();
  }, []);

useEffect(()=>{
    if (!material_id) return;
    
    const fetchInfo = async () => {
        const response = await api.get(`/materials/${material_id}`);
        if(response.data.status){
            const material = response.data.material;
            dispatch({type:"UPDATE_FIELD",field:"material_acquiry_date",value:material.acquiry_date ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"material_acquiry_value",value:material.acquiry_value ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"material_state",value:material.state ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"material_status",value:material.status ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"material_code_immobilisation",value:material.code_immobilisation ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"material_localisation",value:material.localisation ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"material_model",value:material.materialModel ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"material_designation_name",value:material.designation_name ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"occupant_type",value:response.data.occupant_type ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"occupant_id",value:response.data.occupant_id ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"occupant_type_name",value:response.data.occupant_type_name ?? ""})
            dispatch({type:"UPDATE_FIELD",field:"occupantType",value:response.data.occupantType ?? ""})
        }else{
            setNotFound(true)
        }
    }
    fetchInfo();
},[material_id]);

  const handleSubmit = async (e) => {
      e.preventDefault();
      setError('');

 
      if (state.inventory_date && (state.inventory_date <= session.start_date || (session.end_date && (state.inventory_date >= session.end_date )))) {
          setError("La date de fin d'utilisation doit être postérieure à la date du début  ou antérieure à la date de cloture de la session.");
          return;
      }

      setIsLoading(true);

    const formData = new FormData();
    formData.append("occupant_id", state.occupant_id);
    formData.append("occupant_type", state.occupant_type);
    formData.append("material_id", material_id);
    formData.append("code_immobilisation",state.code_immobilisation);
    formData.append("material_localisation",state.material_localisation);
    formData.append("observation", state.observation);
    formData.append("material_label",state.material_label);
    formData.append("material_description",state.material_description);
    formData.append("material_model",state.material_model);
    formData.append("material_acquiry_value",state.material_acquiry_value);
    formData.append("material_acquiry_date",state.material_acquiry_date);
    formData.append("material_state",state.material_state);
    formData.append("material_status",state.material_status);
    formData.append("inventory_date",state.inventory_date);
    formData.append("inventory_session_id",session.id);
    formData.append("material_designation_name",state.material_designation_name);

    if (state.image_top_real || state.image_down_real || state.image_left_real || state.image_right_real) {
        formData.append("material_image_top", state.image_top_real);
        formData.append("material_image_down", state.image_down_real);
        formData.append("material_image_left", state.image_left_real);
        formData.append("material_image_right", state.image_right_real);
    }

    for (let pair of formData.entries()) {
        console.log(pair[0] + ": " + pair[1]);
      }

      try {
            const response = await api.post("/inventories", formData, {
                headers: {
                "Content-Type": "multipart/form-data",
                },
            });

          if (response.data.status) {
              setShowToast(true);
              setMsg(response.data.message);
              setTimeout(() => {
                  navigate(`/${findUserSubRoute(role)}/all_inventories`);
              }, 2000);
          }
      } catch (error) {
          setError(error.response?.data?.message || 'Une erreur est survenue. Veuillez réessayer.');
      } finally {
          setIsLoading(false);
      }
  };

  return (
    <> {!not_found ?(
        <div className="container-fluid">
            <div className="row my-4">
                {showToast && (
                    <SuccessToast
                        icon="success"
                        title={msg}
                        position="top-right"
                        timer={2000}
                        onClose={() => setShowToast(false)}
                    />
                )}
            </div>

            <div className="row mt-3">
                <div className="col">
                    <div className="card card-primary">
                        <div className="card-header">
                            <h3 className="card-title">Formulaire d'un inventaire</h3>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="card-body">
                                <div className="row mx-auto">
                                    <div className="col form-group">
                                        <label htmlFor="material"> <span className='text-success p-2'>{session?.name ?? ""}</span> Debut : <span className='text-info p-2'>{session?.start_date ?? ""}</span> au Clôture : <span className='text-danger p-2'>{session?.end_date ?? " En cours"}</span></label> 
                                    </div>
                                </div>
                                <div className="row mx-auto">
                                    <div className="col form-group">
                                        <label htmlFor="material">Nom du materiel</label>
                                        <input
                                        disabled
                                        type="text"
                                        name="material"
                                        value={state?.material_designation_name}
                                        className="form-control text-center"
                                        id="material"
                                        />
                                    </div>
                                </div>


                                <div className="row mx-auto my-2">
                                    <div className="col form-group">
                                        <label htmlFor="occupant_name_type">Type d'occupant</label>
                                        <input
                                            type="text"
                                            name="occupant_name_type"
                                            value={state.occupantType}
                                            className="form-control text-center"
                                            id="occupant_name_type"
                                            disabled
                                        />
                                    </div>
                                    <div className="col form-group">
                                        <label htmlFor="occupant_type_name">Occupant actuel</label>
                                        <input
                                            type="text"
                                            name="occupant_type_name"
                                            value={state.occupant_type_name}
                                            className="form-control text-center"
                                            id="occupant_type_name"
                                            disabled
                                        />
                                    </div>
                                </div>
                                <div className="row mx-auto my-2">
                                    <div className="col form-group">
                                        <label htmlFor="material_code_immobilisation">Code d'immobilisation</label>
                                        <input
                                            type="text"
                                            name="material_code_immobilisation"
                                            value={state.material_code_immobilisation}
                                            onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_code_immobilisation', value: e.target.value })}
                                            className="form-control"
                                            id="material_code_immobilisation"
                                            disabled
                                        />
                                    </div>
                                    <div className="col form-group">
                                        <label htmlFor="material_localisation">Localisation du matériel</label>
                                        <input
                                            type="text"
                                            name="material_localisation"
                                            value={state.material_localisation}
                                            onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_localisation', value: e.target.value })}
                                            className="form-control"
                                            id="material_localisation"
                                            disabled
                                        />
                                    </div>
                                </div>
                                <div className="row mx-auto my-2">
                                    <div className="col form-group">
                                        <label htmlFor="material_acquiry_date">Date d'acquisition (optionnel)</label>
                                        <input
                                            type="datetime-local"
                                            name="material_acquiry_date"
                                            value={state.material_acquiry_date}
                                            onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_acquiry_date', value: e.target.value })}
                                            className="form-control"
                                            id="material_acquiry_date"
                                            disabled
                                        />
                                    </div>
                                    <div className="col form-group">
                                        <label htmlFor="material_model">Nature du matériel (optionnel)</label>
                                        <input
                                            type="text"
                                            name="material_model"
                                            value={state.material_model}
                                            onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_model', value: e.target.value })}
                                            className="form-control"
                                            id="material_model"
                                            disabled
                                        />
                                    </div>
                                </div>
                                <div className="row mx-auto my-2">
                                    <div className="col form-group">
                                        <label htmlFor="material_label">Etiquête du matériel</label>
                                        <input
                                            type="text"
                                            name="material_label"
                                            value={state.material_label}
                                            onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_label', value: e.target.value })}
                                            className="form-control"
                                            id="material_label"
                                            disabled
                                        />
                                    </div>
                                    <div className="col form-group">
                                        <label htmlFor="material_acquiry_value">Valeur d'acquisition (optionnel)</label>
                                        <input
                                            type="number"
                                            name="material_acquiry_value"
                                            value={state.material_acquiry_value}
                                            onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_acquiry_value', value: e.target.value })}
                                            className="form-control"
                                            id="material_acquiry_value"
                                            disabled
                                        />
                                    </div>
                                </div>

                                <div className="row mx-auto">
                                    <div className="col form-group">
                                        <label htmlFor="state">État du matériel</label>
                                        <select
                                        value={state.material_state}
                                        onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_state', value: e.target.value })}
                                        name="state"
                                        id="state"
                                        className="form-control"
                                        >
                                        <option value="" disabled>Renseignez l'état du matériel</option>
                                        {stateOptions.map((option, index) => (
                                            <option key={index} value={option}>
                                            {option}
                                            </option>
                                        ))}
                                        </select>
                                    </div>
                                    <div className="col form-group">
                                        <label htmlFor="status">Statut du matériel</label>
                                        <select
                                        value={state.material_status}
                                        onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'material_status', value: e.target.value })}
                                        name="status"
                                        id="status"
                                        className="form-control"
                                        >
                                        <option value="" disabled>Renseignez le statut du matériel</option>
                                        {statusOptions.map((option, index) => (
                                            <option key={index} value={option}>
                                            {option}
                                            </option>
                                        ))}
                                        </select>
                                    </div>
                                </div>

                                <div className="row mx-auto my-2">
                                    <div className="col form-group">
                                        <label htmlFor="inventory_date">Date de réalisation (optionnel)</label>
                                        <input
                                            type="datetime-local"
                                            name="inventory_date"
                                            value={state.inventory_date}
                                            onChange={(e)=>handleInventoryDate(e)}
                                            className="form-control"
                                            id="inventory_date"
                                            placeholder="Entrez ici la date"
                                        />
                                    </div>
                                </div>
                                <div className="row mx-auto my-2">
                                    <div className="col form-group">
                                        <label htmlFor="observation">Observation sur le matériel</label>
                                        <textarea
                                            type="text"
                                            name="observation"
                                            value={state.observation}
                                            onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'observation', value: e.target.value })}
                                            className="form-control"
                                            id="observation"
                                            placeholder="Entrez ici les missions"
                                        />
                                    </div>
                                    <div className="col form-group">
                                        <label htmlFor="description">Description sommaire du matériel</label>
                                        <textarea
                                            type="text"
                                            name="description"
                                            value={state.description}
                                            onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'description', value: e.target.value })}
                                            className="form-control"
                                            id="description"
                                            placeholder="Entrez ici les missions"
                                        />
                                    </div>
                                </div>

                                <div className="row mx-1 border-2 border-info rounded">
                        <p className="text-center text-info" style={{ fontStyle: "italic", fontWeight: "bolder", fontSize: "1.8rem" }}>
                          Galerie du matériel lors de l'inventaire
                        </p>
                        <div className="row">
                          {optionsImages.map(({ id, label }) => (
                            <div className="col" key={id}>
                              <label htmlFor={id}>
                                <div className="card border" style={{ width: "12rem" }}>
                                  <div className="card-img-top">
                                    {state[id] ? (
                                      <img src={state[id]} alt="logo" style={{ width: "12rem", height: "12rem" }} />
                                    ) : (
                                      <i className="fas fa-image mx-1" style={{ fontSize: "11rem", color: "gray" }}></i>
                                    )}
                                    <input
                                      hidden
                                      name={id}
                                      type="file"
                                      accept="image/*"
                                      id={id}
                                      onChange={(e) => handlePhotoSize(e, id)}
                                    />
                                  </div>
                                  <div className="card-footer text-center">
                                    <p>{label}</p>
                                  </div>
                                </div>
                              </label>
                            </div>
                          ))}
                        </div>
                    </div>

                            </div>

                            <div className="card-footer">
                                <button  type="submit" className="btn btn-success" disabled={isLoading}>
                                    {isLoading ? 'Envoi en cours...' : 'Realiser'}
                                </button>
                            </div>
                            {error && <p style={{ color: 'red' }}>{error}</p>}
                        </form>
                    </div>
                </div>
            </div>
        </div>):<NotFound />
        }
    </>
  );
};

export default React.memo(InventoryForm);
