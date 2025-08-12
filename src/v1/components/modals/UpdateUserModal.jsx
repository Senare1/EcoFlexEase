import { useEffect, useState } from "react";
import api from "../../services/api";
import showSuccessToast from "../ui/showSuccessToast";

const UpdateUserModal = ({ user }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    iduser: user?.id|| '',
    unom: user?.unom || '',
    uprenom: user?.uprenom || '',
    ressourceId: user?.ressourceId || '',
    email: user?.email || '',
    phone: user?.phone || '',
    codeassure: user?.codeassure || 'Non défini',
  });
  const [ressources, setRessources] = useState([]);
  
  // Chargement des ressources et initialisation du formData
  useEffect(() => {
    const fetchResources = async () => {
      try {
        const { data } = await api.get('auth/list-all-ressources');
        if (data.success) {
          setRessources(data.data.data);
        }
      } catch (e) {
        console.error(e);
        setRessources([]);
      }
    };
    
    fetchResources();
    
    // Mise à jour du formData quand le user prop change
    if (user) {
      setFormData({
        iduser: user.id,
        unom: user.unom,
        uprenom: user.uprenom,
        ressourceId: user.ressourceId,
        email: user.email,
        phone: user.phone,
      });
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.iduser) return;
    
    setLoading(true);
    
    try {
      const response = await api.put(`/user/update-user/${formData.iduser}`, formData);
      if (response.data.success) {
       // Gérer le succès (fermer le modal, afficher un message, etc.)
        showSuccessToast({
          title: response.data.message || "Utilisateur bien mis à jour",
          timer: 3000 // Durée un peu plus longue pour une opération importante
        });
        // 2. Attendre que le toast soit affiché avant de recharger
      setTimeout(() => {
        window.location.reload();
      }, 3005); // 3000ms (timer) + 200ms de marge

      } else {
        console.error("Erreur lors de la mise à jour", response.data.message);
      }
    } catch (error) {
      console.error("Erreur lors de la soumission", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal fade" id="updateUserModal" tabIndex="-1" role="dialog" aria-labelledby="updateUserModalLabel" aria-hidden="true">
      <div className="modal-dialog modal-lg" role="document">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="updateUserModalLabel">Modifier l'utilisateur</h5>
            <button type="button" className="close" data-dismiss="modal" aria-label="Close">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row">
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="unom" className="col-form-label">Nom</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="unom" 
                      name="unom"
                      value={formData.unom}
                      onChange={(e) => setFormData(prev => ({...prev, unom: e.target.value}))} 
                      required
                    />
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="uprenom" className="col-form-label">Prénom</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="uprenom" 
                      name="uprenom"
                      value={formData.uprenom}
                      onChange={(e) => setFormData(prev => ({...prev, uprenom: e.target.value}))} 
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="email" className="col-form-label">Email</label>
                    <input 
                      type='email' 
                      className="form-control" 
                      id="email" 
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                      required
                    />
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="phone" className="col-form-label">Téléphone</label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      id="phone" 
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({...prev, phone: e.target.value}))}
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="ressourceId" className="col-form-label">Ressource</label>
                    <select 
                      className="form-control" 
                      id="ressourceId" 
                      name="ressourceId"
                      value={formData.ressourceId}
                      onChange={(e) => setFormData(prev => ({...prev, ressourceId: e.target.value}))}
                      required
                      >
                      <option value="">Sélectionnez la ressource</option>
                      {ressources.map((ressource) => (
                        <option 
                          key={ressource.idressource} 
                          value={ressource.idressource}
                          selected={ressource.idressource === formData.ressourceId}
                          >
                          {ressource.nomressource}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-12 col-lg-6">
                  <div className="form-group">
                    <label htmlFor="codeassure" className="col-form-label">Code assuré</label>
                    <input 
                      type="tel" 
                      className="form-control" 
                      id="codeassure" 
                      name="codeassure"
                      value={formData.codeassure}
                      onChange={(e) => setFormData(prev => ({...prev, codeassure: e.target.value}))}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" data-dismiss="modal">Annuler</button>
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm mr-2" role="status" aria-hidden="true" />
                    Mise à jour...
                  </>
                ) : "Mettre à jour"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};


export default UpdateUserModal;