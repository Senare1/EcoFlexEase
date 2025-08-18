import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../components/contexts/AuthContext";

const PrivateRoute = ({ allowedRoles }) => {
  const { user, loading, logout, refreshAccessToken } = useAuth();
  const [validationChecked, setValidationChecked] = useState(false);

  const {pathname} = useLocation();

  useEffect(() => {
    const validateAuth = async () => {
      try {
        // Si le contexte est déjà en train de charger, on attend
        if (loading) return;

        // Si pas d'utilisateur mais token présent, tentative de rafraîchissement
        if (!user && localStorage.getItem('accessToken')) {
          const newToken = await refreshAccessToken();
          if (!newToken) throw new Error('Refresh token failed');
        }
        
        setValidationChecked(true);
      } catch (error) {
        console.error('Authentication validation failed:', error);
        logout();
        setValidationChecked(true);
      }
    };

    validateAuth();
  }, [user, loading, logout, refreshAccessToken]);

  // Affichage pendant le chargement
  if (loading || !validationChecked) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{height: "100vh"}}>
        <div className="text-center">
          <i className="fas fa-spinner fa-spin fa-3x"></i>
          <p>Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  // Redirection si non authentifié
  if (!user) {
    return <Navigate to="/" state={{ from: pathname }} replace />;
  }

  // Vérification des rôles autorisés
  const normalizedUserRole = user.Ressource?.nomressource.toLowerCase();
  const isAllowed = allowedRoles 
    ? allowedRoles.some(role => role.toLowerCase() === normalizedUserRole)
    : true;

  if (!isAllowed) {
    return <Navigate to="/forbidden" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;