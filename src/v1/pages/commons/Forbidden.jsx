import React from 'react';
import { Link } from 'react-router-dom';
import redirectUser from '../../services/redirectUser';
import { useAuth } from '../../components/contexts/AuthContext';

const Forbidden = () => {
  const {user} = useAuth();
  const role = user.Ressource.nomressource;
  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div className="text-center">
        <div className="mb-4">
          <i className="fas fa-ban fa-5x text-danger"></i>
        </div>
        <h1 className="display-1 fw-bold">403</h1>
        <p className="fs-3">
          <span className="text-danger">Accès refusé!</span>
        </p>
        <p className="lead">
          Vous n'avez pas les permissions nécessaires pour accéder à cette page.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to={`${redirectUser(role ?? "/")}`} className="btn btn-primary mt-3 mr-2">
            <i className="fas fa-home mr-2"></i> Accueil
          </Link>
          <Link to="/" className="btn btn-outline-secondary mt-3">
            <i className="fas fa-sign-in-alt mr-2"></i> Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Forbidden;