import React, { useEffect, useState } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../src/assets/css/modal_animation.css';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListAllElement from '../../../components/ui/ListAllElement';
import api from '../../../services/api';

const ShowCategory = ({isOpen,onClose,category}) => {
    const [sub_categories, setSubCategories] = useState([]);;
    const [sub_category, setSubCategory] = useState(null);;
    
    //Gestion de la sous-catégorie selectionnée
    const handleSelectedSubCategory = (sub_category) => {
        setSubCategory(sub_category);
        console.log(sub_category)
    };

    //Recuperation des sous-catégories
    useEffect(() => {
        if (!category) return;
        const fetchCategoryDetails = async () => {
            try {
                const response = await api.get(`/categories/${category.id}`);
                if (response.data.status) {
                    setSubCategories(response.data.sub_categories);
                } else {
                    setSubCategories([]);
                }
            } catch (error) {
                setSubCategories([]);
            }
        }; 
        fetchCategoryDetails();
    }, [category]);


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

    if (!isOpen || !category)  return null;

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
                <h5 className="card-title">Détails du matériel</h5>
            </div>
            <div className="card-body">
                <Tabs>
                    <TabList>
                        <Tab className="btn btn-info mr-1">Caractéristiques</Tab>
                        <Tab className="btn btn-primary mr-1">Sous-catégories</Tab>
                    </TabList>
                    <TabPanel>
                        <div className="row mt-2">
                            <div className="col">
                                <div className="row">
                                    <div className="d-flex justify-content-center">
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Date d'enregistrement</span>
                                            <div className='ml-1 text-gray'>{category.created_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Dernière mise à jour</span>
                                            <div className='ml-1 text-gray'>{category.updated_at}</div>
                                        </div>
                                        <div className="col-4 card border m-1" style={{maxWidth:"20rem"}}>
                                            <span className="">Nom catégorie</span>
                                            <div className='ml-1 text-gray'>{category.name}</div>
                                        </div>
                                    </div>
                                    <div className="d-flex card border justify-content-start m-1">
                                        <span className="">Description de la catégorie</span>
                                        <div className='ml-1 text-success'>{category.description}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TabPanel>

                    <TabPanel>
                        <ListAllElement 
                            elements={sub_categories}
                            onSelect={(sub_category)=>handleSelectedSubCategory(sub_category)}
                            selectedValue={sub_category}
                            keysLabels={{
                                first_label:"Catégorie",
                                first_value:"category",
                                second_label:"Nom",
                                second_value:"name",
                                last_value:"description"
                            }}
                            noOptionsMessages='Aucune sous-catégorie disponible'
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

export default ShowCategory;
