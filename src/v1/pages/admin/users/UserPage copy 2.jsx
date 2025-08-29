import  { useEffect, useState } from 'react'
import api from '../../../services/api';
import RemoveItem from '../../../components/ui/RemoveItem';
import CreateUserModal from '../../../components/modals/CreateUserModal';
import UpdateUserModal from '../../../components/modals/UpdateUserModal';
import ShowUserModal from '../../../components/modals/ShowUserModal';

const UserPage = () => {
  //State pour stocker les utilisateurs
  const [users,setUsers] = useState([]);
  const [user,setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth, setResetWidth] = useState('150px');
  //Recupérer les utilisateurs

  //Colonnes et clés d'éléments à afficher dans le tableau
  const columns = [
    "Nom", "Prenom", "Téléphone", "Email",
  ];

  const elementKeys = [
    "unom", "uprenom", "phone", "email",
  ];


  //Definfition de la fonction pour filtrer les données en fonction du terme de recherche
  const filteredData = users.filter((item) =>
    elementKeys.some((key) =>
      item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  ) || [];

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);


// Fonction pour gérer la suppression d'un Utilisateur
const handleDelete = async (id) => {
  const success = await RemoveItem("user/delete-user", id);
  if (success) {
    // Rafraîchir les données ou effectuer une action après suppression réussie
    window.location.reload(); // Ou mieux: mettre à jour le state local
    // Ou: window.dispatchEvent(new Event('userDeleted'));
  }
};

      //Récupération des données
  useEffect(() => {
      const fectUserData = async () => {
          try {
          const {data} = await api.get('/user/list-all-users');
          if(data.success) {
              setUsers(data.data.data)
          }else {
              setUsers([])
          }
      }catch(e) {
          console.error(e);
      }
      }
      fectUserData()
  },[])

  return (
    <>
      <section className="content">
        <div className="container-fluid">
          <div className="row ">
            <div className="card table-responsive mt-3">
              <div className="card-header row align-items-center">
                <div className="col-lg-11 col-md-10 col-sm-9">
                  <h3 className="card-title">Tous les utilisateurs</h3>
                </div>
                <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                  <button
                    className="btn btn-primary"
                    data-toggle="modal"
                    data-target="#exampleModal" data-whatever="@mdo"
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
                ) : users?.length === 0 ? (
                  <div className="text-center py-5">Aucun utilisateur disponible.</div>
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

                    <div className="table-responsive">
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
                                  data-target="#showUserModal" data-whatever="@mdo"
                                  type='button'
                                  onClick={()=>setUser(row)}
                                  details="Détails"
                                >
                                  <i className="fas fa-eye text-info"></i>
                                </button>
                                <button
                                  className='btn btn-sm mx-1'
                                  data-toggle="modal"
                                  data-target="#updateUserModal" data-whatever="@mdo"
                                  type='button'
                                  onClick={()=>setUser(row)}
                                  details="Modifier"
                                >
                                  <i className="fas fa-edit text-warning"></i>
                                </button>
                                <button
                                  onClick={() => handleDelete(row.id)}
                                  className="btn btn-sm btn-none mx-1"
                                  title="Supprimer"
                                >
                                  <i class="fas fa-trash text-danger"></i>

                                </button>
                              </td>

                            </tr>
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

      <CreateUserModal />
      <UpdateUserModal user={user} />
      <ShowUserModal user={user} />
      </>
  )
}

export default UserPage