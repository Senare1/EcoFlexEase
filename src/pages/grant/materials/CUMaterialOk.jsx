import React, { useEffect, useState } from 'react'
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../src/assets/css/modal_animation.css';
import 'react-tabs/style/react-tabs.css';
import api from '../../../services/api';
import Swal from 'sweetalert2';
import useMaterialStore from './MaterialStore';
import SuccessToast from '../../../components/ui/SuccessToast';
import showSuccessToast from '../../../components/ui/ui/showSuccessToast';

const optionsImages = [
    { id: "image_top", label: "Image du haut" },
    { id: "image_down", label: "Image du bas" },
    { id: "image_left", label: "Image de gauche" },
    { id: "image_right", label: "Image de droite" },
];

const CUMaterial = ({ isOpen, onClose, material = null }) => {
    const MAX_FILE_SIZE_MB = 2;

    const {fetchResources} = useMaterialStore();

    useEffect(() => {
        if (material) {
            setFormData({
                material_id: material.id || null,
                designation_name: material.designation_name || "",
                code_immobilisation: material.code_immobilisation || "",
                state: material.state || "",
                material_model_id: material.material_model_id || "",
                acquiry_value: material.acquiry_value || "",
                acquiry_date: material.acquiry_date || "",
                localisation: material.localisation || "",
                image_top: material.image_top || null,
                image_down: material.image_down || null,
                image_left: material.image_left || null,
                image_right: material.image_right || null,
            });
        }
    }, [material]);
    

    useEffect(() => {
        if (!isOpen) {
            // Réinitialiser les champs ici
            setFormData({
                material_id: null,
                designation_name: null,
                code_immobilisation: null,
                state: null,
                material_model_id: null,
                acquiry_value: null,
                acquiry_date: null,
                localisation: null,
                image_top: null,
                image_down: null,
                image_left: null,
                image_right: null,
            });
            setImages({
                image_top: null,
                image_down: null,
                image_left: null,
                image_right: null,
            });
            setPreviewImages({
                image_top: null,
                image_down: null,
                image_left: null,
                image_right: null,
            });
        }
    }, [isOpen]);
    
    const [formData, setFormData] = useState({
        material_id: material?.id || null,
        designation_name: material?.designation_name || null,
        code_immobilisation: material?.code_immobilisation || null,
        state: material?.state || null,
        material_model_id: material?.material_model_id || null,
        acquiry_value: material?.acquiry_value || null,
        acquiry_date: material?.acquiry_date || null,
        localisation: material?.localisation || null,
        image_top:material?.image_top || null,
        image_down: material?.image_down || null,
        image_left: material?.image_left || null,
        image_right: material?.image_right || null,
    });

    const [materialModels, setMaterialModels] = useState([]);
    const [stateOptions, setStateOptions] = useState([]);
    const [images, setImages] = useState({
        image_top: null,
        image_down: null,
        image_left: null,
        image_right: null,
    });
    const [previewImages, setPreviewImages] = useState({
        image_top: null,
        image_down: null,
        image_left: null,
        image_right: null,
    });

    const endpoint = material === null ? '/materials' : `/materials/${material.id}`;
    const method = material === null ? api.post : api.put;

    useEffect(() => {
        const fetchMaterialModelsSatateOptions = async () => {
            try {
                const [responseState, responseModel] = await Promise.all([
                    api.get('/commons/getMaterialAttributes'),
                    api.get('/material_models')
                ]);
                setStateOptions(responseState.data.status ? responseState.data.attributes?.state || [] : []);
                setMaterialModels(responseModel.data.status ? responseModel.data.material_models : []);
            } catch (error) {
                setStateOptions([]);
                setMaterialModels([]);
            }
        };
        fetchMaterialModelsSatateOptions();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formDataToSend = new FormData();
        
        const imageKeys = ["image_top", "image_down", "image_left", "image_right"];

        for (const key in formData) {
            if (!imageKeys.includes(key)) {
                formDataToSend.append(key, formData[key]);
            }
        }

        for (const key in images) {
            if (images[key]) {
                formDataToSend.append(key, images[key]);
            }
        }

        for (let pair of formDataToSend.entries()) {
            console.log(pair[0] + ':', pair[1]);
        }
        

        try {
            const response = null;
            if (!material) {
            response = await api.post("/materials", formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
        }else{
            response = await api.put(`/materials/${material.id}`, formDataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
        }
            if (response.data.status) {
                setTimeout(() => {
                    showSuccessToast({ position: 'top-end' ,title:response.data.message});
                    fetchResources();
                    onClose();
                  }, 1000);
            } else {
                Swal.fire("Erreur", response.data.message, "error");
            }
        }
        catch (error) {
            console.error("Erreur lors de l'enregistrement :", error.message);
            Swal.fire("Erreur", "L'enregistrement a échoué", "error");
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
        if (material?.[id]) return `http://127.0.0.1:8000/storage/${material[id]}`;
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
                        <h5 className="card-title">{material === null ? "Page d'enregistrement d'un nouveau matériel" : "Page de mise à jour d'un matériel "}</h5>
                    </div>
                    <div className="card-body">
                        <div className="row my-2">
                            <div className="col">
                                <label>Nom de désignation <span className='text-danger fw-bold'>*</span></label>
                                <input
                                    name="designation_name"
                                    className="form-control"
                                    value={formData?.designation_name || ""}
                                    onChange={(e) => setFormData({ ...formData, designation_name: e.target.value })}
                                    placeholder="Nom de désignation"
                                    required
                                />
                            </div>

                            <div className="col">
                                <label htmlFor='code_immobilisation'>Code immobilisation <span className='text-danger fw-bold'>*</span></label>
                                <input
                                    name="code_immobilisation"
                                    className="form-control"
                                    value={formData?.code_immobilisation || ""}
                                    onChange={(e) => setFormData({ ...formData, code_immobilisation: e.target.value })}
                                    placeholder="Code immobilisation"
                                    required
                                />
                            </div>
                        </div>

                        <div className="row my-2">
                            <div className="col">
                                <label>État <span className='text-danger fw-bold'>*</span></label>
                                <select
                                    name="state"
                                    className="form-control"
                                    value={formData?.state || ""}
                                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                                    required
                                >
                                    <option value="">Sélectionner l'état</option>
                                    {stateOptions.map((option, index) => (
                                        <option key={index} value={option}>{option}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="col">
                                <label>Modèle <span className='text-danger fw-bold'>*</span> <span className='ml-3'><i className='fas fa-plus btn btn-sm btn-success rounded-pill' style={{ fontSize: '0.5rem' }}></i></span></label>
                                <select
                                    name="material_model_id"
                                    className="form-control"
                                    value={formData?.material_model_id || ""}
                                    onChange={(e) => setFormData({ ...formData, material_model_id: e.target.value })}
                                    required
                                >
                                    <option value="">Sélectionner le modèle</option>
                                    {materialModels.map((model) => (
                                        <option key={model.id} value={model.id}>
                                            {model.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="row my-2">
                            <div className="col">
                                <label>Valeur d'acquisition</label>
                                <input
                                    type="number"
                                    name="acquiry_value"
                                    className="form-control"
                                    value={formData?.acquiry_value || ""}
                                    onChange={(e) => setFormData({ ...formData, acquiry_value: e.target.value })}
                                    placeholder="Valeur d'acquisition"
                                />
                            </div>
                            <div className="col">
                                <label>Date d'acquisition</label>
                                <input
                                    type="datetime-local"
                                    name="acquiry_date"
                                    className="form-control"
                                    value={formData?.acquiry_date || ""}
                                    onChange={(e) => setFormData({ ...formData, acquiry_date: e.target.value })}
                                />
                            </div>
                        </div>

                        {material && (
                            <div className="row my-2">
                                <label htmlFor='localisation'>Localisation</label>
                                <input
                                    name="localisation"
                                    className="form-control"
                                    value={formData?.localisation || ""}
                                    placeholder="Localisation"
                                    onChange={(e) => setFormData({ ...formData, localisation: e.target.value })}
                                />
                            </div>
                        )}

                        {/* Upload & Preview des images */}
                        <div className="container-fluid mt-2">
                            <div className="row">
                                <div className="col-12">
                                    <h5 className="text-center mb-4">Galerie du matériel</h5>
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
                                                            {imageSrc ? "Changer" : "Ajouter"} {label}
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
                            <button className="btn btn-info mx-1" onClick={(e) => handleSubmit(e)}>
                                {material === null ? "Ajouter" : "Modifier"}
                            </button>
                        </div>
                    </div>
                </div>
                <div className="row">
                    {/* {formDataToSend.entries()} */}
                </div>
            </div>
        </>,
        document.getElementById('portal')
    );
};

export default CUMaterial;
