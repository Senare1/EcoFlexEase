import React, { useEffect, useState } from 'react';
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../../src/assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import api from '../../../../services/api';
import ListAllElement from '../../../../components/ui/ListAllElement';
import ShowGranting from '../../grantings/ShowGranting';
import ShowOccupation from '../occupations/ShowOccupation';
import useOfficeStore from './OfficeStore';

const ShowOffice = ({ isOpen, onClose, office }) => {
    const [occupations, setOccupations] = useState([]);
    const [occupation, setOccupation] = useState(null);
    const [grantings, setGrantings] = useState([]);
    const [granting, setGranting] = useState(null);

    const [modalType, setModalType] = useState(null); // 'occupation' ou 'granting'

    const {fetchResources} = useOfficeStore()

    const handleSelectedOccupation = (occupation) => {
        setOccupation(occupation);
        setModalType('occupation');
    };

    const handleSelectedGranting = (granting) => {
        setGranting(granting);
        setModalType('granting');
    };

    const closeModal = () => {
        setModalType(null);
        fetchResources();
    };

    useEffect(() => {
        if (!office) return;

        const fetchofficeDetails = async () => {
            try {
                const response = await api.get(`/offices/${office.id}`);
                if (response.data.status) {
                    setOccupations(response.data.occupations);
                    setGrantings(response.data.grantings);
                } else {
                    setOccupations([]);
                    setGrantings([]);
                }
            } catch (error) {
                setOccupations([]);
                setGrantings([]);
            }
        };

        fetchofficeDetails();
    }, [office]);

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

    if (!isOpen || !office) return null;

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
                        <h5 className="card-title">Détails du bureau</h5>
                    </div>
                    <div className="card-body">
                        <Tabs>
                            <TabList>
                                <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                                <Tab className="btn btn-primary mr-1">Occupations</Tab>
                                <Tab className="btn btn-success mr-1">Octrois</Tab>
                            </TabList>
                            <TabPanel>
                                <div className="row mt-2">
                                    <div className="col">
                                        <div className="row">
                                            <div className="d-flex justify-content-center">
                                                <div className="col-4 card border m-1" style={{ maxWidth: "20rem" }}>
                                                    <span>Date d'enregistrement</span>
                                                    <div className='ml-1 text-gray'>{office.created_at}</div>
                                                </div>
                                                <div className="col-4 card border m-1" style={{ maxWidth: "20rem" }}>
                                                    <span>Dernière mise à jour</span>
                                                    <div className='ml-1 text-gray'>{office.updated_at ?? '—'}</div>
                                                </div>
                                                <div className="col-4 card border m-1" style={{ maxWidth: "20rem" }}>
                                                    <span>Numéro du bureau</span>
                                                    <div className='ml-1 text-gray'>{office.number}</div>
                                                </div>
                                            </div>
                                            <div className="d-flex justify-content-start">
                                                <div className="col-4 card border m-1">
                                                    <span>Adresse du bureau</span>
                                                    <div className='ml-1 text-gray'>{office.address}</div>
                                                </div>
                                                <div className="col-4 card border m-1">
                                                    <span>Partition du bureau</span>
                                                    <div className='ml-1 text-gray'>{office.partition}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>

                            <TabPanel>
                                <ListAllElement
                                    elements={occupations}
                                    onSelect={handleSelectedOccupation}
                                    selectedValue={occupation}
                                    keysLabels={{
                                        first_label: 'Bureau',
                                        first_value: "office_number",
                                        second_label: "Date de début",
                                        second_value: "start_date",
                                        last_value: "motive"
                                    }}
                                    noOptionsMessages='Aucune occupation disponible'
                                />
                            </TabPanel>
                            <TabPanel>
                                <ListAllElement
                                    elements={grantings}
                                    onSelect={handleSelectedGranting}
                                    selectedValue={granting}
                                    keysLabels={{
                                        first_label: 'Date d\'octroi',
                                        first_value: "granting_date",
                                        second_label: "Bénéficiaire",
                                        second_value: "beneficiary",
                                        last_value: "granting_motive"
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

            {/* Modales conditionnelles */}
            <ShowGranting isOpen={modalType === 'granting'} onClose={closeModal} granting={granting} />
            <ShowOccupation isOpen={modalType === 'occupation'} onClose={closeModal} occupation={occupation} />
        </>,
        document.getElementById('portal')
    );
};

export default ShowOffice;
