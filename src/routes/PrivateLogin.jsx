import { Outlet, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { AuthContext } from "../contexts/AuthContext.jsx";
import {redirectUser} from "../services/redirectUser.js";

const PrivateLogin = () => {
  const { token, role } = useContext(AuthContext);
  const navigate = useNavigate();
useEffect(()=>{

  if (token) return navigate(`${redirectUser(role)}`);

},[token,role,navigate])
return !token ? <Outlet /> : null;
};

export default PrivateLogin;
