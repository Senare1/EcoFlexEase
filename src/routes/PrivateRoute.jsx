import { Navigate, Outlet } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext.jsx";
import axios from "axios";

const PrivateRoute = ({ allowedRoles }) => {
  const { token, role, logout ,setUser} = useContext(AuthContext);
  const [isValid, setIsValid] = useState(null);

  useEffect(() => {
    const checkTokenValidity = async () => {
      if (!token) {
        setIsValid(false);
        return;
      }

      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        // const response = await axios.get(`http://127.0.0.1:8000/api/me`, {
        //   headers: { Authorization: `Bearer ${token}` },
        // });
        setIsValid(true);
        setUser(response.data.user)
      } catch (error) {
        setIsValid(false);
        logout();
      }
    };

    checkTokenValidity();
  }, [token]);

  if (isValid === null) return   <div className="text-center">
  <i className="fas fa-spinner fa-spin fa-3x"></i>
  <p>Chargement en cours...</p>
</div>;

  if (!isValid) return <Navigate to="/" />;
  if (!role || !allowedRoles.includes(role.toLowerCase())) return <Navigate to="/forbidden" />;

  return <Outlet />;
};

export default PrivateRoute;
