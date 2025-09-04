import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import ShowOffice from "./ShowOffice";
import useOfficeStore from "./OfficeStore";
import RemoveItem from "../../../../components/ui/RemoveItem";
import api from "../../../../services/api";

const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

const MySwal = withReactContent(Swal);

const OfficeResource = () => {
  const {
    resources,
    fetchResources,
    createResource,
    updateResource,
  } = useOfficeStore();

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth,setResetWidth] = useState('150px');
  const columns=["Date d'enregistrement", "Dernière mise à jour","Numéro du bureau","Adresse du bureau","Partition du bureau"];
  const elementKeys=["created_at", "updated_at","number", "address","partition"]

  //Definition des états pour gérer la modale Show
  const [isShowModal, setIsShowModal] = useState(false);
  const [office, setOffice] = useState(null);

  const handleShowOffice = (office) => {
    setOffice(office);
    setIsShowModal(true);
  };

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
    const fetchData = async () => {
      setLoading(true);
      await fetchResources();
      setLoading(false);
    };
    fetchData();
  }, [fetchResources]);

  const handleDelete = async (id) => {
    const confirmed = await RemoveItem("offices", id);
    if (confirmed) {
      fetchResources()
    }
  };

  const [partitions, setPartitions] = useState([]);  
  useEffect(() => {
    const fetchOptions = async () => {
      const response = await api.get(`/partitions`);
      if (response.data.status) {
        setPartitions(response.data.partitions);
      }
    };
    fetchOptions();
  }, []);

  const openFormModal = (resource = null) => {
    MySwal.fire({
      title: resource ? "Modifier le bureau" : <p className="text-gray text-info" style={{color:"gray",fontWeight:"normal"}}>Ajouter un nouveau bureau</p>,
      html: (
        <div className="row container-fluid">
          <input
            id="swal-number"
            className="form-control my-2"
            defaultValue={resource?.number || ""}
            placeholder="Numéro du bureau"
          />
          <input
            id="swal-address"
            className="form-control my-2"
            defaultValue={resource?.address || ""}
            placeholder="Adresse du bureau"
          />
          <select
            id="swal-partition"
            className="form-control"
            defaultValue={resource?.partition_id || "default"}
            >
          <option value="default" disabled>Sélectionner la partition</option>
          {partitions.length > 0 ? (
            partitions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))
          ) : (
            <option disabled>Aucune donnée disponible</option>
          )}
        </select>
        </div>
      ),
      showCancelButton: true,
      confirmButtonText: resource ? "Mettre à jour":"Ajouter",
      preConfirm: () => {
        const number = document.getElementById("swal-number").value;
        const address = document.getElementById("swal-address").value;
        const partition = document.getElementById("swal-partition").value;
        if (partition === "default") {
          Swal.showValidationMessage("Veuillez sélectionner une partition !");
          return false;
        }
        return { address, number, partition_id:partition };
      },
    }).then(async (result) => {
        if (result.isConfirmed) {
            if (resource) {
              await updateResource(resource.id, result.value);
            } else {
              await createResource(result.value);
            }
          }
    });
  };

  return (
    < >
      <section className="content">
        <div className="container-fluid">
            <div className="row">  
                <div className="card table-responsive">
                <div className="card-header row align-items-center">
                    <div className="col-lg-11 col-md-10 col-sm-9">
                    <h3 className="card-title">Toutes les offices</h3>
                    </div>
                    <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                    <Link
                        onClick={()=>openFormModal()}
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
                    <div className="text-center">Aucune filiale disponible.</div>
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
                                onClick={() => openFormModal(row)}
                                className="btn btn-sm btn-secondary mx-2"
                                title="Modifier"
                              >
                                <i className="fa-regular fa-pen-to-square" style={{fontSize:"1rem"}}></i>
                              </button>
                              <button
                                onClick={() => handleShowOffice(row)}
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
                                    { row[key] ?  row[key]
                                    : '—'}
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
        <ShowOffice isOpen={isShowModal} onClose={() => setIsShowModal(false)} office={office} />
    </>
  );
};

export default OfficeResource;
