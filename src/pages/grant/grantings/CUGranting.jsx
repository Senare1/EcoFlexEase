import React, { useEffect, useState } from 'react';
import { beneficiaryTypeOptions, CLOSE_BUTTON_STYLES, MODAL_STYLES, optionsImages, OVERLAY_STYLES } from '../../../components/constants/constants';
import ReactDOM from 'react-dom';
import '../../../../src/assets/css/modal_animation.css';
import 'react-tabs/style/react-tabs.css';
import api from '../../../services/api';
import Swal from 'sweetalert2';
import showSuccessToast from '../../../components/ui/ui/showSuccessToast';
import useGrantingStore from './GrantingStore';
import Select from 'react-select';

const CUGranting = ({ isOpen, onClose, granting = null, material = null }) => {

    //Definir la taille maximum
    const MAX_FILE_SIZE_MB = 2;

    // Initialisation des données
    useEffect(() => {
        if (granting) {
            setFormData({
                // granting_id: granting.id || null,
                material_id: granting?.material_id|| null,
                granting_date: granting?.granting_date || "",
                expire_date: granting?.expire_date || "",
                state: granting?.state || "",
                granting_motive_id: granting?.granting_motive_id || "",
                beneficiary_id: granting?.beneficiary_id || "",
                beneficiary_type: granting?.beneficiary_route || "",
                image_top: granting?.image_top || null,
                image_down: granting?.image_down || null,
                image_left: granting?.image_left || null,
                image_right: granting?.image_right || null,
            });
        } else if (material) {
            setFormData(prev => ({
                ...prev,
                material_id: material.id || null
            }));
        }
    }, [granting, material]);


    const { fetchResources } = useGrantingStore();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [grantingMotives, setGrantingMotives] = useState([]);
    const [stateOptions, setStateOptions] = useState([]);
    const [materials, setMaterials] = useState([]);
    const [beneficiaries, setBeneficiaries] = useState([]);

    //Gestions des erreurs
    const [errors, setErrors] = useState({
        granting_date:"",
        expire_date:""
    });
    
    //Definitions des états
    const [formData, setFormData] = useState({
        material_id:  material?.id || null,
        granting_date: granting?.granting_date ||"",
        expire_date: granting?.expire_date ||"",
        state: granting?.state || "",
        granting_motive_id: granting?.granting_motive_id ||null,
        beneficiary_id: granting?.beneficiary_id || "",
        beneficiary_type: granting?.beneficiary_route ||"",
        image_top: null,
        image_down: null,
        image_left: null,
        image_right: null,
    });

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

    // Nettoyage lors de la fermeture
    useEffect(() => {
        if (!isOpen) {
            setFormData({
                material_id: null,
                granting_date: "",
                expire_date: "",
                state: "",
                granting_motive_id: null,
                beneficiary_id: null,
                beneficiary_type: "",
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
            setErrors({
                expire_date:''
            })
        }
    }, [isOpen]);

    // Chargement des données
    useEffect(() => {
        const fetchData = async () => {
            try {
                const [responseState, responseMotive, responseMaterial] = await Promise.all([
                    api.get('/commons/getMaterialAttributes'),
                    api.get('/granting_motives'),
                    api.get('/materials')
                ]);
                setStateOptions(responseState.data.status ? responseState.data.attributes?.state : []);
                setGrantingMotives(responseMotive.data.status ? responseMotive.data.granting_motives : []);
                setMaterials(responseMaterial.data.status ? responseMaterial.data.materials : []);
            } catch (error) {
                console.error("Erreur lors du chargement des données:", error);
                setStateOptions([]);
                setGrantingMotives([]);
                setMaterials([]);
            }
        };

        fetchData();
    }, []);

    // Chargement des bénéficiaires en fonction du type
    useEffect(() => {
        const fetchBeneficiaries = async () => {
            if (!formData.beneficiary_type) return;
            
            try {
                    const response = await api.get(`/${formData.beneficiary_type}`)                
                    if (response.data.status) {
                    setBeneficiaries(response.data[formData.beneficiary_type] || []);
                }
            } catch (error) {
                console.error("Erreur lors du chargement des bénéficiaires:", error);
                setBeneficiaries([]);
            }
        };

        fetchBeneficiaries();
    }, [formData.beneficiary_type]);

    //Validation des champs
    const handleExpireDate = (e) => {
        const selectedDate = e.target.value;
    
        if (selectedDate <= formData.granting_date) {
            setErrors({ ...errors, expire_date: "La date d'expiration doit être postérieure à la date d'octroi" });
            setFormData({ ...formData, expire_date: "" });
        } else {
            setErrors({ ...errors, expire_date: null });
            setFormData({ ...formData, expire_date: selectedDate });
        }
    };

      useEffect(()=>{
        const now = new Date();
        const defaultTime = now.toISOString().slice(0,16);
        setFormData(prev => ({
            ...prev,
            granting_date: defaultTime,
        }));
    },[])
    

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const formDataToSend = new FormData();
        
        // Ajouter tous les champs sauf les images
        if(granting) {
            formDataToSend.append("state",formData["state"]);
            formDataToSend.append("granting_date",formData["granting_date"]);
            formDataToSend.append("expire_date",formData["expire_date"]);
            formDataToSend.append("granting_motive_id",formData["granting_motive_id"]);
        }else{
            Object.keys(formData).forEach(key => {
                if (!['image_top', 'image_down', 'image_left', 'image_right'].includes(key)) {
                    formDataToSend.append(key, formData[key] || '');
                }
            });
        }

        // Gestion des images
        const imageFields = ['image_top', 'image_down', 'image_left', 'image_right'];
        imageFields.forEach(field => {
            //Si une nouvelle image est selectionnée
            if (images[field]) {
                formDataToSend.append(field, images[field]);
            } 
            //Si on conserve l'ancienne image pour mise à jour
            else if (granting?.[field] && !previewImages[field]) {
                //On envoie l'URL existante comme string
                formDataToSend.append(field, granting[field]);
            }
        });

        // Debug: Afficher le contenu de FormData
        for (let pair of formDataToSend.entries()) {
            console.log(pair[0] + ':', pair[1]);
        }

        try {
            setIsSubmitting(true);
            const config = {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            };

            let response;
            if (granting) {
                // Mise à jour avec PUT
                formDataToSend.append("_method", "PUT");
                response = await api.post(`/grantings/${granting.id}`, formDataToSend, config);
            } else {
                // Création avec POST
                response = await api.post('/grantings', formDataToSend, config);
            }

            if (response.data.status) {
                showSuccessToast({title:granting ? "Octroi mis à jour avec succès" : "Octroi créé avec succès"});
                fetchResources();
                onClose();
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
        } finally {
            setIsSubmitting(false);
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
        if (granting?.[id]) return granting[id];
        return null;
    };

    //Gestion du montage du composant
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

    //N'affiche pas la modale tant que le prop isOpen est en false ou non défini
    if (!isOpen) return null;

    //Rendre la modale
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
                        <h5 className="card-title">{granting ? "Mise à jour d'un octroi" : "Création d'un nouvel octroi"}</h5>
                    </div>
                    <div className="card-body">
                        <div className="row my-2">
                            <div className="col">
                                <label htmlFor='material_id'>Matériel à octroyer <span className='text-danger fw-bold'>*</span></label>
                                <Select
                                    id="material_id"
                                    name="material_id"
                                    options={materials.map(option => ({
                                        value: option.id,
                                        label: option.designation_name || option.code_immobilisation,
                                    }))}
                                    value={materials.map(option => ({
                                        value: option.id,
                                        label: option.designation_name || option.code_immobilisation,
                                    })).find(opt => opt.value === formData.material_id)}
                                    onChange={(selectedOption) => 
                                        setFormData({...formData, material_id: selectedOption?.value || ""})
                                    }
                                    placeholder="Sélectionner un matériel"
                                    classNamePrefix="select"
                                    noOptionsMessage={() => "Aucun matériel disponible"}
                                    isDisabled={!!granting}
                                />
                            </div>
                            <div className="col">
                                <label>État lors de l'octroi<span className='text-danger fw-bold'>*</span></label>
                                <select
                                    name="state"
                                    className="form-control"
                                    value={formData.state}
                                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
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
                                <label>Nature du bénéficiaire <span className='text-danger fw-bold'>*</span></label>
                                <select
                                    name="beneficiary_type"
                                    className="form-control"
                                    value={formData.beneficiary_type}
                                    onChange={(e) => setFormData({ ...formData, beneficiary_type: e.target.value})}
                                    required
                                    isDisabled={granting ?true:false}
                                >
                                    <option value="">Sélectionner la nature</option>
                                    {beneficiaryTypeOptions.map((option, index) => (
                                        <option key={index} value={option.key}>{option.label}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col">
                                <label htmlFor='beneficiary_id'>Bénéficiaire <span className='text-danger fw-bold'>*</span></label>
                                <Select
                                    id="beneficiary_id"
                                    name="beneficiary_id"
                                    options={beneficiaries.map(option => ({
                                            value: option.id,
                                            label: option.name || option.fullName || option.number
                                    }))}
                                    value={beneficiaries
                                        .map(option => ({
                                          value: option.id,
                                          label: option.name || option.fullName || option.number
                                        }))
                                        .find(opt => opt.value === formData.beneficiary_id)}
                                    onChange={(selectedOption) => 
                                        setFormData({...formData, beneficiary_id: selectedOption?.value || ""})
                                    }
                                    placeholder="Sélectionner un bénéficiaire"
                                    classNamePrefix="select"
                                    noOptionsMessage={() => "Aucun bénéficiaire disponible"}
                                    isDisabled={!formData.beneficiary_type || !!granting}
                                />
                            </div>
                        </div>
                        
                        <div className="row my-2">
                            <div className="col">
                                <label htmlFor='granting_date'>Date d'octroi</label>
                                <input
                                    type="datetime-local"
                                    name="granting_date"
                                    className="form-control"
                                    value={formData.granting_date}
                                    onChange={(e) => setFormData({ ...formData, granting_date: e.target.value })}
                                />
                            </div>
                            <div className="col">
                                <label htmlFor='expire_date'>Date d'expiration</label>
                                <input
                                    type="datetime-local"
                                    name="expire_date"
                                    className="form-control"
                                    value={formData.expire_date}
                                    onChange={(e) => handleExpireDate(e)}
                                    min={formData.granting_date}
                                    disabled={!formData.granting_date}
                                />
                                {errors.expire_date && <div className='text-muted'><span className='text-danger text-muted fw-none'>{errors.expire_date}</span></div>}
                            </div>
                        </div>

                        <div className="row my-2">
                            <div className="col">
                                <label htmlFor='granting_motive_id'>Motif de l'octroi <span className='text-danger fw-bold'>*</span></label>
                                <Select
                                    id="granting_motive_id"
                                    name="granting_motive_id"
                                    options={grantingMotives.map(option => ({
                                        value: option.id,
                                        label: option.name,
                                    }))}
                                    value={grantingMotives.map(option => ({
                                        value: option.id,
                                        label: option.name,
                                    })).find(opt => opt.value === formData.granting_motive_id)}
                                    onChange={(selectedOption) => 
                                        setFormData({...formData, granting_motive_id: selectedOption?.value || ""})
                                    }
                                    placeholder="Sélectionner un motif"
                                    classNamePrefix="select"
                                    noOptionsMessage={() => "Aucun motif disponible"}
                                    isDisabled={!!granting}
                                />
                            </div>
                        </div>

                        {/* Upload & Preview des images */}
                        <div className="container-fluid mt-2">
                            <div className="row">
                                <div className="col-12">
                                    <h5 className="text-center mb-2">Galerie du matériel</h5>
                                </div>
                            </div>

                            <div className="row justify-content-center">
                                {optionsImages.map(({ id, label }) => {
                                    const imageSrc = getImageSource(id);
                                    return (
                                        <div className="col-md-3 col-sm-6" key={id}>
                                            <div className="card">
                                                <div className="card-body text-center p-1">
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

                                                        <div className="btn btn-sm btn-outline-primary w-100">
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
                                ) : granting ? "Modifier" : "Ajouter"}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>,
        document.getElementById('portal')
    );
};

export default CUGranting;