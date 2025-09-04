import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../../services/api";


const ShowUser = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [grantings, setGrantings] = useState([]);
  const [showGranting, setShowGrantings] = useState(false);
  const [occupations, setOccupations] = useState([]);

  // Récupération de l'ID depuis le state
  const id = location.state?.id;

  useEffect(() => {
    if (!id) {
      setError("ID de l'utilisateur introuvable. Veuillez réessayer.");
      setLoading(false);
      return navigate("/admin/all_users"); // Redirection si l'ID est manquant
    }

    const fetchUserDetails = async () => {
      try {
        const {data} = await api.get(`/users/${id}`);
        if (data.status) {
          setUser(data.user);
          setGrantings(data.grantings || []);
          setOccupations(data.occupations || [])
        } else {
          setError("Impossible de récupérer les informations de l'utilisateur.");
        }
      } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [id, navigate]);

  if (loading) {
    return <p>Chargement des données...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <>
    {showGranting ? (
    <section className="content">
      <div className="container-fluid">
        <div className="row mt-4">
          <div className="col">
            <div className="card card-info">
              <div className="card-header">
                <h3 className="card-title">Tous les octrois reçus</h3>
              </div>
              <div className="card-body">
                {grantings.length > 0 ? (
                  grantings.map((granting) => (
                    <dl
                      className="row bg-white table-bordered"
                      style={{ borderRadius: "10px" }}
                      key={granting.id}
                    >
                      <dt className="col-sm-4">Date d'octroi :</dt>
                      <dd className="col-sm-8">
                        {granting?.grantingDate || "Non défini"}
                      </dd>

                      <dt className="col-sm-4">
                        Date de fin d'utilisation :
                      </dt>
                      <dd className="col-sm-8">
                        {granting?.endGrantingDate || "Non défini"}
                      </dd>

                      <dt className="col-sm-4">Matériel :</dt>
                      <dd className="col-sm-8">{granting?.material || "Non défini"}</dd>


                      <dt className="col-sm-4">Motif d'octroi :</dt>
                      <dd className="col-sm-8">
                        {granting?.motive || "Non défini"}
                      </dd>
                    </dl>
                  ))
                ) : (
                  <p>Aucun octroi trouvé.</p>
                )}
              </div>
              <div className="card-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowGrantings(false)}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  ) : (
    <section className="content">
      <div className="container-fluid">
        <div className="row mt-4">
          <div className="col">
            <div className="card card-info">
              <div className="card-header">
                <h3 className="card-title">Détails de l'utilisateur</h3>
              </div>
              <div className="card-body">
                <dl className="row">
                  <dt className="col-sm-4">Nom de l'utilisateur :</dt>
                  <dd className="col-sm-8">{user?.fullName || "Non défini"}</dd>

                  <dt className="col-sm-4">Email :</dt>
                  <dd className="col-sm-8">{user?.email || "Non défini"}</dd>

                  <dt className="col-sm-4">Numéro matricule :</dt>
                  <dd className="col-sm-8">{user?.registerNumber || "Non défini"}</dd>

                  <dt className="col-sm-4">Rôle :</dt>
                  <dd className="col-sm-8">{user?.role || "Non défini"}</dd>

                  <dt className="col-sm-4">Date de création :</dt>
                  <dd className="col-sm-8">
                    {user?.created_at
                      ? new Date(user.created_at).toLocaleString()
                      : "Non définie"}
                  </dd>

                  <dt className="col-sm-4">Dernière mise à jour :</dt>
                  <dd className="col-sm-8">
                    {user?.updated_at
                      ? new Date(user.updated_at).toLocaleString()
                      : "Non définie"}
                  </dd>
                </dl>
              </div>
              <div className="card-footer">
              <div className="d-flex justify-content-between">
                    <button
                      className="btn btn-secondary"
                      onClick={() => navigate("/admin/all_users")}
                    >
                      Retour à la liste
                    </button>
                    <button
                      className="btn btn-info"
                      onClick={() => setShowGrantings(true)}
                    >
                      Voir tous les burreaux occupés
                    </button>
                    <button
                      className="btn btn-info"
                      onClick={() => setShowGrantings(true)}
                    >
                      Voir tous les octrois reçus
                    </button>
                  </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )}
    </>
  );
};

export default ShowUser;
