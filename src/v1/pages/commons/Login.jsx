import React, { useCallback } from 'react';
import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../../../assets/css/login.css'; // Assurez-vous que ce fichier contient les styles nécessaires
// import { useAuth } from '../../components/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    remember: false
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  // const { login } = useAuth();

  // Effacer les erreurs quand les champs changent
  useEffect(() => {
    setError('');
  }, [formData.username, formData.password]);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation basique
    if (!formData.username || !formData.password) {
      setError('Veuillez remplir tous les champs');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // const redirectPath = await login({
      //   username: formData.username,
      //   password: formData.password
      // });

      // Utilisez navigate pour la redirection
      // navigate(redirectPath);

      if (formData.remember) {
        localStorage.setItem('rememberedEmail', formData.email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }

    } catch (err) {
      let errorMessage = 'Échec de la connexion';

      if (err.response) {
        // Personnalisation des messages d'erreur selon le code de statut
        switch (err.response.status) {
          case 401:
            errorMessage = 'Email ou mot de passe incorrect';
            break;
          case 403:
            errorMessage = 'Compte désactivé ou non autorisé';
            break;
          case 500:
            errorMessage = 'Erreur serveur, veuillez réessayer plus tard';
            break;
          default:
            errorMessage = err.response.data?.message || errorMessage;
        }
      } else if (err.request) {
        errorMessage = 'Pas de réponse du serveur';
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Remplir l'email si "Se souvenir de moi" était coché
  useEffect(() => {
    const rememberedEmail = localStorage.getItem('rememberedEmail');
    if (rememberedEmail) {
      setFormData(prev => ({
        ...prev,
        email: rememberedEmail,
        remember: true
      }));
    }
  }, []);

  // Animation texte défilant
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const texts = [
    "Découvrez une expérience utilisateur exceptionnelle",
    "Accédez à toutes vos données en toute sécurité",
    "Rejoignez notre communauté de professionnels"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        {/* Partie gauche - Description */}
        <div className="col-lg-6 d-none d-lg-flex login-left-section p-5">
          <div className="w-100 d-flex flex-column justify-content-center">
            <h1 className="display-4 fw-bold mb-4 text-white">
              Bienvenue sur <span className="text-primary">GesFlo</span>
            </h1>

            <div className="mb-4" style={{ height: '80px' }}>
              <p className="h4 text-white animate-text">
                {texts[currentTextIndex]}
              </p>
            </div>

            <div className="d-flex gap-4 mb-5">
              <div className="flex-grow-1">
                <img
                  src="images/vehicule_new.jpeg"
                  alt="Illustration 1"
                  className="img-fluid rounded shadow-lg"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              </div>
              <div className="flex-grow-1">
                <img
                  src="images/vehicule_assure.jpeg"
                  alt="Illustration 2"
                  className="img-fluid rounded shadow-lg"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
              </div>
            </div>

            <div className="d-flex gap-3">
              <div className="bg-primary rounded-circle p-3">
                <i className="bi bi-shield-lock fs-2 text-white"></i>
              </div>
              <div className="text-white">
                <h5>Sécurité renforcée</h5>
                <p className="mb-0">Protection avancée de vos données</p>
              </div>
            </div>
          </div>
        </div>

        {/* Partie droite - Formulaire */}
        <div className="col-lg-6 d-flex align-items-center justify-content-center p-4">
          <div className="w-100" style={{ maxWidth: '450px' }}>
            <div className="text-center mb-5">
              <img
                src="/logo.png"
                alt="Logo"
                width="80"
                className="mb-3"
              />
              <h2 className="fw-bold">Connexion</h2>
              <p className="text-muted">Entrez vos identifiants pour accéder à votre compte</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="username" className="form-label fw-bold">
                  <i className="bi bi-person-fill me-2 text-primary"></i>
                  Email ou Téléphone
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-at"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="username"
                    name='username'
                    placeholder="email@exemple.com ou 0612345678"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label fw-bold">
                  <i className="bi bi-lock-fill me-2 text-primary"></i>
                  Mot de passe
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-key"></i>
                  </span>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    id="password"
                    name='password'
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                    disabled={loading}
                  />
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    aria-label="Afficher le mot de passe"
                  >
                    <i className="bi bi-eye"></i>
                  </button>
                </div>
                <div className="d-flex justify-content-end mt-2">
                  <a href="#forgot-password" className="text-decoration-none small">
                    Mot de passe oublié ?
                  </a>
                </div>
              </div>

              <div className="d-grid mb-3">
                <button className="btn btn-primary btn-lg fw-bold" type="submit">
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Se connecter
                </button>
              </div>

              <div className="text-center">
                <p className="text-muted">
                  Pas encore de compte ?{' '}
                  <a href="#register" className="text-primary fw-bold text-decoration-none">
                    S'inscrire
                  </a>
                </p>
              </div>

              <div className="d-flex justify-content-center gap-3 mt-4">
                <button className="btn btn-outline-primary rounded-circle p-2">
                  <i className="bi bi-google fs-5"></i>
                </button>
                <button className="btn btn-outline-primary rounded-circle p-2">
                  <i className="bi bi-facebook fs-5"></i>
                </button>
                <button className="btn btn-outline-primary rounded-circle p-2">
                  <i className="bi bi-twitter fs-5"></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;