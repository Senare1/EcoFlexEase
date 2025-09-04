import { useContext, useState,useEffect } from "react";
import useBodyClass from "../hooks/useBodyClass";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../contexts/AuthContext";
import { redirectUser } from "../services/redirectUser";
import './../assets/css/login.css'


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const [error,setError] = useState('');
  const [loading,setLoading] = useState('');
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  const navigate = useNavigate();

  const texts = [
    "La plateforme numérique pour une gestion efficace du matériel de bureau",
    "Optimisez votre productivité avec FlexEase",
    "Solution complète de gestion des ressources"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      console.log("API_URL",process.env.REACT_APP_API_URL)
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/login`, {
        email,
        password,
      },{withCredentials:true});

      if (response.data.status) {
        login(response.data);
        navigate(redirectUser(response.data.role)); 
      } else {
        setError("Erreur de connexion",response.data.message);
      }
    } catch (error) {
      console.error("Erreur d'accès", error);
      setError(error.response.data.message);
    }finally {
      setLoading(false)
    }
  };

  
    useBodyClass("hold-transition");
    useBodyClass("login-page");
    return (
      // <div className="login-box">
      //   <div className="image">
      //     <div className="row">
      //       <div className="col">
      //         <h1><span>FlexEase</span></h1>
      //         <span>La plateforme numérique pour une gestion efficace du matériel de bureau </span>
      //       </div>
      //     </div>
      //     <div className="mt-5 card card-outline card-primary">
      //       <div className="card-header text-center">
      //         <img
      //           src="images/logo_ecobank.png"
      //           alt="Ecobank logo"
      //           height="100px"
      //           style={{ borderRadius: "50%" }}
      //         />
      //       </div>
      //       <div className="card-body">
      //         <p className="login-box-msg">Connectez-vous à votre compte</p>

      //         <form onSubmit={handleSubmit}>
      //           <div className="input-group mb-3">
      //             <input
      //               type="email"
      //               className="form-control"
      //               placeholder="Email"
      //               value={email}
      //               onChange={(e) => setEmail(e.target.value)}
      //               required
      //             />
      //             <div className="input-group-append">
      //               <div className="input-group-text">
      //                 <span className="fas fa-envelope" />
      //               </div>
      //             </div>
      //           </div>

      //           <div className="input-group mb-3">
      //             <input
      //               type="password"
      //               name="password"
      //               value={password}
      //               onChange={(e) => setPassword(e.target.value)}
      //               className="form-control"
      //               placeholder="Mot de passe"
      //               required
      //             />
      //             <div className="input-group-append">
      //               <div className="input-group-text">
      //                 <span className="fas fa-lock" />
      //               </div>
      //             </div>
      //           </div>

      //           <div className="social-auth-links text-center mt-2 mb-3">
      //             <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
      //               {loading ? "Traitement..." : "Se connecter"}
      //             </button>
      //           </div>
      //         </form>

      //         {error && <p style={{ color: "red" }}>{error}</p>}
      //       </div>
      //     </div>
      //   </div>
      // </div>
          <div className="login-box">
          {/* Deux images de fond */}
          <div className="background-image left-image"></div>
          <div className="background-image right-image"></div>
          
          {/* Overlay pour assombrir les images de fond */}
          <div className="background-overlay"></div>
          
          <div className="login-content">
            <div className="animated-header">
              <h1 className="flexease-title">
                <span className="letter">F</span>
                <span className="letter">l</span>
                <span className="letter">e</span>
                <span className="letter">x</span>
                <span className="letter">E</span>
                <span className="letter">a</span>
                <span className="letter">s</span>
                <span className="letter">e</span>
              </h1>
              <div className="sliding-text-container">
                {texts.map((text, index) => (
                  <span 
                    key={index}
                    className={`sliding-text ${index === currentTextIndex ? 'active' : ''}`}
                  >
                    {text}
                  </span>
                ))}
              </div>
            </div>
    
            <div className="login-card">
              <div className="card-header">
                <img
                  src="images/logo_ecobank.png"
                  alt="Ecobank logo"
                  className="logo-image"
                />
              </div>
              <div className="card-body">
                <p className="login-message">Connectez-vous à votre compte</p>
    
                <form onSubmit={handleSubmit}>
                  <div className="input-group">
                    <div className="input-icon">
                      <span className="fas fa-envelope" />
                    </div>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
    
                  <div className="input-group">
                    <div className="input-icon">
                      <span className="fas fa-lock" />
                    </div>
                    <input
                      type="password"
                      name="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="form-input"
                      placeholder="Mot de passe"
                      required
                    />
                  </div>
    
                  <button 
                    type="submit" 
                    className="login-button" 
                    disabled={loading}
                  >
                    {loading ? (
                      <span className="loading-spinner"></span>
                    ) : (
                      "Se connecter"
                    )}
                  </button>
                </form>
    
                {error && <p className="error-message">{error}</p>}
              </div>
            </div>
          </div>
        </div>
  );
}

export default Login;