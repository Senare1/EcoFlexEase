import React, { useEffect, useState } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../../src/assets/css/modal_animation.css';

const ShowOccupation = ({isOpen,onClose,occupation}) => {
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

    if (!isOpen || !occupation)  return null;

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
                <h5 className="card-title">Détails de l'occupation</h5>
            </div>
            <div className="card-body">
                <div className="row mt-2">
                    <div className="col">
                        <div className="row">
                            <div className="d-flex justify-content-center">
                                <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                    <span className="">Date de début d'occupation du bureau</span>
                                    <div className='ml-1 text-gray'>{occupation.start_date}</div>
                                </div>
                                <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                    <span className="">Date de fin d'occupation du bureau</span>
                                    <div className='ml-1 text-gray'>{occupation.end_date ?? '—'}</div>
                                </div>
                                <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                    <span className="">Motif d'occupation</span>
                                    <div className='ml-1 text-gray'>{occupation.motive}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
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

export default ShowOccupation;
