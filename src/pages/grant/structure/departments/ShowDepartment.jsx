import React, { useEffect, useState } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../../src/assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import api from '../../../../services/api';
import ListAllElement from '../../../../components/ui/ListAllElement';
import ShowPartition from '../partitions/ShowPartition';

const ShowDepartment = ({isOpen,onClose,department}) => {
    const [partitions, setPartitions] = useState([]);
    const [partition, setPartition] = useState(null);
    const [isShowModal, setIsShowModal] = useState(false);
    
    //Gestion du bureau selectionné
    const handleSelectedpartition = (partition) => {
        setPartition(partition);
        setIsShowModal(true)
    };

    //Recuperation des departments
    useEffect(() => {
        if (!department) return;
        const fetchdepartmentDetails = async () => {
            try {
                const response = await api.get(`/departments/${department.id}`);
                if (response.data.status) {
                    setPartitions(response.data.partitions);
                } else {
                    setPartitions([]);
                }
            } catch (error) {
                setPartitions([]);
            }
        }; 
        fetchdepartmentDetails();
    }, [department]);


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

    if (!isOpen || !department)  return null;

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
                <h5 className="card-title">Détails du département</h5>
            </div>
            <div className="card-body">
                <Tabs>
                    <TabList>
                        <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                        <Tab className="btn btn-primary mr-1">Partitions</Tab>
                    </TabList>
                    <TabPanel>
                        <div className="row mt-2">
                            <div className="col">
                                <div className="row">
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1 py-3" style={{maxWidth:"20rem"}}>
                                            <span className="">Date d'enregistrement</span>
                                            <div className='ml-1 text-gray'>{department.created_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1 py-3" style={{maxWidth:"20rem"}}>
                                            <span className="">Nom du département</span>
                                            <div className='ml-1 text-gray'>{department.name}</div>
                                        </div>
                                        <div className="col-4 card border m-1 py-3" style={{maxWidth:"20rem"}}>
                                            <span className="">Telephone du département</span>
                                            <div className='ml-1 text-gray'>{department.name}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabPanel>

                    <TabPanel>
                        <ListAllElement 
                            elements={partitions}
                            onSelect={(partition)=>handleSelectedpartition(partition)}
                            selectedValue={partition}
                            keysLabels={{
                                first_label:'Département',
                                first_value:"department",
                                second_label:"Nom",
                                second_value:"name",
                                last_value:"description"
                            }}
                            noOptionsMessages='Aucune partition disponible'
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
      <ShowPartition isOpen={isShowModal} onClose={() => setIsShowModal(false)} partition={partition} />
        </>,
        document.getElementById('portal')
    );
}

export default ShowDepartment;
