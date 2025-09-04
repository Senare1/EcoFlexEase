import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import RemoveItem from '../../../components/ui/RemoveItem'
import Swal from 'sweetalert2'
import { truncateText } from '../../constants/constants'
import useInventoryStore from './InventoryStore'
import ShowInventory from './ShowInventory'
import UpdateInventory from './UpdateInventory'
import FindMaterial from './FindMaterial'

const InventoryPage = () => {
  const columns=["Date de réalisation", "Statut du matériel","Etat du matériel","Nature Occupant","Occupant","Inventoriste","Localisation du matériel","Observation"]
  const elementKeys=["inventory_date","material_status","material_state","occupantType","occupant","inventor",'material_localisation',"observation"]

  const [isShowModal, setIsShowModal] = useState(false);
  const [isCreateModal, setIsCreateModal] = useState(false);
  const [isUpdateModal, setIsUpdateModal] = useState(false);
  const [inventory, setInventory] = useState(null);


  const { resources, fetchResources } = useInventoryStore();

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth, setResetWidth] = useState('150px');
  
  const filteredData = resources?.filter((item) =>
      elementKeys.some((key) =>
        item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
      )
    ) || [];
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  

  const handleCreate = () => {
    setIsCreateModal(true);
  }
  
  const handleShowInventory = (inventory) => {
    setInventory(inventory);
    setIsShowModal(true);
  };

  const handleUpdateInventory = (inventory) => {
    setInventory(inventory);
    setIsUpdateModal(true);
  };

  const handleDelete = async (id) => {
    try {
      const confirmed = await RemoveItem("inventories", id);
      if (confirmed) {
        await fetchResources();
        Swal.fire("Succès", "Inventaire supprimé avec succès", "success");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
      Swal.fire("Erreur", "La suppression a échoué", "error");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await fetchResources();
      setLoading(false);
    };
    fetchData();
  }, [fetchResources]);
          

  return (
    < >
      <section className="content">
        <div className="container-fluid">
            <div className="row">  
                <div className="card table-responsive">
                <div className="card-header row align-items-center">
                    <div className="col-lg-11 col-md-10 col-sm-9">
                    <h3 className="card-title">Tous les inventaires</h3>
                    </div>
                    <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                    <Link
                        onClick={()=>handleCreate()}
                        className="btn btn-primary"
                        style={{ borderRadius: "50%" }}
                    >
                        <i className="fas fa-plus" />
                    </Link>
                    </div>
                </div>
                <div className={`card-body`}>
                    {loading ? (
                    <div className="text-center">
                        <i className="fas fa-spinner fa-spin fa-3x"></i>
                        <p>Chargement en cours...</p>
                    </div>
                    ) :(!resources || resources.length === 0) ? (
                    <div className="text-center">Aucun inventaire disponible.</div>
                    ) : (
                    <>
                        <div className="mb-3 d-flex justify-content-end">
                            <input 
                            type="text"
                            onClick={()=>setResetWidth('')}
                            className="form-control rounded-pill"
                            placeholder="Rechercher..."
                            style={{width:resetWidth}}
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                            />
                        </div>
                        <table
                            className={`table table-hover text-nowrap mx-auto table-responsive`}>
                        <thead>
                            <tr>
                            <th className="text-center bg-secondary bg-opacity-50">Actions</th>
                            {columns.map((column, index) => (
                                <th className="text-center bg-secondary bg-opacity-50" key={index} >{column}</th>
                            ))}
                            
                            </tr>
                        </thead>
                        <tbody className="mx-auto tex-center table-bordered">
                            {currentItems.map((row) => (
                            <tr key={row.id}>
                            <td className="text-center">
                              <button
                                onClick={() => handleUpdateInventory(row)}
                                className="btn btn-sm btn-secondary mx-2"
                                title="Modifier"
                              >
                                <i className="fa-regular fa-pen-to-square" style={{fontSize:"1rem"}}></i>
                              </button>
                              <button
                                onClick={() => handleShowInventory(row)}
                                className="btn btn-sm btn-primary mx-2" 
                                title="Détails"
                              >
                                <i className="fa-regular fa-eye" style={{fontSize:"1rem"}}></i>
                              </button>
                              <button
                                onClick={() => handleDelete(row.id)}
                                className="btn btn-sm btn-danger mx-2"
                                title="Supprimer"
                              >
                                <i className="fas fa-trash" style={{fontSize:"1rem"}}></i>
                              </button>
                            </td>
                                {elementKeys.map((key, index) => (
                                <td key={index}>
                                    {key ==="material_localisation" || key==="observation"
                                    ? truncateText(row[key], 10)
                                    : row[key]}
                                </td>
                                ))} 

                            </tr>
                            ))} 
                        </tbody>
                        </table>
                        <div className="pagination-wrapper text-center">
                        <ul className="pagination">
                            {Array.from(
                            { length: Math.ceil(filteredData.length / itemsPerPage) },
                            (_, index) => (
                                <li
                                key={index}
                                className={`page-item ${
                                    currentPage === index + 1 ? "active" : ""
                                }`}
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
                        </div>
                    </>
                    )}
                </div>
                </div>
            </div>
        </div>
        </section>
      <ShowInventory isOpen={isShowModal} onClose={() => setIsShowModal(false)} inventory={inventory} />
      <FindMaterial isOpen={isCreateModal} onClose={() => setIsCreateModal(false)} />
      <UpdateInventory isOpen={isUpdateModal} onClose={()=>setIsUpdateModal(false)} inventory={inventory}/>  </>
  )
}

export default InventoryPage
