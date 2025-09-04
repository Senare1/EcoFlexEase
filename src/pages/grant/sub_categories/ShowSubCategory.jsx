import React, { useEffect, useState } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../src/assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListAllElement from '../../../components/ui/ListAllElement';
import api from '../../../services/api';

const ShowSubCategory = ({isOpen,onClose,sub_category}) => {
    const [material_models, setModelMaterials] = useState([]);;
  const [material_model, setMaterialModel] = useState(null);
    
    //Gestion de la sous-catégorie selectionnée
    const handleSelectedMaterialModel = (sub_category) => {
        setMaterialModel(sub_category);
        console.log(sub_category)
    };

    //Recuperation des sous-catégories
    useEffect(() => {
        if (!sub_category) return;
        const fetchSubCategoryDetails = async () => {
            try {
                const response = await api.get(`/sub_categories/${sub_category.id}`);
                if (response.data.status) {
                    setModelMaterials(response.data.material_models);
                } else {
                    setModelMaterials([]);
                }
            } catch (error) {
                setModelMaterials([]);
            }
        }; 
        fetchSubCategoryDetails();
    }, [sub_category]);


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

    if (!isOpen || !sub_category)  return null;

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
                <h5 className="card-title">Détails de la sous-catégorie</h5>
            </div>
            <div className="card-body">
                <Tabs>
                    <TabList>
                        <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                        <Tab className="btn btn-primary mr-1">Modèles de matériels</Tab>
                    </TabList>
                    <TabPanel>
                        <div className="row mt-2">
                            <div className="col">
                                <div className="row">
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Date d'enregistrement</span>
                                            <div className='ml-1 text-gray'>{sub_category.created_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Dernière mise à jour</span>
                                            <div className='ml-1 text-gray'>{sub_category.updated_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Nom sous-catégorie</span>
                                            <div className='ml-1 text-gray'>{sub_category.name}</div>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1">
                                            <span className="">Nom catégorie</span>
                                            <div className='ml-1 text-gray'>{sub_category.category}</div>
                                        </div>
                                        <div className="col card border m-1">
                                            <span className="">Description de la catégorie</span>
                                            <div className='ml-1 text-success'>{sub_category.description}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabPanel>

                    <TabPanel>
                        <ListAllElement 
                            elements={material_models}
                            onSelect={(material_model)=>handleSelectedMaterialModel(material_model)}
                            selectedValue={material_model}
                            keysLabels={{
                                first_label:"Sous-Catégorie",
                                first_value:"sub_category",
                                second_label:"Nom",
                                second_value:"name",
                                last_value:"description"
                            }}
                            noOptionsMessages='Aucun modèle de matériel disponible'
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

export default ShowSubCategory;
