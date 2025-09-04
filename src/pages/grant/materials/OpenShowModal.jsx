import { useEffect, useState } from "react";
import api from "../../../services/api";
import ListAllGranting from "../../../components/ui/ListAllGranting";
import ListAllInventory from "../../../components/ui/ListAllInventory";

 
 
 const OpenShowModal = ({material,onClose}) => {
    // if(!isOpen) return null;

    const [inventories, setInventories] = useState([]);
    const [grantings, setGrantings] = useState([]);
    const [activeTab, setActiveTab] = useState('details');
    const [loading, setLoading] = useState(true);
  
    // Récupérer les données de l'élément sélectionné
    useEffect(() => {
      const fetchData = async () => {
        try {
          setLoading(true);
          const response = await api.get(`/materials/${material.id}`);
          if (response.data.status) {
            setInventories(response.data.inventories);
            setGrantings(response.data.grantings);
          }
        } catch (error) {
          console.error("Erreur lors du chargement des données:", error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, [material.id]);
  
    return (
      <div className="modal fade show" style={{ display: 'block' }}>
        <div className="modal-dialog modal-lg" role="document">
          <div className="modal-content">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title">Détails du matériel</h5>
              <button 
                type="button" 
                className="close text-white" 
                onClick={onClose}
              >
                <span>&times;</span>
              </button>
            </div>
            
            <div className="modal-body">
              {/* Navigation par onglets */}
              <ul className="nav nav-tabs mb-4">
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'details' ? 'active' : ''}`}
                    onClick={() => setActiveTab('details')}
                  >
                    <i className="fas fa-info-circle mr-2"></i>
                    Caractéristiques
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'inventories' ? 'active' : ''}`}
                    onClick={() => setActiveTab('inventories')}
                  >
                    <i className="fas fa-clipboard-list mr-2"></i>
                    Inventaires
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'grantings' ? 'active' : ''}`}
                    onClick={() => setActiveTab('grantings')}
                  >
                    <i className="fas fa-handshake mr-2"></i>
                    Octrois
                  </button>
                </li>
              </ul>
  
              {/* Contenu des onglets */}
              <div className="tab-content">
                {loading ? (
                  <div className="text-center py-4">
                    <div className="spinner-border text-primary" role="status">
                      <span className="sr-only">Chargement...</span>
                    </div>
                  </div>
                ) : (
                  <>
                    {/* Onglet Détails */}
                    <div className={`tab-pane fade ${activeTab === 'details' ? 'show active' : ''}`}>
                      <div className="row">
                        <div className="col-md-6">
                          <div className="form-group">
                            <label>Code immobilisation</label>
                            <input 
                              type="text" 
                              className="form-control" 
                              value={material.code_immobilisation} 
                              disabled 
                            />
                          </div>
                          <div className="form-group">
                            <label>Désignation</label>
                            <input 
                              type="text" 
                              className="form-control" 
                              value={material.designation_name} 
                              disabled 
                            />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="form-group">
                            <label>Localisation</label>
                            <input 
                              type="text" 
                              className="form-control" 
                              value={material.localisation} 
                              disabled 
                            />
                          </div>
                          <div className="form-group">
                            <label>État</label>
                            <input 
                              type="text" 
                              className="form-control" 
                              value={material.state} 
                              disabled 
                            />
                          </div>
                        </div>
                      </div>
                    </div>
  
                    {/* Onglet Inventaires */}
                    <div className={`tab-pane fade ${activeTab === 'inventories' ? 'show active' : ''}`}>
                      {inventories.length > 0 ? (
                        <ListAllInventory inventories={inventories} />
                      ) : (
                        <div className="alert alert-info">Aucun inventaire enregistré</div>
                      )}
                    </div>
  
                    {/* Onglet Octrois */}
                    <div className={`tab-pane fade ${activeTab === 'grantings' ? 'show active' : ''}`}>
                      {grantings.length > 0 ? (
                        <ListAllGranting grantings={grantings} />
                      ) : (
                        <div className="alert alert-info">Aucun octroi enregistré</div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
  
            <div className="modal-footer">
              <button 
                type="button" 
                className="btn btn-secondary" 
                onClick={onClose}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default OpenShowModal;