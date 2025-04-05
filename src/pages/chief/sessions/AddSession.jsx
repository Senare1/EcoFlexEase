import React, { useReducer, useState } from 'react';
import SuccessToast from '../../../components/ui/SuccessToast';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';


// État initial du formulaire
const initialState = {
    name:"",
    goals: "",
    start_date: "",
    end_date: "",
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

const AddSessionInventory = () => {
    const navigate = useNavigate();
    const [state, dispatch] = useReducer(formReducer, initialState);
    const [error, setError] = useState('');
    const [msg, setMsg] = useState('');
    const [canGranted,setCanGranted] = useState(true)    
    const [showToast, setShowToast] = useState(false);
    const [isLoading, setIsLoading] = useState(false);


    // Validation de la date de fin d'utilisation
    const handleEndDate = (e) => {
        const selectedEndDate = e.target.value;
        if (selectedEndDate <= state.start_date) {
            setError("La date de fin de la session doit être postérieure à la date début.");
        } else {
            setError('');
            dispatch({ type: 'UPDATE_FIELD', field: 'end_date', value: selectedEndDate });
        }
    };

    // Soumission du formulaire
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (state.end_date && (state.end_date <= state.start_date)) {
            setError("La date de fin de la session doit être postérieure à la date de début.");
            return;
        }

        setIsLoading(true);

        try {
            // Envoi des données à l'API
            const response = await api.post('/inventory_sessions', {
                name:state.name,
                goals: state.goals,
                start_date: state.start_date,
                end_date: state.end_date,
            });

            if (response.data.status) {
                setShowToast(true);
                setMsg(response.data.message);
                setTimeout(() => {
                    navigate("/chief/all_sessions");
                }, 2000);
            }
        } catch (error) {
            setError(error.response?.data?.message || 'Une erreur est survenue. Veuillez réessayer.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="content">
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
                                <h3 className="card-title">Enregistrement d'une session d'inventaire</h3>
                            </div>
                            <form onSubmit={handleSubmit}>
                                <div className="card-body">
                                    <div className="row mx-auto my-2">
                                        <div className="col form-group">
                                            <label htmlFor="name">Nom de la session </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={state.name}
                                                onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'name', value: e.target.value })}
                                                className="form-control"
                                                id="name"
                                                placeholder="Entrez ici le nom de la session"
                                            />
                                        </div>
                                    </div>
                                    <div className="row mx-auto my-2">
                                        <div className="col form-group">
                                            <label htmlFor="start_date">Date d'ouverture de la session (optionnel)</label>
                                            <input
                                                type="datetime-local"
                                                name="start_date"
                                                value={state.start_date}
                                                onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'start_date', value: e.target.value })}
                                                className="form-control"
                                                id="start_date"
                                                placeholder="Entrez ici la date d'ouverture"
                                            />
                                        </div>
                                        <div className="col form-group">
                                            <label htmlFor="end_date">Date de clôture de la session (optionnel)</label>
                                            <input
                                                type="datetime-local"
                                                name="end_date"
                                                value={state.end_date}
                                                onChange={handleEndDate}
                                                className="form-control"
                                                id="end_date"
                                                placeholder="Entrez ici la date de clôture"
                                            />
                                        </div>
                                    </div>

                                    <div className="row mx-auto my-2">
                                        <div className="col form-group">
                                            <label htmlFor="goals">Missions pour cette session</label>
                                            <textarea
                                                type="text"
                                                name="goals"
                                                value={state.goals}
                                                onChange={(e) => dispatch({ type: 'UPDATE_FIELD', field: 'goals', value: e.target.value })}
                                                className="form-control"
                                                id="goals"
                                                placeholder="Entrez ici les missions"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="card-footer">
                                    <button  type="submit" className="btn btn-success" disabled={isLoading}>
                                        {isLoading ? 'Envoi en cours...' : 'Lancer'}
                                    </button>
                                </div>
                                {error && <p style={{ color: 'red' }}>{error}</p>}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default React.memo(AddSessionInventory);

