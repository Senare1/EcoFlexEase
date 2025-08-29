import React, { useEffect, useState } from 'react'
import api from '../../../services/api';
import RemoveItem from '../../../components/ui/RemoveItem';
import CreateResourceModal from '../../../components/modals/CreateResourceModal';
import UpdateResourceModal from '../../../components/modals/UpdateResourceModal';
import ShowRessourceModal from '../../../components/modals/ShowRessourceModal';

const ResourcePage = () => {
    //State pour stocker les ressources
    const [ressources,setRessources] = useState([]);
    const [ressource,setRessource] = useState(null);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [resetWidth, setResetWidth] = useState('150px');
    //Recupérer les utilisateurs
    // const {resources,fetchResources} = useResourceStore();

    //Colonnes et clés d'éléments à afficher dans le tableau
    const columns = [
      "Nom de la ressource", "Code de la ressource", "Description de la ressource", 
      ];
    
    const elementKeys = [
        "nomressource", "rcode", "descriptionressource",
      ];

    
    //Definfition de la fonction pour filtrer les données en fonction du terme de recherche
    const filteredData = ressources.filter((item) =>
        elementKeys.some((key) =>
            item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
     ) || [];

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);



  //Récupération des données
    useEffect(() => {
      setLoading(true)
        const fectUserData = async () => {
            try {
            const {data} = await api.get('auth/list-all-ressources');
            if(data.success) {
              setRessources(data.data.data)
            }else {
              setRessources([])
            }
        }catch(e) {
            console.error(e);
        }
        finally{setLoading(false)}
        }
        fectUserData()
    },[])

    // Fonction pour gérer la suppression d'une ressource
    const handleDelete = async (id) => {
      const success = await RemoveItem("auth/delete-ressource", id);
      if (success) {
        // Rafraîchir les données ou effectuer une action après suppression réussie
        window.location.reload(); // Ou mieux: mettre à jour le state local
        // Ou: window.dispatchEvent(new Event('ressourceDeleted'));
      }
    };


  return (
    <>
        <section className="content" style={{overflow:'hidden'}}>
        <div className="container-fluid">
          <div className="row ">
            <div className="card table-responsive mt-3">
              <div className="card-header row align-items-center">
                <div className="col-lg-11 col-md-10 col-sm-9">
                  <h3 className="card-title">Toutes les ressources</h3>
                </div>
                <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                  <button
                    className="btn btn-primary"
                    data-toggle="modal"
                    data-target="#createRessourceModal" data-whatever="@mdo"
                    type='button'
                    style={{ borderRadius: "50%" }}
                  >
                    <i className="fas fa-plus" />
                  </button>
                </div>
              </div>
              
              <div className="card-body">
                {loading ? (
                  <div className="text-center py-5">
                    <i className="fas fa-spinner fa-spin fa-3x"></i>
                    <p>Chargement en cours...</p>
                  </div>
                ) : ressources?.length === 0 ? (
                  <div className="text-center py-5">Aucune ressource disponible.</div>
                ) : (
                  <>
                    <div className="mb-3 d-flex justify-content-end">
                      <input
                        type="text"
                        onClick={() => setResetWidth('300px')}
                        className="form-control rounded-pill"
                        placeholder="Rechercher..."
                        style={{ width: resetWidth, transition: 'width 0.3s' }}
                        value={searchTerm}
                        onChange={(e) => {
                          setSearchTerm(e.target.value);
                          setCurrentPage(1);
                        }}
                      />
                    </div>
                    
                    <div>
                      <table className="table table-bordered table-hover text-nowrap">
                        <thead>
                          <tr>
                            
                            {columns.map((column, index) => (
                              <th className="text-center bg-secondary" key={index}>
                                {column}
                              </th>
                            ))}
                            <th className="text-center bg-secondary">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentItems.map((row) => (
                            <>
                            {console.log(row.idressource)}
                            <tr key={row.id}>
                                 {elementKeys.map((key, index) => (
                                <td key={index} title={row[key]}>
                                  {row[key]}
                                </td>
                              ))}
                              <td className="text-center" style={{ minWidth: '150px' }}>
                                
                                <button
                                  className='btn btn-sm mx-1'
                                  data-toggle="modal"
                                  data-target="#showRessourceModale" data-whatever="@mdo"
                                  type='button'
                                  onClick={()=>setRessource(row)}
                                  details="Détails"
                                >
                                  <i className="fas fa-eye text-info"></i>
                                </button>
                                <button
                                  className='btn btn-sm mx-1'
                                  data-toggle="modal"
                                  data-target="#updateRessourceModale" data-whatever="@mdo"
                                  type='button'
                                  onClick={()=>setRessource(row)}
                                  details="Modifier"
                                  >
                                  <i className="fas fa-edit text-warning"></i>
                                </button>
                                <button
                                  onClick={() => handleDelete(row.idressource)}
                                  className="btn btn-sm btn-none mx-1"
                                  title="Supprimer"
                                >
                                  <i class="fas fa-trash text-danger"></i>

                                </button>
                              </td>
                             
                            </tr>
                            </>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="pagination-wrapper mt-3 text-center">
                      <nav>
                        <ul className="pagination justify-content-center">
                          {Array.from(
                            { length: Math.ceil(filteredData.length / itemsPerPage) },
                            (_, index) => (
                              <li
                                key={index}
                                className={`page-item ${currentPage === index + 1 ? "active" : ""}`}
                              >
                                <button
                                  onClick={() => paginate(index + 1)}
                                  className="page-link"
                                >
                                  {index + 1}
                                </button>
                              </li>
                            )
                          )}
                        </ul>
                      </nav>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

  <CreateResourceModal/>
  <UpdateResourceModal ressource={ressource}/>
  <ShowRessourceModal ressource={ressource}/>
  </>
  )
}

export default ResourcePage