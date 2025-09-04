import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../../services/api";


const ShowRole = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [role, setRole] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Récupération de l'ID depuis le state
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
          setRole(response.data.role);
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

  if (loading) {
    return <p>Chargement des données...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <section className="content">
      <div className="container-fluid">
        <div className="row mt-4">
          <div className="col">
            <div className="card card-info">
              <div className="card-header">
                <h3 className="card-title">Détails du rôle</h3>
              </div>
              <div className="card-body">
                <dl className="row">
                  <dt className="col-sm-4">Nom du rôle :</dt>
                  <dd className="col-sm-8">{role?.name || "Non défini"}</dd>

                  <dt className="col-sm-4">Description :</dt>
                  <dd className="col-sm-8">
                    {role?.description || "Non définie"}
                  </dd>

                  <dt className="col-sm-4">Date de création :</dt>
                  <dd className="col-sm-8">
                    {role?.created_at
                      ? new Date(role.created_at).toLocaleString()
                      : "Non définie"}
                  </dd>

                  <dt className="col-sm-4">Dernière mise à jour :</dt>
                  <dd className="col-sm-8">
                    {role?.updated_at
                      ? new Date(role.updated_at).toLocaleString()
                      : "Non définie"}
                  </dd>
                </dl>
              </div>
              <div className="card-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => navigate("/admin/all_roles")}
                >
                  Retour à la liste
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShowRole;
