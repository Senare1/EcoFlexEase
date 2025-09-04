import React, { useEffect, useState } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../../src/assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import api from '../../../../services/api';
import ListAllElement from '../../../../components/ui/ListAllElement';
import ShowGranting from '../../grantings/ShowGranting';
import ShowOffice from '../offices/ShowOffice';
import usePartitionStore from './PartitionStore';

const ShowPartition = ({isOpen,onClose,partition}) => {
    const [offices, setOffices] = useState([]);;
    const [office, setOffice] = useState(null);;
    const [grantings, setGrantings] = useState([]);
    const [granting, setGranting] = useState(null);

    const {fetchResources} = usePartitionStore()

    // const [isShowModal, setIsShowModal] = useState(false);
    const [modalType, setModalType] = useState(null); // 'occupation' ou 'granting'
    
    const closeModal = () => {
        setModalType(null);
        fetchResources();
    };

    //Gestion du bureau selectionné
    const handleSelectedOffice = (office) => {
        setOffice(office);
        setModalType("office")
    };

    //Gestion de la partition selectionnée
    const handleSelectedGranting = (granting) => {
        setGranting(granting);
        setModalType("granting")
    };
    //Recuperation des partitions
    useEffect(() => {
        if (!partition) return;
        const fetchPartitionDetails = async () => {
            try {
                const response = await api.get(`/partitions/${partition.id}`);
                if (response.data.status) {
                    setOffices(response.data.offices);
                    setGrantings(response.data.grantings);
                } else {
                    setOffices([]);
                    setGrantings([]);
                }
            } catch (error) {
                setOffices([]);
                setGrantings([]);
            }
        }; 
        fetchPartitionDetails();
    }, [partition]);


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

    if (!isOpen || !partition)  return null;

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
                <h5 className="card-title">Détails de la partition</h5>
            </div>
            <div className="card-body">
                <Tabs>
                    <TabList>
                        <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                        <Tab className="btn btn-primary mr-1">Bureaux</Tab>
                        <Tab className="btn btn-success mr-1">octrois</Tab>
                    </TabList>
                    <TabPanel>
                        <div className="row mt-2">
                            <div className="col">
                                <div className="row">
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Date d'enregistrement</span>
                                            <div className='ml-1 text-gray'>{partition.created_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Dernière mise à jour</span>
                                            <div className='ml-1 text-gray'>{partition.updated_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Nom de la partition</span>
                                            <div className='ml-1 text-gray'>{partition.name}</div>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1">
                                            <span className="">Agence de la partition</span>
                                            <div className='ml-1 text-gray'>{partition.agency}</div>
                                        </div>
                                        <div className="col-4 card border m-1">
                                            <span className="">Département de la partition</span>
                                            <div className='ml-1 text-gray'>{partition.department}</div>
                                        </div>
                                        <div className="col-4 card border m-1">
                                            <span className="">Description de la partition</span>
                                            <div className='ml-1 text-gray'>{partition.description}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabPanel>

                    <TabPanel>
                        <ListAllElement 
                            elements={offices}
                            onSelect={(office)=>handleSelectedOffice(office)}
                            selectedValue={office}
                            keysLabels={{
                                first_label:'Partition',
                                first_value:"partition",
                                second_label:"Numéro",
                                second_value:"number",
                                last_value:"address"
                            }}
                            noOptionsMessages='Aucun bureau disponible'
                        />
                    </TabPanel>
                    <TabPanel>
                        <ListAllElement 
                            elements={grantings}
                            onSelect={(granting)=>handleSelectedGranting(granting)}
                            selectedValue={granting}
                            keysLabels={{
                                first_label:'Date d\'octroi',
                                first_value:"granting_date",
                                second_label:"Bénéficiaire",
                                second_value:"beneficiary",
                                last_value:"granting_motive"
                            }}
                            noOptionsMessages='Aucun octroi disponible'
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
            <ShowGranting isOpen={modalType === "granting"} onClose={closeModal} granting={granting} />
            <ShowOffice isOpen={modalType === "office"} onClose={closeModal} office={office} />
        </>,
        document.getElementById('portal')
    );
}

export default ShowPartition;
