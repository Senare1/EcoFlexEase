import React, { useEffect, useState } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../../src/assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import api from '../../../../services/api';
import ListAllElement from '../../../../components/ui/ListAllElement';
import ShowAgency from '../agencies/ShowAgency';

const ShowAffiliate = ({isOpen,onClose,affiliate}) => {
    const [agencies, setAgencies] = useState([]);
    const [agency, setAgency] = useState(null);

    const [isShowModal, setIsShowModal] = useState(false);
    
    
    //Gestion de la sous-catégorie selectionnée
    const handleSelectedAgency = (agency) => {
        setAgency(agency);
        setIsShowModal(true)
    };

    //Recuperation des sous-catégories
    useEffect(() => {
        if (!affiliate) return;
        const fetchAffiliateDetails = async () => {
            try {
                const response = await api.get(`/affiliates/${affiliate.id}`);
                if (response.data.status) {
                    setAgencies(response.data.agencies);
                } else {
                    setAgencies([]);
                }
            } catch (error) {
                setAgencies([]);
            }
        }; 
        fetchAffiliateDetails();
    }, [affiliate]);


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

    if (!isOpen || !affiliate)  return null;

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
                <h5 className="card-title">Détails de la filiale</h5>
            </div>
            <div className="card-body">
                <Tabs>
                    <TabList>
                        <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                        <Tab className="btn btn-primary mr-1">Agences</Tab>
                    </TabList>
                    <TabPanel>
                        <div className="row mt-2">
                            <div className="col">
                                <div className="row">
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Date d'enregistrement</span>
                                            <div className='ml-1 text-gray'>{affiliate.created_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Dernière mise à jour</span>
                                            <div className='ml-1 text-gray'>{affiliate.updated_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Nom de la filiale</span>
                                            <div className='ml-1 text-gray'>{affiliate.name}</div>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-center">
                                        <div className="col-6 card border m-1">
                                            <span className="">Email de la filiale</span>
                                            <div className='ml-1 text-gray'>{affiliate.email}</div>
                                        </div>
                                        <div className="col-6 card border m-1">
                                            <span className="">Pays de la filiale</span>
                                            <div className='ml-1 text-gray'>{affiliate.country}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabPanel>

                    <TabPanel>
                        <ListAllElement 
                            elements={agencies}
                            onSelect={(agency)=>handleSelectedAgency(agency)}
                            selectedValue={agency}
                            keysLabels={{
                                first_label:"Filiale",
                                first_value:"affiliate",
                                second_label:"Nom",
                                second_value:"name",
                                last_value:"email"
                            }}
                            noOptionsMessages='Aucune agence disponible'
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
    <ShowAgency isOpen={isShowModal} onClose={() => setIsShowModal(false)} agency={agency} />
    </>,
    document.getElementById('portal')
);
}

export default ShowAffiliate;
