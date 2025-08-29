import { useEffect, useState } from "react";
import api from "../../services/api";

const CreateUserModal = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    unom: "",
    uprenom: "",
    ressourceId: "",
    email: "",
    phone: "",
    codeassure: ""
  });
  const [ressources, setRessources] = useState([]);

  // Chargement des ressources
  useEffect(() => {
    const fetchResources = async () => {
      try {
        const { data } = await api.get('auth/list-all-ressources');
        if (data.success) {
          setRessources(data.data.data);
        } else {
          setRessources([]);
        }
      } catch (e) {
        console.error(e);
        setRessources([]);
      }
    };
    fetchResources();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/user/create-new-user', formData);
      if (response.data.success) {
        // Gérer le succès (fermer le modal, afficher un message, etc.)
        console.log("Utilisateur créé avec succès");
        window.location.reload(); // Ou une meilleure méthode pour rafraîchir les données
      } else {
        console.error("Erreur lors de la création", response.data.message);
      }
    } catch (error) {
      console.error("Erreur lors de la soumission", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal fade"
      id="addUserModal"
      tabIndex={-1}
      aria-labelledby="addUserModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title fs-5 fw-bold" id="addUserModalLabel">Enregistrer un nouvel utilisateur</h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body">
            <form onSubmit={handleSubmit} id="formGlobal">
              <div className="row">
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="unom" className="col-form-label">Nom de l'utilisateur</label>
                    <input
                      type="text"
                      placeholder='Entrer le nom ici'
                      className="form-control"
                      id="unom"
                      name="unom"
                      value={formData.unom}
                      onChange={(e) => setFormData(prev => ({ ...prev, unom: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="uprenom" className="col-form-label">Prénom de l'utilisateur</label>
                    <input
                      type="text"
                      placeholder='Entrer le prénom ici'
                      className="form-control"
                      id="uprenom"
                      name="uprenom"
                      value={formData.uprenom}
                      onChange={(e) => setFormData(prev => ({ ...prev, uprenom: e.target.value }))}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="email" className="col-form-label">Email de l'utilisateur</label>
                    <input
                      type='email'
                      placeholder="Entrer l'email ici"
                      className="form-control"
                      id="email"
                      name="email"
                      autoComplete={false}
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="phone" className="col-form-label">Téléphone de l'utilisateur</label>
                    <input
                      type="tel"
                      placeholder='Entrer le téléphone ici'
                      className="form-control"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="codeassure" className="col-form-label">Code assuré</label>
                    <input
                      type="codeassure"
                      placeholder='Entrer le code assuré'
                      className="form-control"
                      id="codeassure"
                      name="codeassure"
                      autoComplete={false}
                      value={formData.codeassure}
                      onChange={(e) => setFormData(prev => ({ ...prev, codeassure: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="ressourceId" className="col-form-label">Ressource de l'utilisateur</label>
                    <select
                      className="form-control"
                      id="ressourceId"
                      name="ressourceId"
                      value={formData.ressourceId}
                      onChange={(e) => setFormData(prev => ({ ...prev, ressourceId: e.target.value }))}
                      required
                    >
                      <option value="">Sélectionnez la ressource</option>
                      {ressources.length > 0 ?
                        ressources.map((ressource) => (
                          <option key={ressource.idressource} value={ressource.idressource}>
                            {ressource.nomressource}
                          </option>
                        )) :
                        <option disabled>Aucune ressource disponible</option>
                      }
                    </select>
                  </div>
                </div>
              </div>
            </form>
          </div>
          <div className="modal-footer">
            <button 
              type="button" 
              className="btn btn-outline-secondary" 
              data-bs-dismiss="modal"
            >
              <i className="bi bi-arrow-left me-2"></i>
              Fermer
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              <i className="bi bi-check-circle me-2"></i>
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true" />
                  Traitement...
                </>
              ) : "Soumettre"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateUserModal;