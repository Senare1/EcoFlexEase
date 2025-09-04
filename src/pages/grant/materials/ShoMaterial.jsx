import React, { useEffect, useState } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../src/assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListAllImage from '../../../components/ui/ListAllImage';
import ListAllGranting from '../../../components/ui/ListAllGranting';
import ListAllInventory from '../../../components/ui/ListAllInventory';
import api from '../../../services/api';
import CUGranting from './../grantings/CUGranting'

const ShowMaterial = ({isOpen,onClose,material}) => {
    const [inventories, setInventories] = useState([]);
    const [grantings, setGrantings] = useState([]);
    const [granting, setGranting] = useState(null);
    const [inventory, setInventory] = useState(null);

    const handleCUGranting = () => {
        setIsCUMModal(true);
      };

    const [isCUMModal, setIsCUMModal] = useState(false);


    //Gestion de l'octroi et de l'inventaire selectionné
    const handleSelectedGranting = (granting) => {
        setGranting(granting);
        console.log('selected granting', granting);
    };

    const handleSelectedInventory = (inventory) => {
        setInventory(inventory);
        console.log('selected inventory', inventory);
    };

    //Recuperation des octrois et inventaires du matériel
    useEffect(() => {
        if (!material) return;
        const fetchMaterialDetails = async () => {
            try {
                const response = await api.get(`/materials/${material.id}`);
                if (response.data.status) {
                    setGrantings(response.data.grantings);
                    setInventories(response.data.inventories);
                } else {
                    setGrantings([]);
                    setInventories([]);
                }
            } catch (error) {
                setGrantings([]);
                setInventories([]);
            }
        }; 
        fetchMaterialDetails();
    }, [material]);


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

    if (!isOpen || !material)  return null;

    //Image à afficher
    const image = material.image_down || material.image_top || material.image_left || material.image_right || null;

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
                        <Tab className="btn btn-warning mr-1">Gallerie du matériel</Tab>
                        <Tab className="btn btn-primary mr-1">Octrois</Tab>
                        <Tab className="btn btn-success mr-1">Inventaires</Tab>
                    </TabList>
                    <TabPanel>
                        <div className="row mt-2">
                            {image &&<div className="col">
                                <img src={image} alt="Logo du matériel" className="img-fluid" style={{minHeight:'350px',maxHeight:"450px"}}/>
                            </div> }
                            <div className="col">
                                <div className="row">
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Etat lors d'enregistrement</span>
                                            <div className='ml-1 text-gray'>{material.state}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Code d'immobilisation</span>
                                            <div className='ml-1 text-gray'>{material.code_immobilisation}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Valeur d'acquisition</span>
                                            <div className='ml-1 text-gray'>{material.acquiry_value}</div>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Date d'acquisition</span>
                                            <div className='ml-1 text-gray'>{material.acquiry_date}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Nom de désignation</span>
                                            <div className='ml-1 text-gray'>{material.designation_name}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Modèle du matériel</span>
                                            <div className='ml-1 text-gray'>{material.materialModel}</div>
                                        </div>
                                    </div>
                                    <div className="col card border ml-2 mr-4">
                                        <span className="">Localisation du matériel</span>
                                        <div className='ml-1 text-success'>{material.localisation}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <ListAllImage 
                            image_down={material.image_down} 
                            image_top={material.image_top}
                            image_left={material.image_left}
                            image_right={material.image_right}
                        />
                    </TabPanel>
                    
                    <TabPanel>
                        <ListAllGranting  
                            grantings={grantings} 
                            onSelect={(granting)=>handleSelectedGranting(granting)}
                            selectedValue={granting}
                        />
                    </TabPanel>

                    <TabPanel>
                        <ListAllInventory 
                            inventories={inventories}
                            onSelect={(inventory)=>handleSelectedInventory(inventory)}
                            selectedValue={inventory}
                        />
                    </TabPanel>

                </Tabs>
            </div>
            <div className="card-footer">
                <div className="d-flex justify-content-end">
                    <button className="btn btn-secondary mx-1" onClick={onClose}>Fermer</button>
                    <button className="btn btn-secondary mx-1" onClick={onClose}>Generer un rapport</button>
                    <button className="btn btn-info mx-1" onClick={() => handleCUGranting()}>
                        {material.is_granted ? "Ré-attribuer":"Octroyer"}
                    </button>
                </div>
            </div>
        </div>
      </div>
      <CUGranting isOpen={isCUMModal} onClose={() => setIsCUMModal(false)} material={material} />
        </>,
        document.getElementById('root')
    );
}

export default ShowMaterial
