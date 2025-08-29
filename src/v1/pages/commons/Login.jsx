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

  // Carrousel
  const carouselItems = [
    { id: 1, image: "images/carroussel_1.jpeg" },
    { id: 2, image: "images/carroussel_2.jpeg" },
    { id: 3, image: "images/carroussel_3.jpeg" },
    { id: 4, image: "images/carroussel_4.jpeg" },
    { id: 5, image: "images/carroussel_5.jpeg" }
  ];

  // Texte animé
  const texts = [
    "Bienvenue sur notre plateforme de gestion",
    "Simplifiez vos opérations en toute sérénité",
    "Vos données sont sécurisées et accessibles"
  ];
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  // Animation texte
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [texts.length]);

  // Validation
  const validate = useCallback(() => {
    const newErrors = {};
    if (!formData.username) newErrors.username = 'Identifiant requis';
    if (formData.password.length < 5) newErrors.password = '5 caractères minimum';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // HandleChange
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  }, [errors]);

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const redirectPath = await login({
        email: formData.username,
        password: formData.password
      });
      navigate(redirectPath);

      if (formData.remember) {
        document.cookie = `rememberedUsername=${encodeURIComponent(formData.username)}; Secure; SameSite=Strict; max-age=${30 * 24 * 60 * 60}`;
      }
    } catch (error) {
      console.error('Login error:', error);
      setAuthError("Identifiants incorrects. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Auto-fill si remember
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

  return (
    <div className="container-fluid vh-100">
      <div className="row h-100">
        
        {/* Partie gauche */}
        <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-between login-left-section px-4 py-2 text-white">
          
          {/* Texte animé */}
          <div className='text-center'>
            <h1 className="display-5 fw-bold mb-3">
              Bienvenue sur <span className="text-primary">GesFlo</span>
            </h1>
            <p key={currentTextIndex} className="h4 animate-text">
              {texts[currentTextIndex]}
            </p>
          </div>

          {/* Carrousel */}
          <div id="loginCarousel" className="carousel slide flex-grow-1 mt-2" data-bs-ride="carousel">
            <div className="carousel-inner h-100">
              {carouselItems.map((item, index) => (
                <div key={item.id} className={`carousel-item h-100 ${index === 0 ? "active" : ""}`}>
                  <img
                    src={item.image}
                    alt={`Illustration ${index + 1}`}
                    className="d-bloc w-100 h-100"
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              ))}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#loginCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#loginCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>

          {/* Bloc sécurité */}
          <div className="d-flex align-items-center gap-3">
            <div className="bg-primary rounded-circle p-3">
              <i className="bi bi-shield-lock fs-3 text-white"></i>
            </div>
            <div>
              <h5 className="mb-1">Sécurité renforcée</h5>
              <p className="mb-0 small text-light">
                Protection avancée de vos données.
              </p>
            </div>
          </div>
        </div>

        {/* Partie droite (formulaire) */}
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
