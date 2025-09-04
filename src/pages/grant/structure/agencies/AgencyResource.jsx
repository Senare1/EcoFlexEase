import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import useAgencyStore from "./AgencyStore";
import RemoveItem from "../../../../components/ui/RemoveItem";
import ShowAgency from "./ShowAgency";
import api from "../../../../services/api";

const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

const MySwal = withReactContent(Swal);

const AgencyResource = () => {
  const {
    resources,
    selected,
    fetchResources,
    createResource,
    updateResource,
  } = useAgencyStore();

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth,setResetWidth] = useState('150px');
  const columns=["Date d'enregistrement", "Nom de l'agence", "Email de l'agence","Ville de l'agence","Filiale de l'agence"];
  const elementKeys=["created_at", "name", "email","town","affiliate"]

  //Definition des états pour gérer la modale Show
  const [isShowModal, setIsShowModal] = useState(false);
  const [agency, setAgency] = useState(null);

  const handleShowAgency = (agency) => {
    setAgency(agency);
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

  const [formData, setFormData] = useState({ name: "", description: "" });

 useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await fetchResources();
      setLoading(false);
    };
    fetchData();
  }, [fetchResources]);

  useEffect(() => {
    if (selected) {
      setFormData({ name: selected.name, description: selected.description });
    } else {
      setFormData({ name: "", description: "" });
    }
  }, [selected]);

  const handleDelete = async (id) => {
    const confirmed = await RemoveItem("agencies", id);
    if (confirmed) {
      fetchResources()
    }
  };

  const [towns, setTowns] = useState([]);  
  const [affiliates, setAffiliates] = useState([]);  
  useEffect(() => {
    const fetchOptions = async () => {
      const towns = await api.get(`/towns`);
      const affiliates = await api.get(`/affiliates`);
      if (towns.data.status || affiliates.affiliates) {
        setTowns(towns.data.towns);
        setAffiliates(affiliates.data.affiliates);
      }
    };
    fetchOptions();
  }, []);

  const openFormModal = (resource = null) => {
    MySwal.fire({
      title: resource ? "Modifier l'agence" : <p className="text-gray text-info" style={{color:"gray",fontWeight:"normal"}}>Ajouter une nouvelle agence</p>,
      html: (
        <div className="row container-fluid">
          <input
            id="swal-name"
            className="form-control my-2"
            defaultValue={resource?.name || ""}
            placeholder="Nom de l'agence"
          />
          <input
            id="swal-email"
            className="form-control my-2"
            defaultValue={resource?.email || ""}
            placeholder="Email de l'agence"
          />
          <select
            id="swal-affiliate"
            className="form-control swal2-input"
            defaultValue={resource?.affiliate_id || "default"}
            >
          <option value="default" disabled>Sélectionner la filiale</option>
          {affiliates.length > 0 ? (
            affiliates.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))
          ) : (
            <option disabled>Aucune donnée disponible</option>
          )}
          </select>
          <select
            id="swal-town"
            className="form-control swal2-input my-2"
            defaultValue={resource?.town_id || "default"}
            >
          <option value="default" disabled>Sélectionner la ville</option>
          {towns.length > 0 ? (
            towns.map((option) => (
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
        const name = document.getElementById("swal-name").value;
        const email = document.getElementById("swal-email").value;
        const affiliate = document.getElementById("swal-affiliate").value;
        const town = document.getElementById("swal-town").value;
        if (affiliate === "default" || town === "default") {
          Swal.showValidationMessage("Veuillez sélectionner une filiale et une ville !");
          return false;
        }
        return { name, email, affiliate_id:affiliate,town_id:town };
      },
    }).then(async (result) => {
        if (result.isConfirmed) {
          console.log(result.value)
            if (resource) {
              console.log(resource)
              await updateResource(resource.id, result.value);
            } else {
              console.log(resource)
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
                    <h3 className="card-title">Toutes les agences</h3>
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
                                onClick={() => handleShowAgency(row)}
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
                                    {key === "description" || key ==="goals" || key==="designation_name" || key==="localisation"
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
        <ShowAgency isOpen={isShowModal} onClose={() => setIsShowModal(false)} agency={agency} />
    </>
  );
};

export default AgencyResource;
