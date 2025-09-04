import React, { useEffect } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../src/assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListAllImage from '../../../components/ui/ListAllImage';

const ShowGranting = ({isOpen,onClose,granting}) => {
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

    if (!isOpen || !granting)  return null;

    //Image à afficher
    const image = granting.image_down || granting.image_top || granting.image_left || granting.image_right || null;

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
                <h5 className="card-title">Détails de l'octroi</h5>
            </div>
            <div className="card-body">
                <Tabs>
                    <TabList>
                        <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                        <Tab className="btn btn-warning mr-1">Gallerie de l'octroi</Tab>
                    </TabList>
                    <TabPanel>
                        <div className="row mt-2">
                            {image &&<div className="col">
                                <img src={image} alt="Logo de l'octroi" className="img-fluid" style={{minHeight:'350px',maxHeight:"450px"}}/>
                            </div> }
                            <div className="col">
                                <div className="row">
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Date d'octroi</span>
                                            <div className='ml-1 text-gray'>{granting.granting_date}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Date de fin d'octroi</span>
                                            <div className='ml-1 text-gray'>{granting?.expire_date}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Matériel</span>
                                            <div className='ml-1 text-gray'>{granting.material}</div>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Nauture du bénéficiaire</span>
                                            <div className='ml-1 text-gray'>{granting.beneficiaryType}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Bénéficiaire</span>
                                            <div className='ml-1 text-gray'>{granting.beneficiary}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Motif d'octroi</span>
                                            <div className='ml-1 text-gray'>{granting.granting_motive}</div>
                                        </div>
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabPanel>
                    <TabPanel>
                        <ListAllImage 
                            image_down={granting.image_down} 
                            image_top={granting.image_top}
                            image_left={granting.image_left}
                            image_right={granting.image_right}
                        />
                    </TabPanel>
                </Tabs>
            </div>
            <div className="card-footer">
                <div className="d-flex justify-content-end">
                    <button className="btn btn-sm btn-secondary mx-1" onClick={onClose}>Fermer</button>
                </div>
            </div>
        </div>
      </div>
        </>,
        document.getElementById('portal')
    );
}

export default ShowGranting
