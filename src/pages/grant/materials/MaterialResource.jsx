import React, { useEffect, useState } from "react";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import useMaterialStore from "./MaterialStore";
import api from "../../../services/api";
import RemoveItem from "../../../components/ui/RemoveItem";
import ImageGallery from "./ImageGallery";
import ReactDOM from 'react-dom';
import { MODAL_STYLES, OVERLAY_STYLES } from "../../constants/constants";
import ShowMaterial from "./ShoMaterial";
import { truncateText } from "../../constants/constants";


const MySwal = withReactContent(Swal);

const MaterialResource = () => {
  const { resources, fetchResources } = useMaterialStore();
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth, setResetWidth] = useState('150px');
  const [showModal, setShowModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [currentResource, setCurrentResource] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [material, setMaterial] = useState(null);

  //Etats pour gérer la modale pour créer ou modifier un matériel
  const [isCUMModal, setIsCUMModal] = useState(false);
  
  // États pour les images
  const [images, setImages] = useState({
    image_top: null,
    image_down: null,
    image_left: null,
    image_right: null
  });

  const [previewImages, setPreviewImages] = useState({
    image_top: null,
    image_down: null,
    image_left: null,
    image_right: null
  });

  const columns = [
    "Date d'enregistrement", "Désignation", "Etat", "Date acquisition", 
    "Valeur acquisition", 'Code immobilisation', "Modèle", "Localisation"
  ];

  const elementKeys = [
    "created_at", "designation_name", "state", "acquiry_date",
    "acquiry_value", "code_immobilisation", "materialModel", "localisation"
  ];

  const [materialModels, setMaterialModels] = useState([]);
  const [stateOptions, setStateOptions] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [enumsResponse, modelsResponse] = await Promise.all([
          api.get("/commons/getMaterialAttributes"),
          api.get("/material_models")
        ]);

        setStateOptions(enumsResponse.data.attributes?.state || []);
        
        if (modelsResponse.data.status) {
          setMaterialModels(modelsResponse.data.material_models);
        }

        await fetchResources();
        setLoading(false);
      } catch (error) {
        console.error("Erreur lors du chargement des données:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [fetchResources]);

  const filteredData = resources?.filter((item) =>
    elementKeys.some((key) =>
      item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  ) || [];

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleImageChange = (field, file) => {
    if (!file) return;

    // Vérification du type et de la taille
    if (!file.type.startsWith("image/")) {
      Swal.fire("Erreur", "Le fichier doit être une image", "error");
      return;
    }

    if (file.size > 2 * 1024 * 1024) { // 2MB
      Swal.fire("Erreur", "L'image ne doit pas dépasser 2MB", "error");
      return;
    }

    setImages(prev => ({ ...prev, [field]: file }));
    setPreviewImages(prev => ({ 
      ...prev, 
      [field]: URL.createObjectURL(file) 
    }));
  };

  const handleDelete = async (id) => {
    try {
      const confirmed = await RemoveItem("materials", id);
      if (confirmed) {
        await fetchResources();
        Swal.fire("Succès", "Matériel supprimé avec succès", "success");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
      Swal.fire("Erreur", "La suppression a échoué", "error");
    }
  };

  const openFormModal = (resource = null) => {
    setCurrentResource(resource);
    setIsEditMode(!!resource);
    // Réinitialiser les images
    setImages({
      image_top: null,
      image_down: null,
      image_left: null,
      image_right: null
    });

    setPreviewImages({
      image_top: resource?.image_top || null,
      image_down: resource?.image_down || null,
      image_left: resource?.image_left || null,
      image_right: resource?.image_right || null
    });

    setShowModal(true);
  };



  const closeModal = () => {
    setShowModal(false);
    setCurrentResource(null);
    setIsEditMode(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const formValues = Object.fromEntries(formData.entries());

    // Vérification des champs obligatoires
    if (!formValues.designation_name || !formValues.code_immobilisation || 
        !formValues.state || !formValues.material_model_id) {
      Swal.fire("Erreur", "Veuillez remplir tous les champs obligatoires", "error");
      return;
    }

    // Ajout des images au FormData
    Object.entries(images).forEach(([key, file]) => {
      if (file) formData.append(key, file);
    });

    try {
      setLoading(true);
      
      const endpoint = isEditMode 
        ? `/materials/${currentResource.id}` 
        : "/materials";
      
      const method = isEditMode ? "put" : "post";
      
      const response = await api[method](endpoint, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (response.data.status) {
        Swal.fire(
          "Succès", 
          isEditMode 
            ? "Matériel mis à jour avec succès" 
            : "Matériel créé avec succès", 
          "success"
        );
        await fetchResources();
        closeModal();
      }
    } catch (error) {
      console.error("Erreur:", error);
      Swal.fire(
        "Erreur", 
        error.response?.data?.message || "Une erreur est survenue", 
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  const MaterialFormModal = () => {
    if (!showModal) return null;

    return ReactDOM.createPortal(
      <>
        <div style={OVERLAY_STYLES} onClick={closeModal} role="presentation" />
        <div style={MODAL_STYLES} role="dialog" aria-modal="true">
          <div className="container-fluid">
            <div className="card card-primary">
              <div className="card-header">
                <h3 className="card-title">
                  {isEditMode ? "Modifier le matériel" : "Enregistrement d'un matériel"}
                </h3>
                <button 
                  type="button" 
                  className="close" 
                  onClick={closeModal}
                  aria-label="Close"
                >
                  <span aria-hidden="true">×</span>
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Désignation *</label>
                        <input
                          name="designation_name"
                          className="form-control"
                          defaultValue={currentResource?.designation_name || ""}
                          placeholder="Nom de désignation"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>Code immobilisation *</label>
                        <input
                          name="code_immobilisation"
                          className="form-control"
                          defaultValue={currentResource?.code_immobilisation || ""}
                          placeholder="Code immobilisation"
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label>État *</label>
                        <select
                          name="state"
                          className="form-control"
                          defaultValue={currentResource?.state || ""}
                          required
                        >
                          <option value="">Sélectionner l'état</option>
                          {stateOptions.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Modèle *</label>
                        <select
                          name="material_model_id"
                          className="form-control"
                          defaultValue={currentResource?.material_model_id || ""}
                          required
                        >
                          <option value="">Sélectionner le modèle</option>
                          {materialModels.map((model) => (
                            <option key={model.id} value={model.id}>
                              {model.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Valeur d'acquisition</label>
                        <input
                          type="number"
                          name="acquiry_value"
                          className="form-control"
                          defaultValue={currentResource?.acquiry_value || ""}
                          placeholder="Valeur d'acquisition"
                        />
                      </div>

                      <div className="form-group">
                        <label>Date d'acquisition</label>
                        <input
                          type="datetime-local"
                          name="acquiry_date"
                          className="form-control"
                          defaultValue={currentResource?.acquiry_date || ""}
                        />
                      </div>

                      <div className="form-group">
                        <label>Localisation</label>
                        <input
                          name="localisation"
                          className="form-control"
                          defaultValue={currentResource?.localisation || ""}
                          placeholder="Localisation"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="row mt-3">
                    <div className="col-12">
                      <ImageGallery
                        resource={currentResource}
                        // previewImages={previewImages}
                        onImageChange={handleImageChange}
                      />
                    </div>
                  </div>
                </div>

                <div className="card-footer text-right">
                  <button 
                    type="button" 
                    className="btn btn-secondary mr-2" 
                    onClick={closeModal}
                  >
                    Annuler
                  </button>
                  <button 
                    type="submit" 
                    className="btn btn-primary" 
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm mr-2" role="status"></span>
                        {isEditMode ? "Mise à jour..." : "Création..."}
                      </>
                    ) : (
                      isEditMode ? "Mettre à jour" : "Ajouter"
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </>,
      document.getElementById('portal')
    );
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
                  <button
                    onClick={() => openFormModal()}
                    className="btn btn-primary"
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
                ) : resources?.length === 0 ? (
                  <div className="text-center py-5">Aucun matériel disponible.</div>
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
                      <table className="table table-bordered table-hover">
                        <thead>
                          <tr>
                            <th className="text-center bg-secondary">Actions</th>
                            {columns.map((column, index) => (
                              <th className="text-center bg-secondary" key={index}>
                                {column}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {currentItems.map((row) => (
                            <tr key={row.id}>
                              <td className="text-center" style={{ minWidth: '150px' }}>
                                <button
                                  onClick={() => openFormModal(row)}
                                  className="btn btn-sm btn-secondary mx-1"
                                  title="Modifier"
                                >
                                  <i className="fa-regular fa-pen-to-square"></i>
                                </button>
                                <button
                                  onClick={() =>{ setMaterial(material);setShowDetailModal(true)}}
                                  className="btn btn-sm btn-primary mx-1"
                                  title="Détails"
                                >
                                  <i className="fa-regular fa-eye"></i>
                                </button>
                                <button
                                  onClick={() => handleDelete(row.id)}
                                  className="btn btn-sm btn-danger mx-1"
                                  title="Supprimer"
                                >
                                  <i className="fas fa-trash"></i>
                                </button>
                              </td>
                              {elementKeys.map((key, index) => (
                                <td key={index} title={row[key]}>
                                  {truncateText(row[key]?.toString(), 30)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="pagination-wrapper mt-3">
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
        <>
        <MaterialFormModal />
        <ShowMaterial isOpen={showDetailModal} onClose={()=>setShowDetailModal(false)} />
      </>
    </>
  );
};

export default MaterialResource;