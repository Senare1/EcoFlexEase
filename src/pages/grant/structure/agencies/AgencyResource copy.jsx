import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import api from "../../../../services/api";
import RemoveItem from "../../../../components/ui/RemoveItem";
import useAgencyStore from "./AgencyStore";

const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

const MySwal = withReactContent(Swal);

const AgencyResource = () => {
  const {
    resources,
    sub_resources,
    selected,
    fetchResources,
    createResource,
    updateResource,
    clearSelection,
  } = useAgencyStore();

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth,setResetWidth] = useState('150px');
  const columns=["Date d'enregistrement", "Nom", "Email","Ville","Filiale"];
  const elementKeys=["created_at", "name", "email","town","affiliate"]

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

  const filteredData = resources.filter((item) =>
    elementKeys.some((key) =>
      item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const [formData, setFormData] = useState({ name: "", email: "" ,affiliate: '',town:""});

  useEffect(() => {
    fetchResources();
    setLoading(false)
  }, [fetchResources]);

  useEffect(() => {
    if (selected) {
      setFormData({ name: selected.name, email: selected.email ,town:selected.town,affiliate:selected.affiliate});
    } else {
      setFormData({ name: "", email: "" ,town: "",affiliate:""});
    }
  }, [selected]);

  const handleDelete = async (id) => {
    const confirmed = await RemoveItem("agencies", id);
    if (confirmed) {
      fetchResources()
    }
  };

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

  const openShowModal = (resource,label="Détails de l'agence") => {
    MySwal.fire({
      title:  <p className="text-gray" style={{color:"gray",fontWeight:"normal"}}>{label}</p>,
      html: (
        <div className="row container-fluid">
          <Tabs>
              <TabList>
                  <Tab>Catéristiques de l'agence</Tab>
                  <Tab>Agences</Tab>
              </TabList>
              <TabPanel>
                <div className="row">
                  <div className="col border border-2 rounded-3">
                    <span className="text-gray m-0">Date d'enregistrement</span>
                    <p className="mr-1">{resource.created_at || "Non défini"}</p>
                    <span className="text-gray m-0">Dernière mise à jour</span>
                    <p className="mr-1">{resource.updated_at || "Non défini"}</p>
                    <span className="text-gray m-0">Nom</span>
                    <p className="mr-1">{resource.name || "Non défini"}</p>
                  </div>
                  <div className="col m-1 border border-2 rounded-3">
                    <span className="text-gray m-0">Filiale</span>
                    <p className="">{resource.affiliate || "Non défini"}</p>
                  </div>
                  <div className="col m-1 border border-2 rounded-3">
                    <span className="text-gray m-0">Ville</span>
                    <p className="">{resource.town || "Non défini"}</p>
                  </div>
                </div>
              </TabPanel>
              <TabPanel>
                <div className="row">
                  {sub_resources?.length >0 ? sub_resources.map(
                    ((sub_resource) => (<div>
                      <div className="col card" key={sub_resource.id}>
                        <label className="card-title" htmlFor={sub_resource.name}>Nom sous-catégorie</label>
                        <p className="card-content">{sub_resource.name}</p>
                      </div>
                    </div>))
                  ):<p className="text-danger">Aucune sous-catégorie disponible.</p>}
                </div>
              </TabPanel>
          </Tabs>
        </div>
      ),
      showCloseButton: true,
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
                    <div className="text-center">Aucune agence disponible.</div>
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
                            className={`table table-bordered table-hover text-nowrap mx-auto`}>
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
                                className="btn btn-secondary mx-2"
                              >
                                <i className="fa-regular fa-pen-to-square" style={{fontSize:"1rem"}}></i>
                              </button>
                              <button
                                onClick={() => openShowModal(row)}
                                className="btn btn-primary mx-2" 
                              >
                                <i className="fa-regular fa-eye" style={{fontSize:"1rem"}}></i>
                              </button>
                              <button
                                onClick={() => handleDelete(row.id)}
                                className="btn btn-danger mx-2"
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
    </>
  );
};

export default AgencyResource;
