import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom';
import '../../../assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListAllElement from '../../../components/ui/ListAllElement';
import api from '../../../services/api';
import { OVERLAY_STYLES ,MODAL_STYLES,CLOSE_BUTTON_STYLES} from '../../../components/constants/constants';
import { Link, useNavigate } from 'react-router-dom';
import ShowInventory from '../inventories/ShowInventory';
import SessionReportPreview from '../reports/SessionReportPreview';

const ShowSession = ({isOpen,onClose,session}) => {
    const [inventories, setInventories] = useState([]);
    const [inventory, setInventory] = useState(null);

    const [isShowModal, setIsShowModal] = useState(false);
    const [isPrevieuw,setIsPrevieuw] = useState(false)
    const navigate = useNavigate();
    
    //Gestion de la sous-catégorie selectionnée
    const handleSelectedInventory = (inventory) => {
        setInventory(inventory);
        setIsShowModal(true)
    };

    //Recuperation des sous-catégories
    useEffect(() => {
        if (!session) return;
        const fetchSessionDetails = async () => {
            try {
                const response = await api.get(`/inventory_sessions/${session.id}`);
                if (response.data.status) {
                    setInventories(response.data.inventories);
                } else {
                    setInventories([]);
                }
            } catch (error) {
                setInventories([]);
            }
        }; 
        fetchSessionDetails();
    }, [session]);


    //Gestion de l'affichage de la modal
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.body.style.overflow = 'unset';
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen || !session)  return null;

    //Image à afficher

    const handleReport = () => {
        navigate("/chief/sessions/reports/report", { state: { report_id:session.id } });
    }

  return <>{isPrevieuw ? <SessionReportPreview session={session.id}/> : ReactDOM.createPortal(
    <>
    <div 
        style={OVERLAY_STYLES} 
        onClick={onClose}
        role="dialog"
        className="custom_modal-overlay"
    />
    <div style={MODAL_STYLES} role="dialog" aria-modal="true" className="custom_modal-modal">
        <button 
            style={CLOSE_BUTTON_STYLES}
            onClick={onClose}
            aria-label="Fermer la modal"
            onMouseOver={(e) => e.currentTarget.style.transform = "scale(1.1)"}
            onMouseOut={(e) => e.currentTarget.style.transform = "scale(1)"}
        >
            <span id='close_button' style={{ fontWeight: "bolder", fontSize: "2rem", color: "gray" }}>×</span>
        </button>

        <div className="card mt-1">
            <div className="card-header row align-items-center card-primary bg-primary">
            <div className="col-lg-11 col-md-10 col-sm-9">
                <h5 className="card-title">Détails de la session</h5>
                </div>
            </div>
            <div className="card-body">
                <Tabs>
                    <TabList>
                        <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                        <Tab className="btn btn-primary mr-1">Inventaires</Tab>
                    </TabList>
                    <TabPanel>
                        <div className="row mt-2">
                            <div className="col">
                                <div className="row">
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Date de début</span>
                                            <div className='ml-1 text-gray'>{session.start_date}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Date de clôture</span>
                                            <div className='ml-1 text-gray'>{session.end_date}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Nom de la session</span>
                                            <div className='ml-1 text-gray'>{session.name}</div>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-center">
                                        <div className="col-6 card border m-1">
                                            <span className="">Chef de la session</span>
                                            <div className='ml-1 text-gray'>{session.chief}</div>
                                        </div>
                                        <div className="col-6 card border m-1">
                                            <span className="">Objectifs de la session</span>
                                            <div className='ml-1 text-gray'>{session.goals}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabPanel>

                    <TabPanel>
                        <ListAllElement 
                            elements={inventories}
                            onSelect={(inventory)=>handleSelectedInventory(inventory)}
                            selectedValue={inventory}
                            keysLabels={{
                                first_label:"Session",
                                first_value:"inventory_session_name",
                                second_label:"Date de l'inventaire",
                                second_value:"inventory_date",
                                last_value:"observation"
                            }}
                            noOptionsMessages='Aucune session disponible'
                        />
                    </TabPanel>

                </Tabs>
            </div>
            <div className="card-footer">
                <div className="d-flex justify-content-end">
                    <button className="btn btn-secondary mx-1" onClick={onClose}>Fermer</button>
                    <button className="btn btn-info mx-1" onClick={()=>setIsPrevieuw(true)}
                    >Générer un rapport</button>
                </div>
            </div>
        </div>
    </div>
    <ShowInventory isOpen={isShowModal} onClose={() => setIsShowModal(false)} inventory={inventory} />
    </>,
    document.getElementById('portal')
)}</>
}

export default ShowSession;
