import React, { useEffect, useState } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../src/assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListAllElement from '../../../components/ui/ListAllElement';
import api from '../../../services/api';

const ShowGrantingMotive = ({isOpen,onClose,granting_motive}) => {
    const [grantings, setGrantings] = useState([]);;
    const [granting, setGranting] = useState(null);;
    
    //Gestion de la sous-du motif selectionnée
    const handleSelectedSubgranting_motive = (granting) => {
        setGranting(granting);
        console.log(granting)
    };

    //Recuperation des sous-du motifs
    useEffect(() => {
        if (!granting_motive) return;
        const fetchGrantingMotiveDetails = async () => {
            try {
                const response = await api.get(`/granting_motives/${granting_motive.id}`);
                if (response.data.status) {
                    setGrantings(response.data.grantings);
                } else {
                    setGrantings([]);
                }
            } catch (error) {
                setGrantings([]);
            }
        }; 
        fetchGrantingMotiveDetails();
    }, [granting_motive]);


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

    if (!isOpen || !granting_motive)  return null;

    //Image à afficher

  return ReactDOM.createPortal(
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
            <div className="card-header card-primary bg-primary">
                <h5 className="card-title">Détails du matériel</h5>
            </div>
            <div className="card-body">
                <Tabs>
                    <TabList>
                        <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                        <Tab className="btn btn-primary mr-1">Octrois</Tab>
                    </TabList>
                    <TabPanel>
                        <div className="row mt-2">
                            <div className="col">
                                <div className="row">
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Date d'enregistrement</span>
                                            <div className='ml-1 text-gray'>{granting_motive.created_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Dernière mise à jour</span>
                                            <div className='ml-1 text-gray'>{granting_motive.updated_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Nom du motif</span>
                                            <div className='ml-1 text-gray'>{granting_motive.name}</div>
                                        </div>
                                    </div>
                                    <div className="d-flex card border justify-content-start m-1">
                                        <span className="">Description de la du motif</span>
                                        <div className='ml-1 text-success'>{granting_motive.description}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabPanel>

                    <TabPanel>
                        <ListAllElement 
                            elements={grantings}
                            onSelect={(granting)=>handleSelectedSubgranting_motive(granting)}
                            selectedValue={granting}
                            keysLabels={{
                                first_label:"Motif",
                                first_value:"granting_motive",
                                second_label:"Date d'octroi",
                                second_value:"granting_date",
                                last_value:"beneficiary"
                            }}
                            noOptionsMessages='Aucune octroi disponible'
                        />
                    </TabPanel>

                </Tabs>
            </div>
            <div className="card-footer">
                <div className="d-flex justify-content-end">
                    <button className="btn btn-secondary mx-1" onClick={onClose}>Fermer</button>
                </div>
            </div>
        </div>
      </div>
        </>,
        document.getElementById('portal')
    );
}

export default ShowGrantingMotive;
