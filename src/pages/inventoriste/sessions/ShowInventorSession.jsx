import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import ListAllLabel from '../../../components/ui/ListAllLabel';

const keyLabelOptions = [
    {key:"name",label:"Nom de la session"},
    {key:"start_date",label:"Date d'ouverture de la session"},
    {key:"end_date",label:"Date de clôture de la session"},
    {key:"inventor",label:"Chef inventoriste"},
    {key:"goals",label:"Mission de la session"},
]

const ShowSession = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [session, setSession] = useState(null);
    const [inventories,setInventories] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    
    // Récupération de l'ID depuis le state
    const id = location.state?.id;
    
    useEffect(() => {
        if (!id) {
        setError("ID de la session introuvable. Veuillez réessayer.");
        setLoading(false);
        return navigate("/inventor/all_Sessions"); // Redirection si l'ID est manquant
        }
    
        const fetchSessionDetails = async () => {
        try {
            const response = await api.get(`/inventory_sessions/${id}`);
            if (response.data.status) {
            setSession(response.data.inventory_session);
            setInventories(response.data.inventories)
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
            <>
                <Tabs>
                    <TabList>
                        <Tab>Caractéristiques de la session</Tab>
                        <Tab>Tous les inventaires</Tab>
                    </TabList>
                    <TabPanel>
                        <ListAllLabel element={session} keyLabelOptions={keyLabelOptions} />
                    </TabPanel>
                    <TabPanel>
                        
                    <div className="row m-2 p-2">
                        {inventories?.length > 0 ?
                            (inventories.map((inventory) => (
                                
                            <div key={inventory.id} className="col card border-secondary m-1" style={{width:"18rem",minHeight:"3rem"}}>
                                <p className="card-title text-center text-info">{inventory.inventory_date}</p>
                                <p className="card-content">{inventory.material_localisation}</p>
                                <p className="card-footer">{inventory.occupant}</p>
                            </div>
                            ))):<p className='text-center text-danger p-2'>Aucun inventaire dans cette session</p>
                        }
                    </div>
                    </TabPanel>
                </Tabs>
                <div className="row card-footer d-flex justify-content-between">
                    <div className="d-flex justify-content-between">
                        <button className="btn btn-secondary" onClick={() => navigate(`/inventor/all_sessions`)}>
                            Retour à la liste
                        </button>
                    </div>
                </div>
                </>
    );
    };
export default ShowSession
