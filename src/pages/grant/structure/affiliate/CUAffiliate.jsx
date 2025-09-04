import React, { useEffect, useState } from 'react'
import ModaleBody from '../../../../components/modals/ModaleBody'
import api from '../../../../services/api';
import Swal from 'sweetalert2';
import useAffiliateStore from './AffiliateStore';
import showSuccessToast from '../../../../components/ui/ui/showSuccessToast';
import Select from 'react-select';

const CUAffiliate = ({isOpen,onClose,affiliate=null}) => {

    useEffect(()=>{
        if(affiliate) {
            setFormData({
                name:affiliate.name || null,
                country_id:affiliate.country_id || null,
                email:affiliate.email || null
            })
            setError("")
        }
    },[affiliate]);

    useEffect(()=>{
        if(!isOpen) {
            setFormData({
                name:null,
                country_id:null,
                email:null
            })
            setError("")
        }
    },[isOpen]);

    const {fetchResources} = useAffiliateStore();

        const [formData, setFormData] = useState({
            name:affiliate?.name || null,
            name:affiliate?.country_id || null,
            name:affiliate?.email || null
        });
        const [countries,setCountries] = useState([]);
        const [isSubmitting,setIsSubmitting] = useState(false);
        const [error,setError] = useState("");

    useEffect(() => {
        const fetchCountryOptions = async () => {
            try {
                const [responseCountries] = await Promise.all([
                    api.get('/countries')
                ]);
                setCountries(responseCountries.data.status ? responseCountries.data.countries || [] : []);
            } catch (error) {
                setCountries([]);
            }
        };
        fetchCountryOptions();
    }, []);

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formDataToSend = new FormData();
        
        // Ajouter tous les champs sauf les images
        Object.keys(formData).forEach(key => {
            formDataToSend.append(key, formData[key] || '');
        });
    
        // Debug: Afficher le contenu de FormData
        for (let pair of formDataToSend.entries()) {
            console.log(pair[0] + ':', pair[1]);
        }

        if(!formDataToSend.name || !formDataToSend.country || !formDataToSend.email) { 
            setError("Tous les champs sont requis.");
        }else {
            try {
                setIsSubmitting(true)
                const config = {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                };
                
                let response;
                if(!formDataToSend.name || !formDataToSend.country || !formDataToSend.email) Swal.showValidationMessage("Tous les champs sont requis.")

                if (affiliate) {
                    // Mise à jour avec PUT
                    formDataToSend.append("_method","PUT")
                    response = await api.post(`/affiliates/${affiliate.id}`, formDataToSend, config);
                } else {
                    // Création avec POST
                    response = await api.post('/affiliates', formDataToSend, config);
                }

                if (response.data.status) {
                    showSuccessToast(affiliate ? "Matériel mis à jour avec succès" : "Matériel créé avec succès");
                    fetchResources(); // Rafraîchir la liste
                    onClose(); // Fermer le modal
                } else {
                    setError("Erreur", response.data.message || "Une erreur est survenue", "error");
                }
            } catch (error) {
                console.error("Erreur lors de l'enregistrement :", error);
                setError( error.response?.data?.message || "Une erreur est survenue lors de l'enregistrement");
            }finally {
                setIsSubmitting(false)
            }
        }
    };
    return (
        <ModaleBody onClose={onClose}>
            <div className="card mt-1" style={{overflow:'scroll'}}>
                <div className="card-header card-primary bg-primary">
                    <h5 className="card-title">{affiliate === null ? "Page d'enregistrement d'une nouvelle filiale" : "Page de mise à jour d'une filiale "}</h5>
                </div>
                <div className="card-body">
                    <div className="row my-2">
                        <div className="col">
                            <label htmlFor='name' className='form-label'>Nom de la filiale <span className='text-danger fw-bold'>*</span></label>
                            <input
                                name="name"
                                className="form-control"
                                value={formData?.name || ""}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Nom de la filiale"
                                required
                            />
                        </div>
                        <div className="col">
                            <label htmlFor='email' className='form-label'>Email de la filiale <span className='text-danger fw-bold'>*</span></label>
                            <input
                                name="email"
                                className="form-control"
                                value={formData?.email || ""}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="Email de la filiale"
                                required
                            />
                        </div>
                        </div>
                        <div className="row">
                        <div className="col">
                            <label>Pays de la filiale <span className='text-danger fw-bold'>*</span></label>
                        <Select
                            id="granting_motive_id"
                            name="granting_motive_id"
                            options={countries.map(option => ({
                                value: option.id,
                                label: option.name,
                            }))}
                            value={countries.map(option => ({
                                value: option.id,
                                label: option.name,
                            })).find(opt => opt.value === formData.country_id)}
                            onChange={(selectedOption) => 
                                setFormData({...formData, country_id: selectedOption?.value || ""})
                            }
                            placeholder="Sélectionner le pays"
                            classNamePrefix="select"
                            noOptionsMessage={() => "Aucun pays disponible"}
                        />
                        </div>
                    </div>
                    {error && <div className="row">
                        <p className='text-danger border rounded p-1'>{error}</p>
                        </div>
                    }   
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
                        ) : affiliate ? "Modifier" : "Ajouter"}
                    </button>
                    </div>
                </div>
            </div>
        </ModaleBody>
  )
}

export default CUAffiliate
