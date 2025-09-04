import React, { useEffect, useState } from 'react';
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../../src/assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import api from '../../../../services/api';
import ListAllElement from '../../../../components/ui/ListAllElement';
import ShowGranting from '../../grantings/ShowGranting';
import ShowPartition from '../partitions/ShowPartition';

const ShowAgency = ({ isOpen, onClose, agency }) => {
    const [partitions, setPartitions] = useState([]);
    const [partition, setPartition] = useState(null);
    const [grantings, setGrantings] = useState([]);
    const [granting, setGranting] = useState(null);

    const [modalType, setModalType] = useState(null); // 'partition' ou 'granting'

    const handleSelectedPartition = (partition) => {
        setPartition(partition);
        setModalType('partition');
    };

    const handleSelectedGranting = (granting) => {
        setGranting(granting);
        setModalType('granting');
    };

    const closeModal = () => setModalType(null);

    useEffect(() => {
        if (!agency) return;
        const fetchPartitionDetails = async () => {
            try {
                const response = await api.get(`/agencies/${agency.id}`);
                if (response.data.status) {
                    setPartitions(response.data.partitions);
                    setGrantings(response.data.grantings);
                } else {
                    setPartitions([]);
                    setGrantings([]);
                }
            } catch (error) {
                setPartitions([]);
                setGrantings([]);
            }
        };
        fetchPartitionDetails();
    }, [agency]);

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

    if (!isOpen || !agency) return null;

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
                    onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.1)")}
                    onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                >
                    <span id='close_button' style={{ fontWeight: "bolder", fontSize: "2rem", color: "gray" }}>×</span>
                </button>

                <div className="card mt-1">
                    <div className="card-header card-primary bg-primary">
                        <h5 className="card-title">Détails de l'agence</h5>
                    </div>
                    <div className="card-body">
                        <Tabs>
                            <TabList>
                                <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                                <Tab className="btn btn-primary mr-1">Partitions</Tab>
                                <Tab className="btn btn-success mr-1">Octrois</Tab>
                            </TabList>
                            <TabPanel>
                                <div className="row mt-2">
                                    <div className="col">
                                        <div className="row">
                                            <div className="d-flex justify-content-center">
                                                <div className="col-4 card border m-1" style={{ maxWidth: "20rem" }}>
                                                    <span>Date d'enregistrement</span>
                                                    <div className='ml-1 text-gray'>{agency.created_at}</div>
                                                </div>
                                                <div className="col-4 card border m-1" style={{ maxWidth: "20rem" }}>
                                                    <span>Dernière mise à jour</span>
                                                    <div className='ml-1 text-gray'>{agency.updated_at}</div>
                                                </div>
                                                <div className="col-4 card border m-1" style={{ maxWidth: "20rem" }}>
                                                    <span>Nom de l'agence</span>
                                                    <div className='ml-1 text-gray'>{agency.name}</div>
                                                </div>
                                            </div>
                                            <div className="d-flex justify-content-center">
                                                <div className="col-4 card border m-1">
                                                    <span>Email de l'agence</span>
                                                    <div className='ml-1 text-gray'>{agency.name}</div>
                                                </div>
                                                <div className="col-4 card border m-1">
                                                    <span>Ville de l'agence</span>
                                                    <div className='ml-1 text-gray'>{agency.town}</div>
                                                </div>
                                                <div className="col-4 card border m-1">
                                                    <span>Filiale de l'agence</span>
                                                    <div className='ml-1 text-gray'>{agency.affiliate}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TabPanel>

                            <TabPanel>
                                <ListAllElement
                                    elements={partitions}
                                    onSelect={handleSelectedPartition}
                                    selectedValue={partition}
                                    keysLabels={{
                                        first_label: 'Agence',
                                        first_value: "agency",
                                        second_label: "Nom",
                                        second_value: "name",
                                        last_value: "description"
                                    }}
                                    noOptionsMessages='Aucune partition disponible'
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
            <ShowPartition isOpen={modalType === 'partition'} onClose={closeModal} partition={partition} />
        </>,
        document.getElementById('portal')
    );
};

export default ShowAgency;
