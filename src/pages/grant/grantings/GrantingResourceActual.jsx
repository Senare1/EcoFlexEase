import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import useGrantingStore from "./GrantingStore";
import api from "../../../services/api";
import RemoveItem from "../../../components/ui/RemoveItem";

const truncateText = (text, maxLength) => {
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};

const MySwal = withReactContent(Swal);

const GrantingResource = ({ material = null }) => {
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
  const [resetWidth, setResetWidth] = useState('150px');
  const [beneficiaryType, setBeneficiaryType] = useState("");
  const [beneficiaryId, setBeneficiaryId] = useState("");
  const [beneficiaryOptions, setBeneficiaryOptions] = useState([]);
  const [granting_motives, setGrantingMotives] = useState([]);
  const [materials, setMaterials] = useState([]);

  const columns = ["Date d'octroi", "Date d'expiration de l'octroi", "Matériel", "Bénéficiaire", "Motif d'octroi"];
  const elementKeys = ["granting_date", "expire_date", "material", "beneficiary", "granting_motive"];

  const beneficiaryTypeOptions = [
    { key: "offices", label: "Bureau" },
    { key: "agencies", label: "Agence" },
    { key: "partitions", label: "Partition" },
    { key: "users", label: "Employé" },
  ];

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        if (!beneficiaryType || beneficiaryType === "default") return;
        const response = await api.get(`/${beneficiaryType}`);
        if (response.data.status) {
          setBeneficiaryOptions(response.data[beneficiaryType]);
          setBeneficiaryId("");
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
    setLoading(false);
  }, []);

  const handleDelete = async (id) => {
    const confirmed = await RemoveItem("grantings", id);
    if (confirmed) {
      fetchResources();
    }
  };

  const openFormModal = (resource = null) => {
    // Set initial values if editing
    if (resource) {
      setBeneficiaryType(resource.beneficiary_type);
      setBeneficiaryId(resource.beneficiary_id);
    } else {
      setBeneficiaryType("");
      setBeneficiaryId("");
    }

    MySwal.fire({
      title: resource ? "Modifier l'octroi" : <p className="text-gray text-info" style={{ color: "gray", fontWeight: "normal" }}>Ajouter un nouvel octroi</p>,
      html: (
        <div className="row container-fluid">
          <select
            disabled={!!resource}
            id="swal-material"
            className="form-control swal2-input my-2"
            defaultValue={resource?.material_id || "default"}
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
            onChange={(e) => setBeneficiaryType(e.target.value)}
            id="swal-beneficiary_type"
            className="form-control swal2-input my-2"
            defaultValue={resource?.beneficiary_type || "default"}
          >
            <option value="default" disabled>Sélectionner la nature du bénéficiaire</option>
            {beneficiaryTypeOptions.map((option, index) => (
              <option key={index} value={option.key}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            disabled={!!resource || !beneficiaryType}
            id="swal-beneficiary"
            className="form-control swal2-input my-2"
            defaultValue={resource?.beneficiary_id || "default"}
          >
            <option value="default" disabled>Sélectionner le bénéficiaire</option>
            {beneficiaryOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name || option.number || option.fullName}
              </option>
            ))}
          </select>

          <input
            id="swal-granting_date"
            type="datetime-local"
            className="form-control my-2"
            defaultValue={resource?.granting_date || ""}
            placeholder="Date d'octroi"
          />

          <input
            id="swal-expire_date"
            type="datetime-local"
            className="form-control my-2"
            defaultValue={resource?.expire_date || ""}
            placeholder="Date d'expiration"
          />

          <select
            id="swal-granting_motive"
            className="form-control swal2-input my-2"
            defaultValue={resource?.granting_motive_id || "default"}
          >
            <option value="default" disabled>Sélectionner le motif</option>
            {granting_motives.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
        </div>
      ),
      showCancelButton: true,
      confirmButtonText: resource ? "Mettre à jour" : "Ajouter",
      preConfirm: () => {
        const getValue = (id) => document.getElementById(id).value;
        
        const values = {
          material_id: getValue("swal-material"),
          beneficiary_type: getValue("swal-beneficiary_type"),
          beneficiary_id: getValue("swal-beneficiary"),
          granting_date: getValue("swal-granting_date"),
          expire_date: getValue("swal-expire_date"),
          granting_motive_id: getValue("swal-granting_motive")
        };

        if (values.beneficiary_type === "default" || values.beneficiary_id === "default") {
          Swal.showValidationMessage("Veuillez sélectionner la nature et le bénéficiaire !");
          return false;
        }

        return values;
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

  const openShowModal = (resource, label = "Détails de l'agence") => {
    MySwal.fire({
      title: <p className="text-gray" style={{ color: "gray", fontWeight: "normal" }}>{label}</p>,
      html: (
        <div className="row container-fluid">
          <Tabs>
            <TabList>
              <Tab>Caractéristiques de l'octroi</Tab>
              <Tab>Agences</Tab>
            </TabList>
            <TabPanel>
              <div className="row">
                <div className="col border border-2 rounded-3">
                  <span className="text-gray m-0">Date d'enregistrement</span>
                  <p className="mr-1">{resource?.created_at || "Non défini"}</p>
                  <span className="text-gray m-0">Dernière mise à jour</span>
                  <p className="mr-1">{resource?.updated_at || "Non défini"}</p>
                  <span className="text-gray m-0">Nom</span>
                  <p className="mr-1">{resource?.name || "Non défini"}</p>
                </div>
                <div className="col m-1 border border-2 rounded-3">
                  <span className="text-gray m-0">Filiale</span>
                  <p className="">{resource?.affiliate || "Non défini"}</p>
                </div>
                <div className="col m-1 border border-2 rounded-3">
                  <span className="text-gray m-0">Ville</span>
                  <p className="">{resource?.town || "Non défini"}</p>
                </div>
              </div>
            </TabPanel>
            <TabPanel>
              <div className="row">
                {sub_resources?.length > 0 ? (
                  sub_resources.map((sub_resource) => (
                    <div className="col card" key={sub_resource.id}>
                      <label className="card-title" htmlFor={sub_resource.name}>Nom sous-catégorie</label>
                      <p className="card-content">{sub_resource.name}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-danger">Aucune sous-catégorie disponible.</p>
                )}
              </div>
            </TabPanel>
          </Tabs>
        </div>
      ),
      showCloseButton: true,
    });
  };

  return (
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
                  onClick={() => openFormModal()}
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
                  <table className={`table table-bordered table-hover text-nowrap mx-auto table-responsive`}>
                    <thead>
                      <tr>
                        <th className="text-center bg-secondary bg-opacity-50">Actions</th>
                        {columns.map((column, index) => (
                          <th className="text-center bg-secondary bg-opacity-50" key={index}>{column}</th>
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
                              <i className="fa-regular fa-pen-to-square" style={{ fontSize: "1rem" }}></i>
                            </button>
                            <button
                              onClick={() => openShowModal(row)}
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
  );
};

export default GrantingResource;