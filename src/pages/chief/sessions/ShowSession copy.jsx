import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../../services/api';

const ShowSession = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [session, setSession] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    
    // Récupération de l'ID depuis le state
    const id = location.state?.id;
    
    useEffect(() => {
        if (!id) {
        setError("ID de la session introuvable. Veuillez réessayer.");
        setLoading(false);
        return navigate("/chief/all_Sessions"); // Redirection si l'ID est manquant
        }
    
        const fetchSessionDetails = async () => {
        try {
            const response = await api.get(`/inventory_sessions/${id}`);
            if (response.data.status) {
            setSession(response.data.inventory_session);
            } else {
            setError("Impossible de récupérer les informations de la session.");
            }
        } catch (error) {
            setError("Une erreur est survenue. Veuillez réessayer.");
        } finally {
            setLoading(false);
        }
        };
    
        fetchSessionDetails();
    }, [id, navigate]);
    
    if (loading) {
        return <p>Chargement des données...</p>;
    }
    
    if (error) {
        return <p style={{ color: "red" }}>{error}</p>;
    }
    
    return (
        <section className="content">
        <div className="container-fluid">
            <div className="row mt-4">
            <div className="col">
                <div className="card card-info">
                <div className="card-header">
                    <h3 className="card-title">Détails de la session</h3>
                </div>
                <div className="card-body">
                    <dl className="row">

                    <dt className="col-sm-4">Nom de la session :</dt>
                    <dd className="col-sm-8">{session?.name || "Non défini"}</dd>
    
                    <dt className="col-sm-4">Date de d'ouverture de la session :</dt>
                    <dd className="col-sm-8">{session?.start_date || "Non défini"}</dd>
    
                    <dt className="col-sm-4">Date de clôture prévue :</dt>
                    <dd className="col-sm-8">
                        {session?.end_date || "Non définie"}
                    </dd>
    
                    <dt className="col-sm-4">Missions pour cette session :</dt>
                    <dd className="col-sm-8">
                        {session?.goals || "Non définie"}
                    </dd>

                    <dt className="col-sm-4">Date de création :</dt>
                    <dd className="col-sm-8">
                        {session?.created_at
                        ? new Date(session.created_at).toLocaleString()
                        : "Non définie"}
                    </dd>
    
                    <dt className="col-sm-4">Dernière mise à jour :</dt>
                    <dd className="col-sm-8">
                        {session?.updated_at
                        ? new Date(session.updated_at).toLocaleString()
                        : "Non définie"}
                    </dd>
                    </dl>
                </div>
                <div className="card-footer">
                    <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/chief/all_Sessions")}
                    >
                    Retour à la liste
                    </button>
                </div>
                </div>
            </div>
            </div>
        </div>
        </section>
    );
    };
export default ShowSession
