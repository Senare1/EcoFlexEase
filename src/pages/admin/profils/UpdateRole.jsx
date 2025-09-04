import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../../services/api";
import SuccessToast from "../../../components/ui/SuccessToast";


const UpdateRole = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  // Récupérer l'ID du state
  const id = location.state?.id;

  useEffect(() => {
    if (!id) {
      setError("ID du rôle introuvable. Veuillez réessayer.");
      setLoading(false);
      return navigate("/admin/all_roles"); // Redirection si l'ID est manquant
    }

    const fetchRoleDetails = async () => {
      try {
        const response = await api.get(`/roles/${id}`);
        if (response.data.status) {
          const role = response.data.role;
          setName(role.name || "");
          setDescription(role.description || "");
        } else {
          setError("Impossible de récupérer les informations du rôle.");
        }
      } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
      } finally {
        setLoading(false);
      }
    };

    fetchRoleDetails();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await api.put(`/roles/${id}`, { name, description });
      if (response.data.status) {
        setShowToast(true);
        setMsg(response.data.message);
        setTimeout(() => {
          navigate("/admin/all_roles");
        }, 2000);
      }
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message || "Une erreur est survenue. Veuillez réessayer.");
      } else {
        setError("Une erreur est survenue. Veuillez réessayer.");
      }
    }
  };

  if (loading) {
    return <p>Chargement des données...</p>;
  }

  return (
    <section className="content">
      <div className="container-fluid">
        <div className="row my-4">
          {showToast && (
            <SuccessToast
              icon="success"
              title={msg}
              position="top-right"
              timer={2000}
              onClose={() => setShowToast(false)}
            />
          )}
        </div>
        <div className="row mt-3">
          <div className="col">
            <div className="card card-primary">
              <div className="card-header">
                <h3 className="card-title">Mise à jour d'un rôle</h3>
              </div>
              <form action="" method="post" onSubmit={handleSubmit}>
                <div className="card-body">
                  <div className="col mx-3 form-group">
                    <label htmlFor="name">Nom du rôle</label>
                    <input
                      type="text"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="form-control"
                      id="name"
                      placeholder="Entrez ici le nom"
                    />
                  </div>
                  <div className="col mx-3 form-group">
                    <label htmlFor="description">Description du rôle</label>
                    <textarea
                      name="description"
                      className="form-control"
                      id="description"
                      placeholder="Entrez une description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                  </div>
                </div>
                <div className="card-footer">
                  <button type="submit" className="btn btn-success">
                    Mettre à jour
                  </button>
                </div>
                {error && <p style={{ color: "red" }}>{error}</p>}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpdateRole;
