import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useGrantingStore from "./GrantingStore";
import api from "../../../services/api";
import RemoveItem from "../../../components/ui/RemoveItem";
import ReactDOM from 'react-dom';
import Select from "react-select";
import GrantingCUModal from "./GrantingCUModal";

const truncateText = (text, maxLength) => {
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};


const GrantingResource = () => {
  const {
    resources,
    fetchResources,
    createResource,
    updateResource,
  } = useGrantingStore();

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth, setResetWidth] = useState('150px');
  const [selectedGranting, setSelectedGranting] = useState(null);


  //Definitions des states pour gérer l'ouverture de la modal pour octroi
  const [showModal, setShowModal] = useState(false);
  const [resource,setResource] = useState(null)

  const columns = ["Date d'octroi", "Date d'expiration de l'octroi", "Matériel", "Bénéficiaire", "Motif d'octroi"];
  const elementKeys = ["granting_date", "expire_date", "material", "beneficiary", "granting_motive"]


  const filteredData = resources.filter((item) =>
    elementKeys.some((key) =>
      item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  useEffect(() => {
    fetchResources();
    setLoading(false)
  }, []);

  const handleDelete = async (id) => {
    const confirmed = await RemoveItem("grantings", id);
    if (confirmed) {
      fetchResources()
    }
  };

  return (
    < >
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="card table-responsive">
              <div className="card-header row align-items-center">
                <div className="col-lg-11 col-md-10 col-sm-9">
                  <h3 className="card-title">Tous les octrois</h3>
                </div>
                <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                  <Link
                    onClick={() => setShowModal(true)}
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
                  <div className="text-center">Aucun octroi disponible.</div>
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
                                onClick={() => {setSelectedGranting(row);setShowModal(true);}}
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
      </section>
      <GrantingCUModal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)} 
        resource={selectedGranting} 
        />
    </>
  );
};

export default GrantingResource;
