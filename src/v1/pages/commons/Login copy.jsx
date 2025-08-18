import React, { useState, useEffect, useCallback } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import axios from "axios";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";

const texts = ["connectez-vous", "authentifiez-vous", "accédez à votre espace"];

const Login = () => {
  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState({});
  const [authError, setAuthError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentText, setCurrentText] = useState(texts[0]);

  const navigate = useNavigate();

  // ✅ Validation isolée et stable
  const validate = useCallback((data) => {
    const newErrors = {};
    if (!data.identifier) newErrors.identifier = "Veuillez entrer votre identifiant";
    if (!data.password) newErrors.password = "Veuillez entrer votre mot de passe";
    return newErrors;
  }, []);

  // ✅ handleChange optimisé → plus besoin de dépendre de errors
  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => {
      if (prev[name]) {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      }
      return prev;
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");

    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await axios.post(
        `${import.meta.env.REACT_APP_API_URL}/login`,
        {
          identifier: formData.identifier,
          password: formData.password,
        },
        { withCredentials: true }
      );

      const { user, access_token } = response.data;

      // Sauvegarde du token
      Cookies.set("access_token", access_token, {
        expires: formData.rememberMe ? 7 : 1,
      });

      // Sauvegarde de l'identifiant si "se souvenir"
      if (formData.rememberMe) {
        Cookies.set("rememberedIdentifier", formData.identifier, { expires: 7 });
      } else {
        Cookies.remove("rememberedIdentifier");
      }

      // Redirection selon le rôle
      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "user") {
        navigate("/user");
      } else {
        navigate("/");
      }
    } catch (error) {
      setAuthError("Identifiants invalides. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ✅ Récupération identifiant depuis cookies
  useEffect(() => {
    const rememberedIdentifier = Cookies.get("rememberedIdentifier");
    if (rememberedIdentifier) {
      setFormData((prev) => ({
        ...prev,
        identifier: rememberedIdentifier,
        rememberMe: true,
      }));
    }
  }, []);

  // ✅ Animation du texte
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % texts.length;
      setCurrentText(texts[index]);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 p-6">
      <div className="bg-white shadow-2xl rounded-2xl flex flex-col md:flex-row w-full max-w-4xl overflow-hidden">
        
        {/* Section gauche */}
        <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-blue-600 to-purple-700 text-white w-1/2 p-10">
          <h2 className="text-4xl font-bold mb-6">Bienvenue</h2>
          <p className="text-lg mb-8">{currentText}</p>
          <img
            src="/login-illustration.svg"
            alt="Login Illustration"
            className="w-3/4"
          />
        </div>

        {/* Section droite */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Connexion
          </h2>

          {authError && (
            <div className="bg-red-100 text-red-600 text-sm p-3 rounded-lg mb-4">
              {authError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Identifiant */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Identifiant
              </label>
              <div className="flex items-center border rounded-lg px-3 py-2">
                <FaUser className="text-gray-400 mr-2" />
                <input
                  type="text"
                  name="identifier"
                  value={formData.identifier}
                  onChange={handleChange}
                  className="w-full focus:outline-none"
                  placeholder="Email ou nom d'utilisateur"
                />
              </div>
              {errors.identifier && (
                <p className="text-red-500 text-xs mt-1">{errors.identifier}</p>
              )}
            </div>

            {/* Mot de passe */}
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Mot de passe
              </label>
              <div className="flex items-center border rounded-lg px-3 py-2">
                <FaLock className="text-gray-400 mr-2" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full focus:outline-none"
                  placeholder="••••••••"
                />
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm text-gray-600">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="mr-2"
                />
                Se souvenir de moi
              </label>
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Mot de passe oublié ?
              </a>
            </div>

            {/* Bouton */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
            >
              {isSubmitting ? "Connexion en cours..." : "Se connecter"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
