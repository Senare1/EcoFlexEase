import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Forgot = () => {
  const [email, setEmail] = useState("");
    const [error,setError] = useState('');

    const handleSubmit = async (e) => {
    e.preventDefault();

    }

  return (
            <div className="login-box">
            <div className="mt-5 card card-outline card-primary">
                <div className="card-header text-center">
                    <img
                        src="images/logo192.png"
                        alt="Sanlam Logo"
                        height="40px"
                        style={{ borderRadius: "50%" }}
                    />
                    <span style={{"color":"gray",marginLeft:'20px',fontSize:'25px'}}>GestFlo</span>
                </div>
                <div className="card-body">
                    <p className="login-box-msg">Mot de passe oublié ? Vous pouvez facilement le réinitilialiser ici.</p>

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


                        <div className="social-auth-links text-center mt-2 mb-3">
                            <button type="submit" className="btn btn-primary btn-block">
                                Soumettre
                            </button>
                        </div>
                        <div className="text-center">
                            <p><Link to='/' className="text-center">Se connecter</Link></p>
                        </div>
                    </form>
                    {error && <p style={{color:'red'}}>{error}</p>}
                </div>
            </div>
        </div>
  )
}

export default Forgot