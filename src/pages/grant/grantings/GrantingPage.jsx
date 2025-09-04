import React, { useEffect, useState } from 'react'
import { truncateText } from '../../constants/constants';
import Swal from 'sweetalert2';
import RemoveItem from '../../../components/ui/RemoveItem';
import ShowGranting from './ShowGranting';
import CUGranting from './CUGranting';
import useGrantingStore from './GrantingStore';

const GrantingPage = () => {
  const { resources, fetchResources } = useGrantingStore();

  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [resetWidth, setResetWidth] = useState('150px');

  const columns = ["Date d'octroi", "Date d'expiration de l'octroi", "Matériel", "Bénéficiaire", "Motif d'octroi"];
  const elementKeys = ["granting_date", "expire_date", "material", "beneficiary", "granting_motive"];

  const filteredData = resources?.filter((item) =>
    elementKeys.some((key) =>
      item[key]?.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  ) || [];

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const handleDelete = async (id) => {
    try {
      const confirmed = await RemoveItem("grantings", id);
      if (confirmed) {
        await fetchResources();
        Swal.fire("Succès", "Octroi supprimé avec succès", "success");
      }
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
      Swal.fire("Erreur", "La suppression a échoué", "error");
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await fetchResources();
      setLoading(false);
    };
    fetchData();
  }, [fetchResources]);

  const [isShowModal, setIsShowModal] = useState(false);
  const [granting, setGranting] = useState(null);

  const handleShowGranting = (granting) => {
    setGranting(granting);
    setIsShowModal(true);
  };

  const [isCUMModal, setIsCUMModal] = useState(false);

  const handleCUGranting = (granting = null) => {
    setGranting(granting);
    setIsCUMModal(true);
  };

  return (
    <>
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="card table-responsive mt-3">
              <div className="card-header row align-items-center">
                <div className="col-lg-11 col-md-10 col-sm-9">
                  <h3 className="card-title">Tous les octrois</h3>
                </div>
                <div className="col-lg-1 col-md-2 col-sm-3 text-end">
                  <button
                    onClick={() => handleCUGranting()}
                    className="btn btn-primary"
                    title="Ajouter un octroi"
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
                ) : filteredData.length === 0 ? (
                  <div className="text-center py-5 text-danger">
                    Aucun octroi trouvé pour cette recherche.
                  </div>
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
                                  onClick={() => handleCUGranting(row)}
                                  className="btn btn-sm btn-secondary mx-1"
                                  title="Modifier"
                                >
                                  <i className="fa-regular fa-pen-to-square"></i>
                                </button>
                                <button
                                  onClick={() => handleShowGranting(row)}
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
                                <td key={index} title={typeof row[key] === 'object' ? row[key]?.name : row[key]}>
                                  {typeof row[key] === 'object'
                                    ? row[key]?.name || '—'
                                    : row[key]?.toString().length > 50
                                    ? truncateText(row[key], 50)
                                    : row[key]}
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
      <ShowGranting isOpen={isShowModal} onClose={() => setIsShowModal(false)} granting={granting} />
      <CUGranting isOpen={isCUMModal} onClose={() => setIsCUMModal(false)} granting={granting} />
    </>
  )
}

export default GrantingPage;
