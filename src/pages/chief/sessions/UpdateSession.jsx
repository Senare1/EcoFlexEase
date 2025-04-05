import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../../services/api';
import SuccessToast from '../../../components/ui/SuccessToast';

const UpdateSession = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [start_date, setStartDate] = useState("");
  const [end_date, setEndDate] = useState("");
  const [goals, setGoals] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);

  // Récupérer l'ID du state
  const id = location.state?.id;

  useEffect(() => {
    if (!id) {
      setError("ID de la session introuvable. Veuillez réessayer.");
      setLoading(false);
      return navigate("/chief/all_sessions"); // Redirection si l'ID est manquant
    }

    const fetchSessionDetails = async () => {
      try {
        const response = await api.get(`/inventory_sessions/${id}`);
        if (response.data.status) {
          const session = response.data.inventory_session;
          setStartDate(session.start_date || "");
          setGoals(session.goals || "");
          setEndDate(session.end_date);
          setName(session.name || "")
        } else {
          setError("Impossible de récupérer les informations de la session.");
        }
      } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
      } finally {
        setLoading(false);
      }
    };

    fetchSessionDetails();
  }, [id, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (end_date && (end_date <= start_date)) {
      setError("La date de fin de la session doit être postérieure à la date de début.");
      return;
    }
    setLoading(true);

    try {
      const response = await api.put(`/inventory_sessions/${id}`, { name,start_date,end_date, goals });
      if (response.data.status) {
        setShowToast(true);
        setMsg(response.data.message);
        setTimeout(() => {
          navigate("/chief/all_sessions");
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
                <h3 className="card-title">Mise à jour d'une session</h3>
              </div>
              <form action="" method="post" onSubmit={handleSubmit}>
                <div className="card-body">

                <div className="row mx-auto my-2">
                    <div className="col form-group">
                        <label htmlFor="name">Nom de la session </label>
                        <input
                            type="text"
                            name="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="form-control"
                            id="name"
                            placeholder="Entrez ici le nom de la session"
                        />
                    </div>
                </div>

                <div className="row mx-auto my-2">
                  <div className="col mx-3 form-group">
                    <label htmlFor="start_date">Date d'ouverture de la session </label>
                    <input
                      type="text"
                      name="start_date"
                      value={start_date}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="form-control"
                      id="start_date"
                      placeholder="Entrez ici la date d'ouverture"
                    />
                  </div>
                  <div className="col mx-3 form-group">
                    <label htmlFor="end_date">Date de clôture de la session </label>
                    <input
                      type="text"
                      name="end_date"
                      value={end_date}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="form-control"
                      id="end_date"
                      placeholder="Entrez ici la date de clôture"
                    />
                  </div>
                  </div>
                  <div className="col mx-3 form-group">
                    <label htmlFor="goals">Mission pour cette session</label>
                    <textarea
                      name="goals"
                      className="form-control"
                      id="goals"
                      placeholder="Entrez les missions ici"
                      value={goals}
                      onChange={(e) => setGoals(e.target.value)}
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

export default UpdateSession
