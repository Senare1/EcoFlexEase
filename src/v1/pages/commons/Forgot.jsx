import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Forgot = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulation d'un appel API
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Ici vous ajouterez votre logique de réinitialisation réelle
      if (email) {
        setIsSubmitted(true);
        setError('');
      } else {
        setError('Veuillez entrer une adresse email valide');
      }
    } catch (err) {
      setError('Une erreur est survenue. Veuillez réessayer.',err);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="container d-flex align-items-center justify-content-center min-vh-100 py-5">
      <div className="row w-100 justify-content-center">
        <div className="col-md-8 col-lg-6 col-xl-5">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-header bg-transparent border-0 text-center pt-4">
              <div className="d-flex justify-content-center align-items-center mb-3">
                <img
                  src="images/logo192.png"
                  alt="Sanlam Logo"
                  height="50px"
                  className="rounded-circle me-2"
                />
                <span className="text-primary fs-3 fw-bold">GestFlo</span>
              </div>
              <h3 className="card-title mb-0">Réinitialisation du mot de passe</h3>
            </div>
            
            <div className="card-body px-4 px-md-5 py-4">
              {!isSubmitted ? (
                <>
                  <p className="text-muted text-center mb-4">
                    Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
                  </p>

                  <form onSubmit={handleSubmit}>
                    <div className="form-group mb-4">
                      <div className="input-group input-group-lg">
                        <span className="input-group-text bg-light border-end-0">
                          <i className="bi bi-envelope-fill text-muted"></i>
                        </span>
                        <input
                          type="email"
                          className="form-control border-start-0 ps-2"
                          placeholder="Adresse email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          disabled={isLoading}
                        />
                      </div>
                    </div>

                    <div className="d-grid gap-2 mb-3">
                      <button 
                        type="submit" 
                        className="btn btn-primary btn-lg rounded-3 py-2 fw-semibold"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Traitement...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-paper-plane me-2"></i> 
                            Envoyer le lien de réinitialisation
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                  
                  {error && (
                    <div className="alert alert-danger d-flex align-items-center mt-3" role="alert">
                      <i className="fas fa-exclamation-circle me-2"></i>
                      <div>{error}</div>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-3">
                  <div className="mb-4">
                    <i className="fas fa-check-circle text-success" style={{ fontSize: '3.5rem' }}></i>
                  </div>
                  <h4 className="text-success mb-3">Email envoyé !</h4>
                  <p className="text-muted">
                    Un lien de réinitialisation a été envoyé à <strong>{email}</strong>. 
                    Veuillez vérifier votre boîte de réception.
                  </p>
                  <div className="alert alert-info mt-4" role="alert">
                    <i className="fas fa-info-circle me-2"></i>
                    Si vous ne recevez pas l'email dans quelques minutes, vérifiez votre dossier spam.
                  </div>
                </div>
              )}
              
              <div className="text-center mt-4">
                <Link to="/" className="text-decoration-none">
                  <i className="fas fa-arrow-left me-2"></i> 
                  Retour à la page de connexion
                </Link>
              </div>
            </div>
            
            <div className="card-footer bg-transparent border-0 text-center pb-4">
              <p className="text-muted small mb-0">
                Besoin d'aide ? <a href="/contact" className="text-decoration-none">Contactez le support</a>
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Styles intégrés */}
      <style>
        {`
          .card {
            border: none;
            overflow: hidden;
          }
          
          .input-group-text {
            transition: all 0.3s ease;
          }
          
          .form-control:focus {
            box-shadow: none;
            border-color: #0d6efd;
          }
          
          .form-control:focus + .input-group-text {
            border-color: #0d6efd;
          }
          
          .btn {
            transition: all 0.3s ease;
          }
          
          .btn:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
          }
          
          .input-group:focus-within {
            box-shadow: 0 0 0 0.2rem rgba(13, 110, 253, 0.25);
            border-radius: 0.375rem;
          }
        `}
      </style>
    </div>
  );
}

export default Forgot;