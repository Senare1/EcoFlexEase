import React from 'react';
import { Link } from 'react-router-dom';

const Forbidden = () => {
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light px-3">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-md-10 col-sm-12 text-center">
            
            {/* Illustration animée */}
            <div className="mb-4 position-relative">
              <div className="position-absolute top-0 start-50 translate-middle-x mt-n5">
                <div className="spinner-grow text-danger opacity-25" style={{ width: '4rem', height: '4rem' }} role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
              <i className="fas fa-ban fa-5x text-danger mb-3" style={{ 
                filter: 'drop-shadow(0 0 12px rgba(220, 53, 69, 0.3))',
                animation: 'pulse 2s infinite'
              }}></i>
            </div>
            
            {/* Code d'erreur */}
            <h1 className="display-1 fw-bold text-gradient-danger mb-2">403</h1>
            
            {/* Message principal */}
            <div className="mb-4">
              <h2 className="fs-2 mb-1">
                <span className="text-danger fw-bold">Accès refusé!</span>
              </h2>
              <p className="lead text-muted mb-4">
                Vous n'avez pas les permissions nécessaires pour accéder à cette page.
              </p>
            </div>
            
            {/* Explications supplémentaires */}
            <div className="card shadow-sm mb-4 border-0">
              <div className="card-body">
                <p className="mb-3 fw-semibold">Raisons possibles :</p>
                <ul className="list-unstyled mb-0">
                  <li className="mb-2">
                    <i className="fas fa-times-circle text-danger me-2"></i>
                    Votre compte ne dispose pas des droits nécessaires
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-times-circle text-danger me-2"></i>
                    Votre session a peut-être expiré
                  </li>
                  <li>
                    <i className="fas fa-times-circle text-danger me-2"></i>
                    Accès restreint à certaines fonctionnalités
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Boutons d'action */}
            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 mb-4">
              <Link to="/gesflo/home" className="btn btn-primary btn-lg px-4 py-2">
                <i className="fas fa-home me-2"></i> Retour à l'accueil
              </Link>
              <Link to="/" className="btn btn-outline-danger btn-lg px-4 py-2">
                <i className="fas fa-sign-in-alt me-2"></i> Se connecter
              </Link>
              <button className="btn btn-outline-secondary btn-lg px-4 py-2" onClick={() => window.history.back()}>
                <i className="fas fa-arrow-left me-2"></i> Retour
              </button>
            </div>
            
            {/* Support */}
            <div className="mt-5">
              <p className="text-muted small">
                Besoin d'accéder à cette ressource ? 
                <a href="/contact" className="text-decoration-none ms-1">Contactez l'administrateur</a>
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Styles intégrés pour l'animation */}
      <style>
        {`
          .text-gradient-danger {
            background: linear-gradient(45deg, #dc3545, #fd7e14);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            text-fill-color: transparent;
            filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.1));
          }
          
          .card {
            border-radius: 12px;
            background: rgba(220, 53, 69, 0.03);
          }
          
          .btn {
            border-radius: 8px;
            transition: all 0.3s ease;
          }
          
          .btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
          }
          
          @keyframes pulse {
            0% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.05); opacity: 0.9; }
            100% { transform: scale(1); opacity: 1; }
          }
        `}
      </style>
    </div>
  );
};

export default Forbidden;