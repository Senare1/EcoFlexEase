import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import ShowSubCategory from "./ShowSubCategory";
import useSubCategoryStore from "./SubCategorySotre";
import RemoveItem from "../../../components/ui/RemoveItem";
import api from "../../../services/api";

const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

const MySwal = withReactContent(Swal);

const CategoryResource = () => {
  const {
    resources,
    fetchResources,
    createResource,
    updateResource,
  } = useSubCategoryStore();

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth,setResetWidth] = useState('150px');
  const columns=["Date d'enregistrement", "Nom", "Catégorie","Description"];
  const elementKeys=["created_at", "name", "category","description"]

  //Definition des états pour gérer la modale Show
  const [isShowModal, setIsShowModal] = useState(false);
  const [sub_category, setSubCategory] = useState(null);

  const handleShowSubCategory = (sub_category) => {
    setSubCategory(sub_category);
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
    const confirmed = await RemoveItem("sub_categories", id);
    if (confirmed) {
      fetchResources()
    }
  };

  const [categories, setCategories] = useState([]);  
  useEffect(() => {
    const fetchOptions = async () => {
      const response = await api.get(`/categories`);
      if (response.data.status) {
        setCategories(response.data.categories);
      }
    };
    fetchOptions();
  }, []);

  const openFormModal = (resource = null) => {
    MySwal.fire({
      title: resource ? "Modifier la sous-catégorie" : <p className="text-gray text-info" style={{color:"gray",fontWeight:"normal"}}>Ajouter une nouvelle sous-catégorie</p>,
      html: (
        <div className="row container-fluid">
          <input
            id="swal-name"
            className="form-control my-2"
            defaultValue={resource?.name || ""}
            placeholder="Nom de la sous-catégorie"
          />
          <select
            id="swal-category"
            className="form-control"
            defaultValue={resource?.category_id || "default"}
            >
          <option value="default" disabled>Sélectionner la catégorie</option>
          {categories.length > 0 ? (
            categories.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))
          ) : (
            <option disabled>Aucune donnée disponible</option>
          )}
        </select>
        <textarea
            id="swal-description"
            className="form-control my-2"
            defaultValue={resource?.description || ""}
            placeholder="Description de la sous-catégorie"
          />
        </div>
      ),
      showCancelButton: true,
      confirmButtonText: resource ? "Mettre à jour":"Ajouter",
      preConfirm: () => {
        const name = document.getElementById("swal-name").value;
        const description = document.getElementById("swal-description").value;
        const category = document.getElementById("swal-category").value;
        if (category === "default") {
          Swal.showValidationMessage("Veuillez sélectionner une catégorie !");
          return false;
        }
        console.log(name,description,category)
        return { name, description, category_id:category };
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
                    <h3 className="card-title">Toutes les sous-catégories</h3>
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
                    <div className="text-center">Aucune sous-catégorie disponible.</div>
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
                                onClick={() => handleShowSubCategory(row)}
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
        <ShowSubCategory isOpen={isShowModal} onClose={() => setIsShowModal(false)} sub_category={sub_category} />
    </>
  );
};

export default CategoryResource;
