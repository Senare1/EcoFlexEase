import React, { useEffect, useState } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, optionsImages, OVERLAY_STYLES } from '../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../src/assets/css/modal_animation.css';
import 'react-tabs/style/react-tabs.css';
import api from '../../../services/api';
import Swal from 'sweetalert2';
import showSuccessToast from '../../../components/ui/ui/showSuccessToast';
import useInventoryStore from './InventoryStore';

const UpdateInventory = ({ isOpen, onClose, inventory }) => {
    const MAX_FILE_SIZE_MB = 2;
    const {fetchResources} = useInventoryStore();
    const [isSubmitting,setIsSubmitting] = useState(false)

    const [formData, setFormData] = useState({
      inventory_date: '',
      material_state: '',
      material_status: '',
      observation: '',
      material_description: '',
      material_localisation: '',
      material_image_top: null,
      material_image_down:  null,
      material_image_left:null,
      material_image_right: null,
    });

    useEffect(() => {
        if (inventory) {
            setFormData({
                inventory_id: inventory.id || '',
                inventory_date: inventory.inventory_date || "",
                material_state: inventory.material_state || "",
                material_status: inventory.material_status || "",
                observation: inventory.observation || "",
                material_description: inventory.material_description || "",
                material_localisation: inventory.material_localisation || "",
                material_image_top: inventory.image_top || null,
                material_image_down: inventory.image_down || null,
                material_image_left: inventory.image_left || null,
                material_image_right: inventory.image_right || null,
            });
        }
    }, [inventory]);
    

    const [stateOptions, setStateOptions] = useState([]);
    const [images, setImages] = useState({
        material_image_top: null,
        material_image_down: null,
        material_image_left: null,
        material_image_right: null,
    });
    const [previewImages, setPreviewImages] = useState({
        image_top: null,
        image_down: null,
        image_left: null,
        image_right: null,
    });

    useEffect(() => {
        const fetchMaterialModelsSatateOptions = async () => {
            try {
                const responseState = await api.get('/commons/getMaterialAttributes');
                setStateOptions(responseState.data.status ? responseState.data.attributes?.state || [] : []);
            } catch (error) {
                setStateOptions([]);
            }
        };
        fetchMaterialModelsSatateOptions();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formDataToSend = new FormData();
        
        // Ajouter tous les champs sauf les images
        Object.keys(formData).forEach(key => {
            if (!['material_image_top', 'material_image_down', 'material_image_left', 'material_image_right'].includes(key)) {
                formDataToSend.append(key, formData[key] || '');
            }
        });
    
        // Gestion des images
        const imageFields = ['material_image_top', 'material_image_down', 'material_image_left', 'material_image_right'];
        imageFields.forEach(field => {
            // Si une nouvelle image est sélectionnée
            if (images[field]) {
                formDataToSend.append(field, images[field]);
            }
            // Si on veut conserver l'image existante (pour PUT)
            else if (inventory?.[field] && !previewImages[field]) {
                // On envoie l'URL existante comme string
                formDataToSend.append(field, inventory[field]);
            }
        });
    
        try {
            setIsSubmitting(true)
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            };
    
            let response;
            // Mise à jour avec PUT
            formDataToSend.append("_method","PUT")
            response = await api.post(`/inventories/${inventory.id}`, formDataToSend, config);
    
            if (response.data.status) {
                showSuccessToast({title:response.data.message} );
                fetchResources(); // Rafraîchir la liste
                onClose(); // Fermer le modal
            } else {
                Swal.fire("Erreur", response.data.message || "Une erreur est survenue", "error");
            }
        } catch (error) {
            console.error("Erreur lors de l'enregistrement :", error);
            Swal.fire(
                "Erreur",
                error.response?.data?.message || "Une erreur est survenue lors de l'enregistrement",
                "error"
            );
        }finally {
            setIsSubmitting(false)
        }
    };

    const handleFileChange = (e, id) => {
        const file = e.target.files[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            Swal.fire("Erreur", "Le fichier doit être une image (JPEG, PNG, etc.)", "error");
            return;
        }

        const fileSizeMB = file.size / (1024 * 1024);
        if (fileSizeMB > MAX_FILE_SIZE_MB) {
            Swal.fire(
                "Taille maximale dépassée",
                `L'image est trop grande (${fileSizeMB.toFixed(2)} Mo). Maximum: ${MAX_FILE_SIZE_MB} Mo`,
                "error"
            );
            return;
        }

        const previewUrl = URL.createObjectURL(file);
        setPreviewImages(prev => ({ ...prev, [id]: previewUrl }));
        setImages(prev => ({ ...prev, [id]: file }));
    };

    const getImageSource = (id) => {
        if (previewImages[id]) return previewImages[id];
        if (inventory?.[id]) return inventory[id];
        return null;
    };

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

    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <>
            <div style={OVERLAY_STYLES} onClick={onClose} role="dialog" className="custom_modal-overlay" />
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
                        <h5 className="card-title"> Mise à jour d'un inventaire </h5>
                    </div>
                    <div className="card-body">
                        <div className="row my-2">
                            <div className="col">
                                <label>Date de réalisation</label>
                                <input
                                    name="inventory_date"
                                    className="form-control"
                                    type='datetime-local'
                                    value={formData?.inventory_date || ""}
                                    onChange={(e) => setFormData({ ...formData, inventory_date: e.target.value })}
                                    placeholder="Nom de désignation"
                                    required
                                />
                            </div>
                            <div className="col">
                                <label>État du matériel</label>
                                <select
                                    name="material_state"
                                    className="form-control"
                                    value={formData?.material_state || ""}
                                    onChange={(e) => setFormData({ ...formData, material_state: e.target.value })}
                                    required
                                >
                                    <option value="">Sélectionner l'état</option>
                                    {stateOptions.map((option, index) => (
                                        <option key={index} value={option}>{option}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="row my-2">
                            <div className="col">
                                <label>Statut du matériel</label>
                                <select
                                    name="material_status"
                                    className="form-control"
                                    value={formData?.material_status || ""}
                                    onChange={(e) => setFormData({ ...formData, material_status: e.target.value })}
                                    required
                                >
                                    <option value="">Sélectionner le statut du matériel</option>
                                    {['Présent','Abscent'].map((status,index) => (
                                        <option key={index} value={status}>
                                            {status}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="col">
                                <label htmlFor='material_localisation'>Localisation</label>
                                <textarea
                                    name="material_localisation"
                                    rows={1}
                                    className="form-control"
                                    value={formData?.material_localisation || ""}
                                    onChange={(e) => setFormData({ ...formData, material_localisation: e.target.value })}
                                    placeholder="Localisation du matériel"
                                />
                            </div>
                        </div>

                        <div className="row my-2">
                            <div className="col">
                                <label>Observation</label>
                                <textarea
                                    name="observation"
                                    rows={1}
                                    className="form-control"
                                    value={formData?.observation || ""}
                                    onChange={(e) => setFormData({ ...formData, observation: e.target.value })}
                                    placeholder="Observation"
                                />
                            </div>
                            <div className="col">
                                <label htmlFor='material_descritpion'>Description du matériel</label>
                                <textarea
                                    name="material_descritpion"
                                    rows={1}
                                    className="form-control"
                                    value={formData?.material_descritpion || ""}
                                    onChange={(e) => setFormData({ ...formData, material_descritpion: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Upload & Preview des images */}
                        <div className="container-fluid mt-2">
                            <div className="row mt-2">
                                <div className="col-12">
                                    <h5 className="text-center mb-4">Galerie de l'inventaire</h5>
                                </div>
                            </div>

                            <div className="row justify-content-center">
                                {optionsImages.map(({ id, label }) => {
                                    const imageSrc = getImageSource(id);
                                    return (
                                        <div className="col-md-3 col-sm-6 mb-1" key={id}>
                                            <div className="card h-100">
                                                <div className="card-body text-center p-2">
                                                    <label htmlFor={id} className="d-block cursor-pointer">
                                                        <div className="image-container" style={{
                                                            height: "100px",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                            backgroundColor: "#f8f9fa",
                                                            borderRadius: "5px",
                                                            overflow: "hidden",
                                                        }}>
                                                            {imageSrc ? (
                                                                <img
                                                                    src={imageSrc}
                                                                    alt={label}
                                                                    className="img-fluid"
                                                                    style={{
                                                                        maxHeight: "100%",
                                                                        maxWidth: "100%",
                                                                        objectFit: "contain"
                                                                    }}
                                                                />
                                                            ) : (
                                                                <i className="fas fa-image" style={{ fontSize: "3rem", color: "#6c757d" }}></i>
                                                            )}
                                                        </div>

                                                        <div className="btn btn-sm btn-outline-primary w-100 mb-0">
                                                            {imageSrc ? "Changer l'" : "Ajouter l'"} {label}
                                                        </div>

                                                        <input
                                                            type="file"
                                                            id={id}
                                                            accept="image/*"
                                                            onChange={(e) => handleFileChange(e, id)}
                                                            style={{ display: "none" }}
                                                        />
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="row">
                                <div className="col-12 text-center text-muted">
                                    <small>Taille maximale par image: {MAX_FILE_SIZE_MB} Mo</small>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card-footer">
                        <div className="d-flex justify-content-end">
                            <button className="btn btn-secondary mx-1" onClick={onClose}>Fermer</button>
                        <button 
                            className="btn btn-info mx-1" 
                            onClick={handleSubmit}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                            ) : "Mettre à jour"}
                        </button>
                        </div>
                    </div>
                </div>
            </div>
        </>,
        document.getElementById('portal')
    );
};

export default UpdateInventory;
