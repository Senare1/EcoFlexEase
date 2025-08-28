import React, { useState, useEffect, useCallback } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import '../../../assets/css/login.css';
import { useAuth } from '../../components/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    remember: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [authError, setAuthError] = useState(null);

  // Données pour le carrousel
  const carouselItems = [
    {
      id: 1,
      image: "images/carroussel_1.jpeg",
    },
    {
      id: 2,
      image: "images/carroussel_2.jpeg",
    },
    {
      id: 3,
      image: "images/carroussel_3.jpeg",
    },
    {
      id: 4,
      image: "images/carroussel_4.jpeg",
    },
    {
      id: 5,
      image: "images/carroussel_5.jpeg",
    }
  ];

  //Animation texte défilant
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const texts = [
    "Découvrez une expérience utilisateur exceptionnelle",
    "Accédez à toutes vos données en toute sécurité",
    "Rejoignez notre communauté de professionnels"
  ];

  //Validation des champs
  const validate = useCallback(() => {
    const newErrors = {};
    if (!formData.username) newErrors.username = 'Identifiant requis';
    if (formData.password.length < 5) newErrors.password = '5 caractères minimum';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

 // Gestion des changements de formulaire
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
   // Effacer l'erreur quand on modifie le champ
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  }, [errors]);

  //Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    try {
     const redirectPath = await login({
        email: formData.username,
        password: formData.password
      });

        // Utilisez navigate pour la redirection
        navigate(redirectPath);
      
     // Gestion du "Se souvenir de moi" avec des cookies sécurisés
      if (formData.remember) {
        document.cookie = `rememberedUsername=${encodeURIComponent(formData.username)}; Secure; SameSite=Strict; max-age=${30 * 24 * 60 * 60}`;
      }
      
     // Redirection gérée par le contexte Auth
    } catch (error) {
      console.error('Login error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  ///Remplir l'identifiant si "Se souvenir de moi" était coché
  useEffect(() => {
    const rememberedUsername = document.cookie
      .split('; ')
      .find(row => row.startsWith('rememberedUsername='))
      ?.split('=')[1];

    if (rememberedUsername) {
      setFormData(prev => ({
        ...prev,
        username: decodeURIComponent(rememberedUsername),
        remember: true
      }));
    }
  }, []);

  //Animation texte défilant
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [texts.length]);

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        {/* Partie gauche - Description avec Carrousel */}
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

            {/* Carrousel Bootstrap */}
            <div id="loginCarousel" className="carousel slide mb-5" data-bs-ride="carousel">
              {/* Indicateurs */}
              <div className="carousel-indicators">
                {carouselItems.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    data-bs-target="#loginCarousel"
                    data-bs-slide-to={index}
                    className={index === 0 ? "active" : ""}
                    aria-current={index === 0 ? "true" : "false"}
                    aria-label={`Slide ${index + 1}`}
                  ></button>
                ))}
              </div>
              
              {/* Contenu du carrousel */}
              <div className="carousel-inner rounded shadow-lg">
                {carouselItems.map((item, index) => (
                  <div key={item.id} className={`carousel-item ${index === 0 ? "active" : ""}`}>
                    <img
                      src={item.image}
                      alt="Logo illustratif"
                      className="d-block w-100"
                      style={{ height: '350px', objectFit: 'cover' }}
                    />
                    <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Contrôles de navigation */}
              <button className="carousel-control-prev" type="button" data-bs-target="#loginCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon bg-success" aria-hidden="true"></span>
                <span className="visually-hidden">Précédent</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#loginCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon bg-success" aria-hidden="true"></span>
                <span className="visually-hidden">Suivant</span>
              </button>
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

            <form onSubmit={handleSubmit} noValidate>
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
                    className={`form-control form-control-lg ${errors.username ? 'is-invalid' : ''}`}
                    id="username"
                    name="username"
                    placeholder="email@exemple.com ou 0612345678"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    disabled={isSubmitting}
                    aria-describedby="usernameError"
                  />
                  {errors.username && (
                    <div id="usernameError" className="invalid-feedback">
                      {errors.username}
                    </div>
                  )}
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
                    className={`form-control form-control-lg ${errors.password ? 'is-invalid' : ''}`}
                    id="password"
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    autoComplete="current-password"
                    disabled={isSubmitting}
                    aria-describedby="passwordError"
                  />
                  
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    aria-label="Afficher le mot de passe"
                    disabled={isSubmitting}
                  >
                    <i className="bi bi-eye"></i>
                  </button>
                  {errors.password && (
                    <div id="passwordError" className="invalid-feedback">
                      {errors.password}
                    </div>
                  )}
                </div>
                <div className="d-flex justify-content-end mt-2">
                  <a href="/forgot-password" className="text-decoration-none small">
                    Mot de passe oublié ?
                  </a>
                </div>
              </div>

              <div className="form-check mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="remember"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
                <label className="form-check-label" htmlFor="remember">
                  Se souvenir de moi
                </label>
              </div>

              {authError && (
                <div className="alert alert-danger" role="alert">
                  {authError}
                </div>
              )}

              <div className="d-grid mb-3">
                <button
                  className="btn btn-primary btn-lg fw-bold"
                  type="submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Connexion...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Se connecter
                    </>
                  )}
                </button>
              </div>

              <div className="d-flex justify-content-center gap-3 mt-4">
                <button
                  className="btn btn-outline-primary rounded-circle p-2"
                  type="button"
                  disabled={isSubmitting}
                >
                  <i className="bi bi-google fs-5"></i>
                </button>
                <button
                  className="btn btn-outline-primary rounded-circle p-2"
                  type="button"
                  disabled={isSubmitting}
                >
                  <i className="bi bi-facebook fs-5"></i>
                </button>
                <button
                  className="btn btn-outline-primary rounded-circle p-2"
                  type="button"
                  disabled={isSubmitting}
                >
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