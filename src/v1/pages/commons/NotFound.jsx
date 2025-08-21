import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6 text-center">
            {/* Illustration animée */}
            <div className="mb-4 position-relative">
              <div className="position-absolute top-0 start-50 translate-middle">
                <div className="spinner-grow text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
              <i className="fas fa-exclamation-triangle fa-5x text-warning mb-3" style={{ filter: 'drop-shadow(0 0 10px rgba(255, 193, 7, 0.5))' }}></i>
            </div>
            
            {/* Code d'erreur avec effet */}
            <h1 className="display-1 fw-bold text-gradient-primary">404</h1>
            
            {/* Message principal */}
            <div className="mb-4">
              <p className="fs-3 mb-1"> 
                <span className="text-danger fw-bold">Oops!</span> Page non trouvée.
              </p>
              <p className="lead text-muted">
                La page que vous cherchez n'existe pas ou a été déplacée.
              </p>
            </div>
            
            {/* Suggestions */}
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <p className="mb-2 fw-semibold">Vous pouvez :</p>
                <ul className="list-unstyled mb-0">
                  <li className="mb-1">• Vérifier l'URL dans la barre d'adresse</li>
                  <li className="mb-1">• Utiliser la recherche</li>
                  <li>• Consulter notre centre d'aide</li>
                </ul>
              </div>
            </div>
            
            {/* Boutons d'action */}
            <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
              <Link to="/gesflo/home" className="btn btn-primary btn-lg px-4 py-2">
                <i className="fas fa-home me-2"></i> Retour à l'accueil
              </Link>
              <button className="btn btn-outline-secondary btn-lg px-4 py-2" onClick={() => window.history.back()}>
                <i className="fas fa-arrow-left me-2"></i> Retour arrière
              </button>
            </div>
            
            {/* Support */}
            <div className="mt-5">
              <p className="text-muted small">Besoin d'aide ? <a href="/contact" className="text-decoration-none">Contactez notre support</a></p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Styles intégrés pour l'animation */}
      <style>
        {`
          .text-gradient-primary {
            background: linear-gradient(45deg, #0d6efd, #0dcaf0);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            text-fill-color: transparent;
            filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.1));
          }
          
          .card {
            border: none;
            border-radius: 12px;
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
            0% { transform: scale(1); }
            50% { transform: scale(1.05); }
            100% { transform: scale(1); }
          }
          
          .fa-exclamation-triangle {
            animation: pulse 2s infinite;
          }
        `}
      </style>
    </div>
  );
};

export default NotFound;