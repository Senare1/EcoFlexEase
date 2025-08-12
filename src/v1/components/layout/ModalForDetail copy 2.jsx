import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import DataTableBody from './DataTableBody';
import Pagination from './Pagination';
import { AvenantsImpayeColumns } from '../../../constant';
import useDetailDataStore from '../../pages/assurés/stores/useDetailDataStore';

const ModalForDetail = ({
  isOpen = false,
  onClose,
  element,
  label,
  detailUrl // Ajout de la prop detailUrl
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [localData, setLocalData] = useState([]); // Stockage local des données
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  const prevDataLengthRef = useRef(0);

  const {
    detailData,
    loading,
    error,
    pagination,
    fetchDetailData,
    setPagination,
    setFilters,
    reset
  } = useDetailDataStore();

  // Réinitialisation propre lorsque la modale est fermée
  useEffect(() => {
    if (!isOpen) {
      setSearchTerm('');
      setLocalData([]);
      reset(); // Réinitialise le store
    }
  }, [isOpen, reset]);

  // Chargement initial des données
  useEffect(() => {
    if (isOpen && isInitialLoad && detailUrl) {
      fetchDetailData({
        page: 1,
        size: pagination.itemsPerPage
      }, detailUrl).then(() => {
        setIsInitialLoad(false);
      });
    }
  }, [isOpen, detailUrl, fetchDetailData, pagination.itemsPerPage, isInitialLoad]);

  // Mise à jour des données locales lorsque detailData change
  useEffect(() => {
    if (detailData.length > 0) {
      setLocalData(detailData);
    }
  }, [detailData]);

  const handleSearchChange = useCallback((e) => {
    const value = e?.target?.value || '';
    setSearchTerm(value);
    
    // Si la recherche est vide, on réinitialise sans recharger les données
    if (typeof value === 'string' && !value.trim()) {
      setPagination({ currentPage: 1 });
      setLocalData(detailData); // On restaure les données originales
    }
  }, [setPagination, detailData]);

  // Recherche locale sur les données déjà chargées
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return localData;

    const searchTermLower = searchTerm.toLowerCase();
    return localData.filter(item => {
      return Object.values(item).some(value => 
        String(value || '').toLowerCase().includes(searchTermLower)
      );
    });
  }, [localData, searchTerm]);

  // Ajustement de la pagination lorsque les données filtrées changent
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filteredData.length / pagination.itemsPerPage));
    if (pagination.currentPage > totalPages && prevDataLengthRef.current !== filteredData.length) {
      setPagination({ currentPage: totalPages });
      prevDataLengthRef.current = filteredData.length;
    }
  }, [filteredData.length, pagination.itemsPerPage, pagination.currentPage, setPagination]);

  const currentItems = useMemo(() => {
    const start = (pagination.currentPage - 1) * pagination.itemsPerPage;
    return filteredData.slice(start, start + pagination.itemsPerPage);
  }, [pagination.currentPage, filteredData, pagination.itemsPerPage]);

  // Gestion du modal Bootstrap
  useEffect(() => {
    if (isOpen) {
      const modalElement = document.getElementById('customModal');
      if (modalElement) {
        const modal = new window.bootstrap.Modal(modalElement);
        modal.show();

        modalElement.addEventListener('hidden.bs.modal', onClose);
        return () => {
          modalElement.removeEventListener('hidden.bs.modal', onClose);
        };
      }
    }
  }, [isOpen, onClose]);

  if (!element) return null;

  return (
    <div
      className="modal fade"
      id="customModal"
      tabIndex="-1"
      aria-labelledby="customModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title" id="customModalLabel">
              {label || "Détails de l'élément"}
            </h5>
            <button
              type="button"
              className="close"
              data-dismiss="modal"
              onClick={onClose}
              aria-label="Close"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div className="card">
            <div className="card-header" id="headingOne">
              <h5 className="mb-0 d-flex justify-content-between float-right">
                <form className="form-inline" onSubmit={(e) => e.preventDefault()}>
                  <input
                    className="form-control mr-sm-2"
                    type="search"
                    placeholder="Rechercher ..."
                    aria-label="Search"
                    autoComplete="off"
                    value={searchTerm}
                    onChange={handleSearchChange}
                  />
                </form>
              </h5>
            </div>
          </div>

          <div className="modal-body">
            <div className="row g-3">
              {loading && <div className="text-center">Chargement...</div>}
              {error && <div className="alert alert-danger">{error}</div>}
              {!loading && !error && (
                <>
                  <DataTableBody
                    columns={AvenantsImpayeColumns.columns}
                    rows={currentItems}
                    elementKeys={AvenantsImpayeColumns.elementKeys}
                  />
                  {filteredData.length > 0 && (
                    <Pagination
                      totalItems={filteredData.length}
                      itemsPerPage={pagination.itemsPerPage}
                      currentPage={pagination.currentPage}
                      onPageChange={(newPage) => setPagination({ currentPage: newPage })}
                    />
                  )}
                </>
              )}
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              data-dismiss="modal"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalForDetail;