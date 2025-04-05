import React, { useState, useEffect } from "react";
import api from "../../../services/api";
import useGrantingStore from "./GrantingStore";
import RemoveItem from "../../../components/ui/RemoveItem";
import { Link } from "react-router-dom";

const truncateText = (text, maxLength) => {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
  };

const GrantingModal = ({ isOpen, onClose, onSubmit, resource, materials, beneficiaryTypeOptions, granting_motives, api }) => {
  const [beneficiaryType, setBeneficiaryType] = useState(resource?.beneficiaryType || "default");
  const [beneficiaryId, setBeneficiaryId] = useState(resource?.beneficiary || "default");
  const [grantingMotiveId, setGrantingMotiveId] = useState(resource?.granting_motive || "default");
  const [materialId, setMaterialId] = useState(resource?.material_id || "default");
  const [grantingDate, setGrantingDate] = useState(resource?.granting_date || "");
  const [expireDate, setExpireDate] = useState(resource?.expire_date || "");
  const [beneficiaryOptions, setBeneficiaryOptions] = useState([]);

  // Charger les bénéficiaires lorsque le type change
  useEffect(() => {
    const fetchOptions = async () => {
      try {
        if (beneficiaryType === "default") return;
        const response = await api.get(`/${beneficiaryType}`);
        if (response.data.status) {
          setBeneficiaryOptions(response.data[beneficiaryType]);
        } else {
          setBeneficiaryOptions([]);
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des bénéficiaires :", error);
        setBeneficiaryOptions([]);
      }
    };

    fetchOptions();
  }, [beneficiaryType, api]);

  const handleSubmit = () => {
    if (beneficiaryType === "default" || beneficiaryId === "default") {
      alert("Veuillez sélectionner la nature et le bénéficiaire !");
      return;
    }

    const formData = { beneficiaryId, beneficiaryType, grantingMotiveId, expireDate, grantingDate, materialId };
    onSubmit(formData);
    onClose(); // Ferme le modal après soumission
  };

  if (!isOpen) return null; // Ne pas afficher si `isOpen` est false

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{resource ? "Modifier l'octroi" : "Ajouter un nouvel octroi"}</h2>

        <select
          disabled={!!resource}
          className="form-control"
          value={materialId}
          onChange={(e) => setMaterialId(e.target.value)}
        >
          <option value="default" disabled>Sélectionner le matériel</option>
          {materials.map((option) => (
            <option key={option.id} value={option.id}>
              {option.designation_name || option.code_immobilisation}
            </option>
          ))}
        </select>

        <select
          disabled={!!resource}
          className="form-control"
          value={beneficiaryType}
          onChange={(e) => setBeneficiaryType(e.target.value)}
        >
          <option value="default" disabled>Sélectionner la nature du bénéficiaire</option>
          {beneficiaryTypeOptions.map((option, index) => (
            <option key={index} value={option.key}>
              {option.label}
            </option>
          ))}
        </select>

        <select
          disabled={!!resource}
          className="form-control"
          value={beneficiaryId}
          onChange={(e) => setBeneficiaryId(e.target.value)}
        >
          <option value="default" disabled>Sélectionner le bénéficiaire</option>
          {beneficiaryOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name || option.number || option.fullName}
            </option>
          ))}
        </select>

        <input
          type="datetime-local"
          className="form-control"
          value={grantingDate}
          onChange={(e) => setGrantingDate(e.target.value)}
        />
        <input
          type="datetime-local"
          className="form-control"
          value={expireDate}
          onChange={(e) => setExpireDate(e.target.value)}
        />

        <select
          className="form-control"
          value={grantingMotiveId}
          onChange={(e) => setGrantingMotiveId(e.target.value)}
        >
          <option value="default" disabled>Sélectionner le motif</option>
          {granting_motives.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>

        <div className="modal-actions">
          <button onClick={handleSubmit}>{resource ? "Mettre à jour" : "Ajouter"}</button>
          <button onClick={onClose} className="cancel">Annuler</button>
        </div>
      </div>
    </div>
  );
};


const Granting = () => {
    const {
        resources,
        sub_resources,
        selected,
        fetchResources,
        createResource,
        updateResource,
      } = useGrantingStore();
    
      const [loading, setLoading] = useState(true);
      const [searchTerm, setSearchTerm] = useState("");
      const [currentPage, setCurrentPage] = useState(1);
      const [itemsPerPage] = useState(10);
      const [resetWidth,setResetWidth] = useState('150px');
      const [beneficiaryType,setBeneficiaryType] = useState("agencies")
      const [beneficiaryId,setBeneficiaryId] = useState("")
      const [isModalOpen, setIsModalOpen] = useState(false);
      const [selectedResource, setSelectedResource] = useState(null);
    

      const handleOpenModal = (resource = null) => {
        setSelectedResource(resource);
        setIsModalOpen(true);
      };
    
      const handleCloseModal = () => {
        setIsModalOpen(false);
      };
    
      const handleSubmit = async (data) => {
        if (selectedResource) {
          await api.put(`/octroi/${selectedResource.id}`, data);
        } else {
          await api.post("/octroi", data);
        }
        console.log("Données envoyées :", data);
        handleCloseModal();
      };

      const columns=["Date d'octroi", "Date d'expiration de l'octroi", "Matériel","Bénéficiaire","Motif d'octroi"];
      const elementKeys=["granting_date", "expire_date", "material","beneficiary","granting_motive"]
    
      const beneficiaryTypeOptions = [
        { key: "offices", label: "Bureau" },
        { key: "agencies", label: "Agence" },
        { key: "partitions", label: "Partition" },
        { key: "users", label: "Employé" },
    ];
      
      const [beneficiaryOptions,setBeneficiaryOptions] = useState([]) 
      const [granting_motives,setGrantingMotives] = useState([])
      const [materials,setMaterials] = useState([]);
    
      useEffect(() => {
        const fetchOptions = async () => {
          try {
            if (!beneficiaryType) return; 
            const response = await api.get(`/${beneficiaryType}`);
            if (response.data.status) {
              setBeneficiaryOptions(response.data[beneficiaryType]); 
            } else {
              setBeneficiaryOptions([]); 
            }
          } catch (error) {
            console.error("Erreur lors de la récupération des bénéficiaires :", error);
            setBeneficiaryOptions([]); 
          }
        };
    
        fetchOptions();
      }, [beneficiaryType]); 
    
      useEffect(() => {
    
        const fetchData = async () => {
          try {
            const [motivesResponse, materialsResponse] = await Promise.all([
              api.get(`/granting_motives`),
              api.get(`/materials`),
            ]);
      
            if (motivesResponse.data.status) {
              setGrantingMotives(motivesResponse.data.granting_motives);
            }
            if (materialsResponse.data.status) {
              setMaterials(materialsResponse.data.materials);
            }
          } catch (error) {
            console.error("Erreur lors de la récupération des données :", error);
          }
        };
      
        fetchData();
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
                            onClick={()=> <GrantingModal 
                                isOpen={isModalOpen}
                                onClose={handleCloseModal}
                                onSubmit={handleSubmit}
                                materials={materials}
                                beneficiaryTypeOptions={beneficiaryTypeOptions}
                                granting_motives={granting_motives}
                                api={api}
                                />}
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
                        <div className="text-center">Aucun octroi disponible.</div>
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
                                    onClick={() => <GrantingModal 
                                        resource={row} 
                                        isOpen={isModalOpen}
                                        onClose={handleCloseModal}
                                        onSubmit={handleSubmit}
                                        materials={materials}
                                        beneficiaryTypeOptions={beneficiaryTypeOptions}
                                        granting_motives={granting_motives}
                                        api={api}
                                        />}
                                    className="btn btn-secondary mx-2"
                                  >
                                    <i className="fa-regular fa-pen-to-square" style={{fontSize:"1rem"}}></i>
                                  </button>
                                  <button
                                    // onClick={() => openShowModal(row)}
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
}

export default Granting
