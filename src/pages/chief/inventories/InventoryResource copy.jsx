import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import withReactContent from "sweetalert2-react-content";
import Swal from "sweetalert2";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import api from "../../../services/api";
import RemoveItem from "../../../components/ui/RemoveItem";
import useInventoryStore from "./InventoryStore";
import InventoryForm from "./InventoryForm";
import { Html5QrcodeScanner } from "html5-qrcode";
import ListAllMaterial from "../../../components/ui/ListAllMaterial";

const WithQrCode = () => {
  const [scanResult, setScanResult] = useState(null);
  const [error, setError] = useState("")

  useEffect(() => {
    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1
      }
    );

    scanner.render(
      (decodedText) => {
        setScanResult(decodedText);
        scanner.clear();
      },
      (error) => {
        console.log(error);
        setError('Nous avons rencontré une erreur los du scan.Veillez réessayer.')
      }
    );
    return () => scanner.clear();
  }, []);

  return (
    <div className='mx-auto'>
      <h2 className='text-center'>Scanner le QR Code</h2>
      {!scanResult ? (<div id="reader" className="row"></div>) :
        (<InventoryForm material_id={scanResult} />)}
    </div>
  );
};

const WithoutQrCode = ({ returnMaterials, returnSelectedMaterial }) => {
  const [agencyOptions, setAgencyOptions] = useState([]);
  const [partitionOptions, setPartitionOptions] = useState([]);
  const [officeOptions, setOfficeOptions] = useState([]);
  const [usersOptions, setUsersOptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [agency, setAgency] = useState("");
  const [partition, setPartition] = useState("");
  const [office, setOffice] = useState("");
  const [employee, setEmployee] = useState("");
  const [materials, setMaterials] = useState([]);
  const [material, setMaterial] = useState("");
  const [searchItem, setSearchItem] = useState("");
  const [openfForm, setOpenForm] = useState(true)


  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Nombre d'éléments par page

  // Filtrer les matériels affichés selon la recherche
  const filteredMaterials = materials.filter(material =>
    material?.localisation.toLowerCase().includes(searchItem.toLowerCase())
  );

  // Calculer les index pour la pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentMaterials = filteredMaterials.slice(indexOfFirstItem, indexOfLastItem);

  // Changer de page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleMaterial = (e) => {
    const selected = e.target.value;
    setMaterial(selected);
    if (returnSelectedMaterial) {
      returnSelectedMaterial(selected);
    }
    setTimeout(() => {
      setOpenForm(false);
    }, 200);
  };

  useEffect(() => {
    if (!materials) return;
    if (returnMaterials) {
      returnMaterials(materials);
    }
  }, [materials, returnMaterials]);

  //Tous les agences, départements,bureaux,employés de l'inventoriste ou du chief d'inventoriste
  useEffect(() => {
    const fetchAgencies = async () => {
      try {
        const response = await api.get("commons/getInventoryOptions");

        if (response.data.status) {
          setAgencyOptions(response.data.agencies || []);
          setPartitionOptions(response.data.partitions || []);
          setOfficeOptions(response.data.offices || []);
          setUsersOptions(response.data.users || []);
        }
      } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
      } finally {
        setLoading(false);
      }
    };
    fetchAgencies();
  }, []);

  //Tous les matériels de l'agence selectionnée
  useEffect(() => {
    if (!agency) return;
    const fetchData = async () => {
      try {
        const response = await api.get(`/agencies/${agency}`);
        if (response.data.status) {
          setMaterials(response.data.materials || []);
        }
      } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
      }
    };
    fetchData();
  }, [agency]);


  //Tous les matériels du département (partition) selectionné
  useEffect(() => {
    if (!partition) return;
    const fetchData = async () => {
      try {
        const response = await api.get(`/partitions/${partition}`);
        if (response.data.status) {
          setMaterials(response.data.materials || []);
        }
      } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
      }
    };
    fetchData();
  }, [partition]);

  //Tous les matériels du bureau selectionné
  useEffect(() => {
    if (!office) return;
    const fetchData = async () => {
      try {
        const response = await api.get(`/offices/${office}`);
        if (response.data.status) {
          setMaterials(response.data.materials || []);
        }
      } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
      }
    };
    fetchData();
  }, [office]);

  //Tous les matériels de l'employé selectionné
  useEffect(() => {
    if (!employee) return;
    const fetchData = async () => {
      try {
        const response = await api.get(`/users/${employee}`);
        if (response.data.status) {
          setMaterials(response.data.materials || []);
        }
      } catch (error) {
        setError("Une erreur est survenue. Veuillez réessayer.");
      }
    };
    fetchData();
  }, [employee]);

  return (
      <div className="col-lg-3 col-md-12 m-2 rounded border">
        <p>
          <label htmlFor="agency">Agence</label>
          <select
            name="agency"
            value={agency}
            onChange={(e) => setAgency(e.target.value)}
            id="agency"
            className='form-control'
          >
            <option value="" disabled>Choisissez l'agence</option>
            {agencyOptions.length > 0 ?
              agencyOptions.map((agency) => (
                <option key={agency.id} value={agency.id}>{agency.name}</option>
              )) : <option disabled>Aucune agence disponible</option>}
          </select>
        </p>
        <p>
          <label htmlFor="partition">Département</label>
          <select
            name="partition"
            value={partition}
            onChange={(e) => setPartition(e.target.value)}
            id="partition"
            className='form-control'
          >
            <option value="" disabled>Choisissez le département</option>
            {partitionOptions.length > 0 ?
              partitionOptions.map((partition) => (
                <option key={partition.id} value={partition.id}>{partition.name}</option>
              )) : <option disabled>Aucun département disponible</option>}
          </select>
        </p>
        <p>
          <label htmlFor="office">Bureau</label>
          <select
            name="office"
            value={office}
            onChange={(e) => setOffice(e.target.value)}
            id="office"
            className='form-control'
          >
            <option value="" disabled>Choisissez le département</option>
            {officeOptions.length > 0 ?
              officeOptions.map((office) => (
                <option key={office.id} value={office.id}>{office.number}</option>
              )) : <option disabled>Aucun bureau disponible</option>}
          </select>
        </p>
        <p>
          <label htmlFor="user">Employé</label>
          <select
            name="user"
            value={employee}
            onChange={(e) => setEmployee(e.target.value)}
            id="user"
            className='form-control'
          >
            <option value="" disabled>Choisissez l'employé</option>
            {usersOptions.length > 0 ?
              usersOptions.map((user) => (
                <option key={user.id} value={user.id}>{user.fullName}</option>
              )) : <option disabled>Aucun employé disponible</option>}
          </select>
        </p>
        <p>
          <label htmlFor="material">Matériel</label>
          <select
            name="material"
            value={material}
            onChange={handleMaterial}
            id="material"
            className="form-control"
          >
            <option value="" disabled>Choisissez un matériel</option>
            {materials.length > 0 ? (
              materials.map((mat) => (
                <option key={mat.id} value={mat.id}>{mat.name}</option>
              ))
            ) : (
              <option disabled>Aucun matériel disponible</option>
            )}
          </select>
        </p>
      </div>
  );
};

const FoundedMaterials = ({ materials, selectedMaterial, onSelect }) => {
  const [searchItem, setSearchItem] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // Nombre d'éléments par page

  // Filtrer les matériels affichés selon la recherche
  const filteredMaterials = materials.filter(material =>
    material?.localisation.toLowerCase().includes(searchItem.toLowerCase())
  );

  // Calculer les index pour la pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentMaterials = filteredMaterials.slice(indexOfFirstItem, indexOfLastItem);

  // Changer de page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleSelect = (material) => {
    if (onSelect) {
      onSelect(material);
    }
  };

  return (
    <div className="col m-2 rounded border">
      <div className="row m-2">
        <input
          type="text"
          className="form-control"
          name="searchItem"
          value={searchItem}
          onChange={(e) => setSearchItem(e.target.value)}
          placeholder="Rechercher un matériel..."
        />
      </div>
      <ListAllMaterial
        occupant_name
        selectedValue={selectedMaterial}
        materials={currentMaterials}
        onSelect={handleSelect}
      />
      <div className="pagination mt-3">
        {Array.from({ length: Math.ceil(filteredMaterials.length / itemsPerPage) }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => paginate(i + 1)}
            className={`btn btn-sm ${currentPage === i + 1 ? 'btn-primary' : 'btn-secondary'} mx-1`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

const truncateText = (text, maxLength) => {
  return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
};


const MySwal = withReactContent(Swal);

const InventoryResource = () => {
  const {
    resources,
    sub_resources,
    selected,
    fetchResources,
    createResource,
    updateResource,
    clearSelection,
  } = useInventoryStore();
  //Definition des states
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth, setResetWidth] = useState('150px');
  const columns = ["Date de réalisation", "Statut du matériel", "Etat du matériel", "Type Occupant", "Occupant", "Date de début session", "Date de fin session", "Inventoriste", "Observation"]
  const elementKeys = ["inventory_date", "material_status", "material_state", "occupantType", "occupant", "start_date_session", "end_date_session", "inventor", "observation"]
  const [code_immobilisation, setCodeImmobilisation] = useState('')
  const [materials, setMaterials] = useState([])
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  const handleMaterialsUpdate = (updatedMaterials) => {
    setMaterials(updatedMaterials);
  };

  const handleMaterialSelect = (material) => {
    setSelectedMaterial(material);
    console.log("Selected Material:", material); // Debugging or further processing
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
    fetchResources();
    setLoading(false)
  }, []);

  const handleReader = () => {
    setOpenQrCode(true)
  }
  const [openQrCode, setOpenQrCode] = useState(false);

  const handleDelete = async (id) => {
    const confirmed = await RemoveItem("inventories", id);
    if (confirmed) {
      fetchResources()
    }
  };

  const openFormModal = (resource = null) => {
    MySwal.fire({
      title: resource ? "Modifier l'inventaire" :<div className="card card-primary">
      <div className="card-header">
        <h3 className="card-title">Enregistrement d'un nouvel inventaire</h3>
      </div>
    </div> ,
      width: "80%",
      html: (
        <section className="content">
          <div className="container-fluid">
            {openQrCode && <WithQrCode />}
            <div className="row align-items-center m-2">
              <div className="col-lg-11 col-md-10 col-sm-6">
                <input
                  className='col-3 form-control btn-md p-2 border rounded-3'
                  type="text"
                  id='code_immobilisation'
                  name='code_immobilisation'
                  onChange={(e) => setCodeImmobilisation(e.target.value)}
                  placeholder='Par code immobilisation'
                />
              </div>
              <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                <button
                  onClick={handleReader}
                  className="btn btn-white"
                  style={{ borderRadius: "30%", fontSize: "1.5rem", color: "white", backgroundColor: "gray" }}
                >
                  <i className="fas fa-qrcode" />
                </button>
              </div>
            </div>
            <div className="row">
             <WithoutQrCode
                returnMaterials={handleMaterialsUpdate}
                returnSelectedMaterial={handleMaterialSelect}
              />
             <FoundedMaterials
                materials={materials}
                selectedMaterial={selectedMaterial}
                onSelect={handleMaterialSelect}
              />
            </div>
          </div>
        </section>
      ),
      showCancelButton: true,
      confirmButtonText: resource ? "Mettre à jour" : "Ajouter",
      preConfirm: () => {
        const name = document.getElementById("swal-name").value;
        const email = document.getElementById("swal-email").value;
        const affiliate = document.getElementById("swal-affiliate").value;
        const town = document.getElementById("swal-town").value;
        if (affiliate === "default" || town === "default") {
          Swal.showValidationMessage("Veuillez sélectionner une filiale et une ville !");
          return false;
        }
        return { name, email, affiliate_id: affiliate, town_id: town };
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

  const openShowModal = (resource, label = "Détails de l'agence") => {
    MySwal.fire({
      title: <p className="text-gray" style={{ color: "gray", fontWeight: "normal" }}>{label}</p>,
      html: (
        <div className="row container-fluid">
          <Tabs>
            <TabList>
              <Tab>Catéristiques de l'inventaire</Tab>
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
                {sub_resources?.length > 0 ? sub_resources.map(
                  ((sub_resource) => (<div>
                    <div className="col card" key={sub_resource.id}>
                      <label className="card-title" htmlFor={sub_resource.name}>Nom sous-catégorie</label>
                      <p className="card-content">{sub_resource.name}</p>
                    </div>
                  </div>))
                ) : <p className="text-danger">Aucune sous-catégorie disponible.</p>}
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
            <div className="card">
              <div className="card-header row align-items-center">
                <div className="col-lg-11 col-md-10 col-sm-9">
                  <h3 className="card-title">Tous les inventaires</h3>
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
                  <div className="text-center">Aucune agence disponible.</div>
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
    </>
  );
};

export default InventoryResource;
