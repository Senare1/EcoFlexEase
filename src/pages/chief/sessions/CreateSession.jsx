import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import useSessionStore from './SessionStore';
import api from '../../../services/api';
import ModaleBody from '../../../components/modals/ModaleBody';
import showSuccessToast from '../../../components/ui/ui/showSuccessToast';

const CreateSession = ({ isOpen, onClose, onSuccess }) => {
  const { fetchResources } = useSessionStore();

  const [formData, setFormData] = useState({
    name: '',
    start_date: '',
    end_date: '',
    goals: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    start_date: '',
    end_date: '',
    general: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleEscape);
      // Réinitialiser le formulaire quand la modale s'ouvre
      setFormData({
        name: '',
        start_date: '',
        end_date: '',
        goals: ''
      });
      setErrors({
        name: '',
        start_date: '',
        end_date: '',
        general: ''
      });
    }

    return () => {
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const validateForm = () => {
    let isValid = true;
    const newErrors = {
      name: '',
      start_date: '',
      end_date: '',
      general: ''
    };

    // Validation du nom
    if (!formData.name.trim()) {
      newErrors.name = 'Le nom de la session est requis';
      isValid = false;
    } else if (formData.name.length > 100) {
      newErrors.name = 'Le nom ne doit pas dépasser 100 caractères';
      isValid = false;
    }

    // Validation de la date de début
    if (!formData.start_date) {
      newErrors.start_date = 'La date de début est requise';
      isValid = false;
    } else {
      const startDate = new Date(formData.start_date);
      const now = new Date();
      
    //   if (startDate < now) {
    //     newErrors.start_date = 'La date de début ne peut pas être dans le passé';
    //     isValid = false;
    //   }
    }

    // Validation de la date de fin (si remplie)
    if (formData.end_date) {
      const startDate = new Date(formData.start_date);
      const endDate = new Date(formData.end_date);
      
      if (endDate <= startDate) {
        newErrors.end_date = 'La date de fin doit être après la date de début';
        isValid = false;
      }
    }

    // Validation des missions
    if (formData.goals && formData.goals.length > 500) {
      newErrors.goals = 'Les missions ne doivent pas dépasser 500 caractères';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setIsSubmitting(true);
      const formDataToSend = new FormData();
      
      Object.entries(formData).forEach(([key, value]) => {
        if (value) formDataToSend.append(key, value);
      });

      const config = {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      };

      for (let pair of formDataToSend.entries()) {
        console.log(pair[0] + ':', pair[1]);
    }

      const response = await api.post('/inventory_sessions', formDataToSend, config);

      if (response.data.status) {
        showSuccessToast("Session créée avec succès");
        await fetchResources();
        onClose();
        if (onSuccess) onSuccess();
      } else {
        setErrors(prev => ({
          ...prev,
          general: response.data.message || "Erreur lors de la création de la session"
        }));
      }
    } catch (error) {
      console.error("Erreur lors de la création :", error);
      const errorMessage = error.response?.data?.message || 
            error.response?.data?.error || 
            "Une erreur est survenue lors de la création";
      
      setErrors(prev => ({
        ...prev,
        general: errorMessage
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <ModaleBody onClose={onClose}>
      <div className="card mt-1">
        <div className="card-header card-primary bg-primary text-white">
          <h5 className="card-title">Nouvelle session d'inventaire</h5>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="card-body">
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor='name' className='form-label'>
                  Nom de la session <span className='text-danger'>*</span>
                </label>
                <input
                  name="name"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Nom de la session"
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>
              
              <div className="col-md-6">
                <label htmlFor='start_date' className='form-label'>
                  Date d'ouverture <span className='text-danger'>*</span>
                </label>
                <input
                  type="datetime-local"
                  name='start_date'
                  className={`form-control ${errors.start_date ? 'is-invalid' : ''}`}
                  value={formData.start_date}
                  onChange={handleChange}
                />
                {errors.start_date && <div className="invalid-feedback">{errors.start_date}</div>}
              </div>
            </div>
            
            <div className="row mb-3">
              <div className="col-md-6">
                <label htmlFor='end_date' className='form-label'>
                  Date de clôture
                </label>
                <input
                  type="datetime-local"
                  name='end_date'
                  className={`form-control ${errors.end_date ? 'is-invalid' : ''}`}
                  value={formData.end_date}
                  onChange={handleChange}
                />
                {errors.end_date && <div className="invalid-feedback">{errors.end_date}</div>}
              </div>
              
              <div className="col-md-6">
                <label htmlFor='goals' className='form-label'>
                  Missions
                </label>
                <textarea
                  name="goals"
                  rows={1}
                  className={`form-control ${errors.goals ? 'is-invalid' : ''}`}
                  value={formData.goals}
                  onChange={handleChange}
                  placeholder="Objectifs de la session"
                />
                {errors.goals && <div className="invalid-feedback">{errors.goals}</div>}
              </div>
            </div>
            
            {errors.general && (
              <div className="alert alert-danger">
                <i className="fas fa-exclamation-circle me-2"></i>
                {errors.general}
              </div>
            )}
          </div>

          <div className="card-footer bg-transparent">
            <div className="d-flex justify-content-end">
              <button 
                type="button" 
                className="btn btn-secondary me-2" 
                onClick={onClose}
                disabled={isSubmitting}
              >
                Annuler
              </button>
              <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Création...
                  </>
                ) : (
                  <>
                    <i className="fas fa-save me-2"></i>
                    Créer la session
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </ModaleBody>
  );
};

export default CreateSession;