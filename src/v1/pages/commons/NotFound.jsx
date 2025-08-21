import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../components/contexts/AuthContext';
import redirectUser from '../../services/redirectUser';

const NotFound = () => {
  const {user} = useAuth()
  // const role = user.Ressource.nomressource
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="text-center">
        <div className="mb-4">
          <i className="fas fa-exclamation-triangle fa-5x text-warning"></i>
        </div>
        <h1 className="display-1 fw-bold">404</h1>
        <p className="fs-3"> 
          <span className="text-danger">Oops!</span> Page non trouvée.
        </p>
        <p className="lead">
          La page que vous cherchez n'existe pas ou a été déplacée.
        </p>
        <Link to={``} className="btn btn-primary mt-3">
          <i className="fas fa-home mr-2"></i> Retour à l'accueil
        </Link>
      </div>
    </div>
  );
};

export default NotFound;