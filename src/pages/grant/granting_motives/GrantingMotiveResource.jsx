import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import useGrantingMotiveStore from "./GrantingMotiveStore";
import RemoveItem from "../../../components/ui/RemoveItem";
import ShowGrantingMotive from "./ShowGrantingMotive";

const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

const MySwal = withReactContent(Swal);

const GrantingResource = () => {
  const {
    resources,
    selected,
    fetchResources,
    createResource,
    updateResource,
  } = useGrantingMotiveStore();

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth,setResetWidth] = useState('150px');
  const columns=["Date d'enregistrement", "Nom", "Description"];
  const elementKeys=["created_at", "name", "description"]

  //Definition des états pour gérer la modale Show
  const [isShowModal, setIsShowModal] = useState(false);
  const [granting_motive, setGrantingMotive] = useState(null);

  const handleShowGrantingMotive = (granting_motive) => {
    setGrantingMotive(granting_motive);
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
    const confirmed = await RemoveItem("granting_motives", id);
    if (confirmed) {
      fetchResources()
    }
  };

  const openFormModal = (resource = null) => {
    MySwal
    .fire({
      title: resource ? "Modifier du motif" : <p className="text-gray text-info" style={{color:"gray",fontWeight:"normal"}}>Ajouter un nouveau motif</p>,
      html: (
        <div className="row container-fluid p-2">
          <input
            id="swal-name"
            className="form-control my-2"
            defaultValue={resource?.name || ""}
            placeholder="Nom du motif"
          />
          <textarea
            id="swal-description"
            className="form-control my-2"
            defaultValue={resource?.description || ""}
            placeholder="Description du motif"
          />
        </div>
      ),
      showCancelButton: true,
      showCloseButton: true,

      confirmButtonText: resource ? "Mettre à jour":"Ajouter",
      preConfirm: () => {
        const name = document.getElementById("swal-name").value;
        const description = document.getElementById("swal-description").value;
        return { name, description };
      },
    }).then(async (result) => {
      console.log("resutl",result);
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
                    <h3 className="card-title">Toutes les motifs</h3>
                    </div>
                    <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                    <Link
                        onClick={()=>openFormModal()}
                        className="btn btn-primary"
                        style={{ borderRadius: "50%" }}
                        title="Ajouter un nouveau motif"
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
                    <div className="text-center">Aucun motif disponible.</div>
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
                                className="btn btn-sm btn-secondary mx-2"
                                title="Modifier"
                              >
                                <i className="fa-regular fa-pen-to-square" style={{fontSize:"1rem"}}></i>
                              </button>
                              <button
                                onClick={() => handleShowGrantingMotive(row)}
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
        <ShowGrantingMotive isOpen={isShowModal} onClose={() => setIsShowModal(false)} granting_motive={granting_motive} />
    </>
  );
};

export default GrantingResource;
