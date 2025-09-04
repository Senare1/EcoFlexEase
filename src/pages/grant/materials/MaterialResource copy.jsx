import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import useMaterialStore from "./MaterialStore";
import api from "../../../services/api";
import RemoveItem from "../../../components/ui/RemoveItem";
import ImageGallery from "./ImageGallery";

const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};

const MySwal = withReactContent(Swal);

const MaterialResource = () => {
    const {
        resources,
        selected,
        fetchResources,
        createResource,
        updateResource,
        clearSelection,
    } = useMaterialStore();

    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [resetWidth, setResetWidth] = useState('150px');

    // Def des images et des états associés
    const [image_down, setImageDown] = useState(null);
    const [image_top, setImageTop] = useState(null);
    const [image_left, setImageLeft] = useState(null);
    const [image_right, setImageRight] = useState(null);

    const columns = [
        "Date d'enregistrement", "Désignation", "Etat", "Date acquisition", "Valeur acquisition",
        'Code immobilisation', "Modèle", "Localisation"
    ];

    const elementKeys = ["created_at", "designation_name", "state", "acquiry_date",
        "acquiry_value", "code_immobilisation", "materialModel", "localisation"];

    const [material_models, setMaterialModels] = useState([]);
    const [stateOptions, setStateOptions] = useState([]);

    // Récupération des données d'énumérations et des modèles
    useEffect(() => {
        const fetchEnums = async () => {
            try {
                const response = await api.get("/commons/getMaterialAttributes");
                setStateOptions(response.data.attributes?.state || []);
            } catch (error) {
                console.error("Erreur lors de la récupération des énumérations :", error);
            }
        };
        fetchEnums();
    }, []);

    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const response = await api.get(`/material_models`);
                if (response.data.status) {
                    setMaterialModels(response.data.material_models);
                }
            } catch (error) {
                console.error("Erreur lors de la récupération des modèles de matériel :", error);
            }
        };
        fetchOptions();
    }, []);

    const filteredData = resources?.filter((item) =>
        elementKeys.some((key) =>
            item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
    ) || [];

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    useEffect(() => {
        fetchResources();
        setLoading(false);
    }, []);

    const [uploadedImages, setUploadedImages] = useState({});
    const [images, setImages] = useState({})

    const handleUploadedImages = ({ id, file }) => {
        setUploadedImages((prev) => ({
            ...prev,
            [id]: file,
        }));

        switch (id) {
            case "image_down":
                setImageDown(file);
                break;
            case "image_top":
                setImageTop(file);
                break;
            case "image_left":
                setImageLeft(file);
                break;
            case "image_right":
                setImageRight(file);
                break;
            default:
                break;
        }
    };

    const handleDelete = async (id) => {
        try {
            const confirmed = await RemoveItem("materials", id);
            if (confirmed) {
                fetchResources();
            }
        } catch (error) {
            console.error("Erreur lors de la suppression :", error);
        }
    };

    const openFormModal = (resource = null) => {
        // Réinitialiser les images à chaque ouverture du modal
        setImageDown(null);
        setImageTop(null);
        setImageLeft(null);
        setImageRight(null);
        setUploadedImages({});

        MySwal.fire({
            title: resource ? "Modifier le matériel" : (
                <div className="card card-primary">
                    <div className="card-header">
                        <h3 className="card-title text-center">Enregistrement d'un matériel</h3>
                    </div>
                </div>
            ),
            width: "80%",
            html: (
                <div className="row">
                    <div>
                        <div className="row">
                            <div className="col">
                                <input
                                    id="swal-designation_name"
                                    className="form-control my-2"
                                    defaultValue={resource?.designation_name || ""}
                                    placeholder="Nom de désignation"
                                />
                            </div>
                            <div className="col">
                                <input
                                    id="swal-code_immobilisation"
                                    className="form-control my-2"
                                    defaultValue={resource?.code_immobilisation || ""}
                                    placeholder="Code immobilisation"
                                />
                            </div>
                        </div>

                        <div className="row">
                            <div className="col">
                                <select
                                    id="swal-state"
                                    className="form-control swal2-input"
                                    defaultValue={resource?.state || "default"}
                                >
                                    <option value="default" disabled>Sélectionner l'état</option>
                                    {stateOptions.length > 0 ? (
                                        stateOptions.map((option, index) => (
                                            <option key={index} value={option}>
                                                {option}
                                            </option>
                                        ))
                                    ) : (
                                        <option disabled>Aucune donnée disponible</option>
                                    )}
                                </select>
                            </div>
                            <div className="col">
                                <select
                                    id="swal-material_model"
                                    className="form-control swal2-input"
                                    defaultValue={resource?.material_model_id || "default"}
                                >
                                    <option value="default" disabled>Sélectionner le modèle de matériel</option>
                                    {material_models.length > 0 ? (
                                        material_models.map((option) => (
                                            <option key={option.id} value={option.id}>
                                                {option.name}
                                            </option>
                                        ))
                                    ) : (
                                        <option disabled>Aucune donnée disponible</option>
                                    )}
                                </select>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col">
                                <input
                                    id="swal-acquiry_value"
                                    type="numeric"
                                    className="form-control my-2"
                                    defaultValue={resource?.acquiry_value || ""}
                                    placeholder="Valeur d'acquisition"
                                />
                            </div>

                            <div className="col">
                                <input
                                    id="swal-acquiry_date"
                                    type="datetime-local"
                                    className="form-control my-2"
                                    defaultValue={resource?.acquiry_date || ""}
                                    placeholder="Date d'acquisition"
                                />
                            </div>
                        </div>
                    </div>
                    <ImageGallery resource={resource} returnUploadedImages={handleUploadedImages} images={images}/>
                </div>
            ),
            showCancelButton: true,
            confirmButtonText: resource ? "Mettre à jour" : "Ajouter",
            preConfirm: () => {
                const designation_name = document.getElementById("swal-designation_name").value;
                const code_immobilisation = document.getElementById("swal-code_immobilisation").value;
                const acquiry_date = document.getElementById("swal-acquiry_date").value;
                const acquiry_value = document.getElementById("swal-acquiry_value").value;
                const state = document.getElementById("swal-state").value;
                const material_model = document.getElementById("swal-material_model").value;

                if (image_down === null || image_top === null || image_left === null || image_right === null) {
                    Swal.showValidationMessage("Veuillez charger toutes les images !");
                    return false;
                }

                if (state === "default" || code_immobilisation === "" || material_model === "default") {
                    Swal.showValidationMessage("Veuillez remplir complètement les informations générales !");
                    return false;
                }

                console.log(image_down, image_top, image_left, image_right);

                return {
                    state,
                    code_immobilisation,
                    acquiry_date,
                    material_model_id: material_model,
                    acquiry_value,
                    image_down,
                    image_top,
                    image_left,
                    image_right,
                    designation_name,
                };
            },
        }).then(async (result) => {
            if (result.isConfirmed) {
                console.log(result.value);
                // Handle create or update here...
            }
        });
    };
    return (
        <>
            <section className="content">
                <div className="container-fluid">
                    <div className="row">
                        <div className="card table-responsive">
                            <div className="card-header row align-items-center">
                                <div className="col-lg-11 col-md-10 col-sm-9">
                                    <h3 className="card-title">Tous les matériels</h3>
                                </div>
                                <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                                    <Link
                                        onClick={() => openFormModal()}
                                        className="btn btn-primary"
                                        style={{ borderRadius: "50%" }}
                                    >
                                        <i className="fas fa-plus" />
                                    </Link>
                                </div>
                            </div>
                            <div className="card-body">
                                {loading ? (
                                    <div className="text-center">
                                        <i className="fas fa-spinner fa-spin fa-3x"></i>
                                        <p>Chargement en cours...</p>
                                    </div>
                                ) : (!resources || resources.length === 0) ? (
                                    <div className="text-center">Aucun matériel disponible.</div>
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
                                        <table className="table table-bordered table-hover text-nowrap mx-auto table-responsive">
                                            <thead>
                                                <tr>
                                                    <th className="text-center bg-secondary bg-opacity-50">Actions</th>
                                                    {columns.map((column, index) => (
                                                        <th className="text-center bg-secondary bg-opacity-50" key={index}>{column}</th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody className="mx-auto text-center">
                                                {currentItems.map((row) => (
                                                    <tr key={row.id}>
                                                        <td className="text-center">
                                                            <button
                                                                onClick={() => openFormModal(row)}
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

export default MaterialResource;
