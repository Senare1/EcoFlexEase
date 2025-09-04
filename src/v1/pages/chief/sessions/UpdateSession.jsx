import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import useSessionStore from './SessionStore';
import api from '../../../services/api';
import ModaleBody from '../../../components/modals/ModaleBody';
import showSuccessToast from '../../../components/ui/ui/showSuccessToast';

const UpdateSession = ({ isOpen, onClose, inventory_session }) => {
  const { fetchResources } = useSessionStore();

  const [formData, setFormData] = useState({
    name: '',
    start_date: '',
    end_date: '',
    goals: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (inventory_session) {
      setFormData({
        name: inventory_session.name || '',
        start_date: inventory_session.start_date ? formatDateTimeForInput(inventory_session.start_date) : '',
        end_date: inventory_session.end_date ? formatDateTimeForInput(inventory_session.end_date) : '',
        goals: inventory_session.goals || ''
      });
    }
  }, [inventory_session]);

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

  const formatDateTimeForInput = (dateString) => {
    const date = new Date(dateString);
    const isoString = date.toISOString();
    return isoString.substring(0, 16); // Format YYYY-MM-DDTHH:MM
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.name.trim()) {
      setError("Le nom de la session est requis.");
      return;
    }

    if (!formData.start_date) {
      setError("La date d'ouverture est requise.");
      return;
    }

    try {
      setIsSubmitting(true);
      const formDataToSend = new FormData();
      
      Object.entries(formData).forEach(([key, value]) => {
        if (value) formDataToSend.append(key, value);
      });

      if (inventory_session) {
        formDataToSend.append('_method', 'PUT');
        const response = await api.post(`/inventory_sessions/${inventory_session.id}`, formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        showSuccessToast({title:response.data.message || "Session mise à jour avec succès"});
      }

      await fetchResources();
      onClose();
    } catch (error) {
      console.error("Erreur :", error);
      const errorMessage = error.response?.data?.message || 
                         error.response?.data?.error || 
                         "Une erreur est survenue lors de la mise à jour.";
      setError(errorMessage);
      
      // Optionnel: afficher une alerte SweetAlert pour les erreurs graves
      if (!error.response) {
        Swal.fire('Erreur', 'Problème de connexion au serveur', 'error');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <ModaleBody onClose={onClose}>
      <div className="card mt-1">
        <div className="card-header card-primary bg-primary">
          <h5 className="card-title text-white">Mise à jour d'une session</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row my-2">
              <div className="col-md-6 mb-3">
                <label htmlFor="name" className="form-label">
                  Nom de la session <span className="text-danger fw-bold">*</span>
                </label>
                <input
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Nom de la session"
                  required
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="start_date" className="form-label">
                  Date d'ouverture <span className="text-danger fw-bold">*</span>
                </label>
                <input
                  type="datetime-local"
                  name="start_date"
                  className="form-control"
                  value={formData.start_date}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="end_date" className="form-label">
                  Date de clôture
                </label>
                <input
                  type="datetime-local"
                  name="end_date"
                  className="form-control"
                  value={formData.end_date}
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6 mb-3">
                <label htmlFor="goals" className="form-label">
                  Missions
                </label>
                <textarea
                  name="goals"
                  rows={1}
                  className="form-control"
                  value={formData.goals}
                  onChange={handleChange}
                  placeholder="Mission de la session"
                />
              </div>
            </div>
            
            {error && (
              <div className="alert alert-danger mt-3">
                <i className="fas fa-exclamation-circle me-2"></i>
                {error}
              </div>
            )}
            
            <div className="card-footer d-flex justify-content-end bg-transparent pt-3 px-0">
              <button 
                type="button" 
                className="btn btn-secondary mx-2" 
                onClick={onClose}
                disabled={isSubmitting}
              >
                Fermer
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    En cours...
                  </>
                ) : (
                  "Mettre à jour"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </ModaleBody>
  );
};

export default UpdateSession;