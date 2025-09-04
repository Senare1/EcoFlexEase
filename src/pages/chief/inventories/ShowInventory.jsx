import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom';
import '../../../assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListAllElement from '../../../components/ui/ListAllElement';
import api from '../../../services/api';
import { OVERLAY_STYLES ,MODAL_STYLES,CLOSE_BUTTON_STYLES} from '../../../components/constants/constants';
import { Link } from 'react-router-dom';
import ListAllImage from '../../../components/ui/ListAllImage';

const ShowInventory = ({isOpen,onClose,inventory}) => {
    const [inventories, setInventories] = useState([]);

    const [isShowModal, setIsShowModal] = useState(false);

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

    if (!isOpen || !inventory)  return null;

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
            <div className="card-header row align-items-center card-primary bg-primary">
            <div className="col-lg-11 col-md-10 col-sm-9">
                <h5 className="card-title">Détails de l'inventaire</h5>
                </div>
            </div>
            <div className="card-body">
                <Tabs>
                    <TabList>
                        <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                        <Tab className="btn btn-secondary mr-1">Gallérie</Tab>
                        <Tab className="btn btn-primary mr-1">Matériel</Tab>
                    </TabList>
                    <TabPanel>
                    <div className="row">
                          <div className="d-flex justify-content-center">
                              <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                  <span className="">Etat lors de l'inventaire</span>
                                  <div className='ml-1 text-gray'>{inventory.material_state}</div>
                              </div>
                              <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                  <span className="">Statut lors de l'inventaire</span>
                                  <div className='ml-1 text-gray'>{inventory.material_status}</div>
                              </div>
                              <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                  <span className="">Description du matériel</span>
                                  <div className='ml-1 text-gray'>{inventory.material_description}</div>
                              </div>
                          </div>
                          <div className="d-flex justify-content-center">
                              <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                  <span className="">Nature de l'occupant</span>
                                  <div className='ml-1 text-gray'>{inventory.occupantType}</div>
                              </div>
                              <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                  <span className="">Nom de l'occupant</span>
                                  <div className='ml-1 text-gray'>{inventory.occupant}</div>
                              </div>
                              <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                  <span className="">Inventoriste</span>
                                  <div className='ml-1 text-gray'>{inventory.inventor}</div>
                              </div>
                          </div>
                          <div className="col card border ml-2 mr-4">
                              <span className="">Localisation du matériel</span>
                              <div className='ml-1 text-success'>{inventory.material_localisation}</div>
                          </div>
                      </div>
                    </TabPanel>

                    <TabPanel>
                        <ListAllImage 
                            image_down={inventory.image_down} 
                            image_top={inventory.image_top}
                            image_left={inventory.image_left}
                            image_right={inventory.image_right}
                        />
                    </TabPanel>
                    <TabPanel>
                    <div className="col">
                          <div className="row">
                              <div className="d-flex justify-content-center">
                                  <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                      <span className="">Etat lors d'enregistrement</span>
                                      <div className='ml-1 text-gray'>{inventory.material_state}</div>
                                  </div>
                                  <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                      <span className="">Code d'immobilisation</span>
                                      <div className='ml-1 text-gray'>{inventory.code_immobilisation}</div>
                                  </div>
                                  <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                      <span className="">Valeur d'acquisition</span>
                                      <div className='ml-1 text-gray'>{inventory.material_acquiry_value}</div>
                                  </div>
                              </div>
                              <div className="d-flex justify-content-center">
                                  <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                      <span className="">Date d'acquisition</span>
                                      <div className='ml-1 text-gray'>{inventory.material_acquiry_date}</div>
                                  </div>
                                  <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                      <span className="">Nom de désignation</span>
                                      <div className='ml-1 text-gray'>{inventory.material_designation_name}</div>
                                  </div>
                                  <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                      <span className="">Modèle du matériel</span>
                                      <div className='ml-1 text-gray'>{inventory.material_model}</div>
                                  </div>
                              </div>
                              <div className="col card border ml-2 mr-4">
                                  <span className="">Localisation du matériel</span>
                                  <div className='ml-1 text-success'>{inventory.material_localisation}</div>
                              </div>
                          </div>
                            </div>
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

export default ShowInventory;
