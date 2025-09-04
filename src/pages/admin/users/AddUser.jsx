import React, { useState } from 'react';
import api from '../../../services/api';
import SuccessToast from '../../../components/ui/SuccessToast';
import ForeignElement from '../../../components/ui/ForeignElement';

const AddUser = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [registerNumber,setRegisterNumber] = useState();
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("default");
  const [passwordConfirmation,setPasswordConfirmation] = useState("");
  const [error, setError] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [msg,setMsg] = useState("")

  const handleSubmit = async (e) => {

    e.preventDefault();
    setError('');
    try {
      const existingUsers = await api.get('/users');
      const userExists = existingUsers.data.users.some(
        (user) => user.email.toLowerCase() === email.toLowerCase()
      );

      if (userExists) {
        setError('Cet agent existe déjà.');
        return;
      }


      const response = await api.post('/users', { fullName, email, registerNumber,password,password_confirmation:passwordConfirmation, role_id:role });

      if (response.data.status) {
        setShowToast(true)
        setMsg(response.data.message)
        setFullName("")
        setEmail("")
        setRole("default")
        setRegisterNumber("")
        setPassword("")
        setPasswordConfirmation("")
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
                <h3 className="card-title">Enregistrement d'un agent</h3>
              </div>
              <form action="" method="post" onSubmit={handleSubmit}>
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
                          id="name"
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
                      <label htmlFor="registerNumber">Numero matricule de l'agent</label>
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

                    <div className="col form-group mx-3">
                      <ForeignElement
                          route="roles"
                          label="Rôle"
                          selectedValue={role}
                          onSelect={setRole}
                          placeholder="Choissisez le rôle"
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col mx-3 form-group">
                      <label htmlFor="password">Mot de passe</label>
                      <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-control"
                        id="password"
                        placeholder="Entrez ici le mot de passe"
                      />
                    </div>
                    <div className="col mx-3 form-group">
                      <label htmlFor="passwordConfirmation">Confirmer le mot de passe</label>
                      <input
                        type="password"
                        name="passwordConfirmation"
                        value={passwordConfirmation}
                        onChange={(e) => setPasswordConfirmation(e.target.value)}
                        className="form-control"
                        id="passwordConfirmation"
                        placeholder="Entrez ici le mot de passe de confirmation"
                      />
                    </div>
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

export default AddUser;
