import { useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {redirectUser} from "../services/redirectUser";
import LoadingSpinner from "../components/ui/LoadingSpinner";
import { useAuth } from "../components/contexts/AuthContext";

const PrivateLogin = () => {
  const { user, loading, logout, refreshAccessToken } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (loading) return; // Ne rien faire pendant le chargement initial

    const checkAuthAndRedirect = async () => {
      try {
        // Si l'utilisateur est déjà connecté (user existe)
        if (user) {
          const role = user.Ressource.nomressource; // Le rôle est maintenant dans user depuis fetchUserProfile
          const redirectPath = redirectUser(role);
          
          // Éviter la boucle de redirection si déjà sur la bonne page
          if (location.pathname !== redirectPath) {
            navigate(redirectPath, { replace: true });
          }
          return;
        }

        // Si pas d'utilisateur mais token présent, tenter un rafraîchissement
        const token = localStorage.getItem('accessToken');
        if (token) {
          const newToken = await refreshAccessToken();
          if (newToken) {
            // Le contexte mettra à jour l'user automatiquement
            return;
          }
        }
      } catch (error) {
        console.error("Redirection error:", error);
        logout(); // Nettoyer en cas d'erreur
      }
    };

    checkAuthAndRedirect();
  }, [user, loading, navigate, location.pathname, refreshAccessToken, logout]);

  if (loading) {
    return <LoadingSpinner />;
  }

  // Afficher les routes enfants seulement si pas d'utilisateur connecté
  return !user ? <Outlet /> : null;
};

export default PrivateLogin;