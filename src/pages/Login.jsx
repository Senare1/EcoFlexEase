import { useContext, useEffect, useState } from "react";
import useBodyClass from "../hooks/useBodyClass";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../contexts/AuthContext";


const redirectUser = (role) => {
  switch (role.toLowerCase()) {
    case "administrateur":
      return "/admin/dash";
    case "employé":
      return "/employee/dash";
    case "responsable octroi":
      return "/grant/dash";
    case "inventoriste":
      return "/inventor/dash";
    case "chef inventoriste":
    case "chef d'inventaire":
      return "/chief/dash";
    default:
      return "/";
  }
};


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const [error,setError] = useState('');
  const [loading,setLoading] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true)
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/login", {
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
      console.error("Erreur :", error);
      setError(error.response.data.message);
    }finally {
      setLoading(false)
    }
  };

  
    useBodyClass("hold-transition");
    useBodyClass("login-page");
    return (
      <div className="login-box">
        <div className="mt-5 card card-outline card-primary">
          <div className="card-header text-center">
            <img
              src="images/logo_ecobank.png"
              alt="Ecobank logo"
              height="100px"
              style={{ borderRadius: "50%" }}
            />
          </div>
          <div className="card-body">
            <p className="login-box-msg">Connectez-vous à votre compte</p>

            <form onSubmit={handleSubmit}>
              <div className="input-group mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-envelope" />
                  </div>
                </div>
              </div>

              <div className="input-group mb-3">
                <input
                  type="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="form-control"
                  placeholder="Mot de passe"
                  required
                />
                <div className="input-group-append">
                  <div className="input-group-text">
                    <span className="fas fa-lock" />
                  </div>
                </div>
              </div>

              <div className="social-auth-links text-center mt-2 mb-3">
                <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                  {loading ? "Traitement..." : "Se connecter"}
                </button>
              </div>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}
          </div>
        </div>
    </div>
      );
}

export default Login
