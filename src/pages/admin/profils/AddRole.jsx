import React, { useState } from 'react';
import SuccessToast from '../../../components/ui/SuccessToast';
import api from '../../../services/api';

const AddRole = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState(''); 
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [msg,setMsg] = useState("")


  const handleSubmit = async (e) => {

    e.preventDefault();
    setError('');
    try {
      const existingRoles = await api.get('/roles');
      const roleExists = existingRoles.data.roles.some(
        (role) => role.name.toLowerCase() === name.toLowerCase()
      );

      if (roleExists) {
        setError('Ce rôle existe déjà.');
        return;
      }


      const response = await api.post('/roles', { name, description });

      if (response.data.status) {
        setShowToast(true)
        setMsg(response.data.message)
        setName("")
        setDescription("")
      } 
    } catch (error) {
      console.error('Erreur de connexion', error.response || error);

      if (error.response) {
        setError(error.response.data.message || 'Une erreur est survenue. Veuillez réessayer.');
      } else {
        setError('Une erreur est survenue. Veuillez réessayer.');
      }
    }
  };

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
    

    <div className="row-mt-5">
      </div>
        <div className="row mt-3">
          <div className="col">
            <div className="card card-primary">
              <div className="card-header">
                <h3 className="card-title">Enregistrement d'un rôle</h3>
              </div>
              <form action="" method="post" onSubmit={handleSubmit}>
                <div className="card-body">
                  <div className="col mx-3 form-group">
                    <label htmlFor="name">Nom du rôle</label>
                    <input
                      type="text"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="form-control"
                      id="name"
                      placeholder="Entrez ici le nom"
                    />
                  </div>
                  <div className="col mx-3 form-group">
                    <label htmlFor="description">Description du rôle</label>
                    <textarea
                      name="description"
                      className="form-control"
                      id="description"
                      placeholder="Entrez une description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                  </div>
                </div>
                <div className="card-footer">
                  <button type="submit" className="btn btn-success">Soumettre</button>
                </div>
                {error && (
                  <p style={{ color: 'red' }}>
                    {error}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AddRole;
