import React, { useEffect } from 'react'
import { Link } from 'react-router-dom';
import { truncateText } from '../../constants/constants';
import api from '../../../services/api';
import { useState } from 'react';
import RemoveItem from '../../../components/ui/RemoveItem';
import useInventorInventoryStore from './InventorInventoryStore';
import FindMaterial from './FindMaterial';

const InventorInventoryResource = () => {

    const { resources,fetchResources } = useInventorInventoryStore();
    //State pour gérer la modale de CU
    const [showCUModal, setShowCUModal] = useState(false);
    const [selectedInventory, setSelectedInventory] = useState(null);

    //State pour gérer la modale de suppression
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const columns=["Date de réalisation", "Statut du matériel","Etat du matériel","Type Occupant","Occupant","Date de début session","Date de fin session","Inventoriste","Observation"];
    const elementKeys=["inventory_date","material_status","material_state","occupantType","occupant","start_date_session", "end_date_session","inventor","observation"];

    //State pour gérer le chargement des données de la liste des inventaires
    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [resetWidth, setResetWidth] = useState('150px');
    const [error, setError] = useState("");

    // Filtrer les données en fonction du terme de recherche
    const filteredData = resources.filter((item) =>
        elementKeys.some((key) =>
          item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
      );

    // Pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

    //Bloc des requetes
      useEffect(() => {
        const loadData = async () => {
          await fetchResources();
          setLoading(false);
        };
        loadData();
      }, [fetchResources]);

    //Fonction pour supprimer un inventaire
    const handleDelete = async (id) => {
        const confirmed = await RemoveItem("grantings", id);
        if (confirmed) {
          await fetchResources();
        }
      };


  return (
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
                    onClick={() => setShowCUModal(true)}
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
                ) : (!resources || resources.length === 0) ? (
                  <div className="text-center">Aucun inventaire disponible.</div>
                ) : (
                  <>
                    <div className="mb-3 d-flex justify-content-end">
                      <input
                        type="text"
                        onClick={() => setResetWidth('')}
                        className="form-control rounded-pill"
                        placeholder="Rechercher..."
                        style={{ width: resetWidth }}
                        value={searchTerm}
                        onChange={(e) => {
                          setSearchTerm(e.target.value);
                          setCurrentPage(1);
                        }}
                      />
                    </div>
                    <table
                      className={`table table-bordered table-hover text-nowrap mx-auto table-responsive`}>
                      <thead>
                        <tr>
                          <th className="text-center bg-secondary bg-opacity-50">Actions</th>
                          {columns.map((column, index) => (
                            <th className="text-center bg-secondary bg-opacity-50" key={index} >{column}</th>
                          ))}

                        </tr>
                      </thead>
                      <tbody className="mx-auto tex-center">
                        {currentItems.map((row) => (
                          <tr key={row.id}>
                            <td className="text-center">
                              <button
                                onClick={() => {setShowCUModal(true);}}
                                className="btn btn-secondary mx-2"
                              >
                                <i className="fa-regular fa-pen-to-square" style={{ fontSize: "1rem" }}></i>
                              </button>
                              <button
                                // onClick={() => openShowModal(row)}
                                className="btn btn-primary mx-2"
                              >
                                <i className="fa-regular fa-eye" style={{ fontSize: "1rem" }}></i>
                              </button>
                              <button
                                onClick={() => handleDelete(row.id)}
                                className="btn btn-danger mx-2"
                              >
                                <i className="fas fa-trash" style={{ fontSize: "1rem" }}></i>
                              </button>
                            </td>
                            {elementKeys.map((key, index) => (
                              <td key={index}>
                                {key === "description" || key === "goals" || key === "designation_name" || key === "localisation"
                                  ? truncateText(row[key], 50)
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
                              className={`page-item ${currentPage === index + 1 ? "active" : ""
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
        <FindMaterial isOpen={showCUModal} onClose={()=>setShowCUModal(false)}/>
      </section>
  )
}

export default InventorInventoryResource
