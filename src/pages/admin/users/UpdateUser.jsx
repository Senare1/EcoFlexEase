import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ForeignElement from '../../../components/ui/ForeignElement';
import api from '../../../services/api';
import SuccessToast from '../../../components/ui/SuccessToast';


const UpdateUser = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [registerNumber, setRegisterNumber] = useState('');
  const [role, setRole] = useState('default');
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(true);

  // Récupérer l'ID de l'utilisateur à partir du state
  const userId = location.state?.id;

  useEffect(() => {
    if (!userId) {
      setError('ID de l\'utilisateur introuvable. Veuillez réessayer.');
      setLoading(false);
      return navigate('/admin/all_users');
    }

    // Fonction pour charger les informations de l'utilisateur
    const fetchUserDetails = async () => {
      try {
        const response = await api.get(`/users/${userId}`);
        if (response.data.status) {
          const user = response.data.user;
          setFullName(user.fullName || '');
          setEmail(user.email || '');
          setRegisterNumber(user.registerNumber || '');
          setRole(user.role_id || 'default');
        } else {
          setError('Impossible de récupérer les informations de l\'utilisateur.');
        }
      } catch (error) {
        setError('Une erreur est survenue. Veuillez réessayer.');
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [userId, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Vérification si l'email est déjà utilisé
      const existingUsers = await api.get('/users');
      const userExists = existingUsers.data.users.some(
        (user) => user.email.toLowerCase() === email.toLowerCase() && user.id !== userId
      );

      if (userExists) {
        setError('Cet agent existe déjà.');
        return;
      }

      const response = await api.put(`/users/${userId}`, {
        fullName,
        email,
        registerNumber,
        role_id: role,
      });

      if (response.data.status) {
        setShowToast(true);
        setMsg(response.data.message);
        setTimeout(() => {
          navigate('/admin/all_users');
        }, 2000);
      }
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message || 'Une erreur est survenue. Veuillez réessayer.');
      } else {
        setError('Une erreur est survenue. Veuillez réessayer.');
      }
    }
  };

  if (loading) {
    return <p>Chargement des données...</p>;
  }

  return (
    <section className="content">
      <div className="container-fluid">
        <div className="row my-4">
          {showToast && (
            <SuccessToast
              icon="success"
              title={msg}
              position="top-right"
              timer={2000}
              onClose={() => setShowToast(false)}
            />
          )}
        </div>

        <div className="row mt-3">
          <div className="col">
            <div className="card card-primary">
              <div className="card-header">
                <h3 className="card-title">Mise à jour d'un agent</h3>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="card-body">
                  <div className="row">
                    <div className="col mx-3 form-group">
                      <label htmlFor="fullName">Nom de l'agent</label>
                      <input
                        type="text"
                        name="fullName"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="form-control"
                        id="fullName"
                        placeholder="Entrez ici le nom complet"
                      />
                    </div>
                    <div className="col mx-3 form-group">
                      <label htmlFor="email">Email de l'agent</label>
                      <input
                        type="text"
                        name="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-control"
                        id="email"
                        placeholder="Entrez ici l'email"
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col mx-3 form-group">
                      <label htmlFor="registerNumber">Numéro matricule</label>
                      <input
                        type="text"
                        name="registerNumber"
                        value={registerNumber}
                        onChange={(e) => setRegisterNumber(e.target.value)}
                        className="form-control"
                        id="registerNumber"
                        placeholder="Entrez ici le matricule"
                      />
                    </div>

                    <div className="col mx-3 form-group">
                      <ForeignElement
                          route="roles"
                          label="Rôle de l'agent"
                          selectedValue={role}
                          onSelect={(selectedId) => setRole(selectedId)}
                          placeholder="Choisissez le rôle"
                      />
                    </div>
                  </div>
                </div>

                <div className="card-footer">
                  <button type="submit" className="btn btn-success">
                    Mettre à jour
                  </button>
                </div>

                {error && <p style={{ color: 'red' }}>{error}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpdateUser;
