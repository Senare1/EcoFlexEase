import React, { useEffect, useState } from 'react'
import { truncateText } from '../../constants/constants';
import Swal from 'sweetalert2';
import RemoveItem from '../../../components/ui/RemoveItem';
import useMaterialStore from './MaterialStore';
import ShowMaterial from './ShoMaterial';
import CUMaterial from './CUMaterial';

/*
Ce composant MaterialPage est une page de gestion des matériels.
Il permet d'afficher la liste des matériels, de filtrer les matériels par nom,
Il permet également d'ajouter, de modifier et de supprimer des matériels.
*/
const MaterialPage = () => {
    //Importation des resources matériels
    const { resources, fetchResources } = useMaterialStore();

    //Définition des états pour gérer le chargement, la recherche et la pagination
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(5);
    const [resetWidth, setResetWidth] = useState('150px');


    //Colonnes et clés d'éléments à afficher dans le tableau
    const columns = [
        "Date d'enregistrement", "Désignation", "Etat", "Date acquisition", 
        "Valeur acquisition", 'Code immobilisation', "Modèle", "Localisation"
      ];
    
    const elementKeys = [
        "created_at", "designation_name", "state", "acquiry_date",
        "acquiry_value", "code_immobilisation", "materialModel", "localisation"
      ];

    
    //Definfition de la fonction pour filtrer les données en fonction du terme de recherche
    const filteredData = resources.filter((item) =>
        elementKeys.some((key) =>
            item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
        )
     ) || [];

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    //Fonction pour gérer la suppression d'un matériel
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

    //Verifier si les données sont en cours de chargement
      useEffect(() => {
        fetchResources();
        setLoading(false)
      }, [fetchResources]);

      //Etat de la modal pour afficher les détails du matériel
        const [isShowModal, setIsShowModal] = useState(false);
        const [material, setMaterial] = useState(null);
        const handleShowMaterial = (material) => {
            setMaterial(material);
            setIsShowModal(true);
        };

     //Etat de la modal pour ajouter et modifier un matériel
     const [isCUModal, setIsCUModal] = useState(false);
    
     const handleCUMaterial = (material=null) => {
       setMaterial(material);
        setIsCUModal(true);
     };

    //Retourner la liste des matériels avec les boutons d'actions
  return (
    <>
        <section className="content">
        <div className="container-fluid">
          <div className="row ">
            <div className="card table-responsive mt-3">
              <div className="card-header row align-items-center">
                <div className="col-lg-11 col-md-10 col-sm-9">
                  <h3 className="card-title">Tous les matériels</h3>
                </div>
                <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                  <button
                    onClick={() => handleCUMaterial()}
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
                      <table className="table table-bordered table-hover text-nowrap">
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
                                  onClick={() => handleCUMaterial(row)}
                                  className="btn btn-sm btn-secondary mx-1"
                                  title="Modifier"
                                >
                                  <i className="fa-regular fa-pen-to-square"></i>
                                </button>
                                <button
                                  onClick={() =>{ handleShowMaterial(row)}}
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

                    <div className="pagination-wrapper mt-3 text-center">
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
      <ShowMaterial isOpen={isShowModal} onClose={()=>setIsShowModal(false)} material={material}/>
      <CUMaterial isOpen={isCUModal} onClose={()=>setIsCUModal(false)} material={material}/>
    </>
  )
}

export default MaterialPage
