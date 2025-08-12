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
  detailUrl
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [shouldReload, setShouldReload] = useState(true);
  const modalRef = useRef(null);

  const {
    detailData,
    loading,
    error,
    pagination,
    fetchDetailData,
    setPagination,
    reset
  } = useDetailDataStore();

  // Gestion du cycle de vie de la modale
  useEffect(() => {
    if (isOpen) {
      reset();
      if (detailUrl) {
        fetchDetailData({ page: 1, size: pagination.itemsPerPage }, detailUrl);
      }
    }
  }, [isOpen, detailUrl, fetchDetailData, pagination.itemsPerPage, reset]);
  // Réinitialiser la recherche lors de la fermeture
  useEffect(() => {
    if (!isOpen) {
      setSearchTerm('');
    }
  }, [isOpen]);


// Gestion du modal Bootstrap
  useEffect(() => {
    if (isOpen) {
      const modalElement = document.getElementById('customModal');
      if (modalElement && !modalRef.current) {
        modalRef.current = new window.bootstrap.Modal(modalElement, {
          backdrop: 'static',
          keyboard: false
        });
        modalRef.current.show();

        modalElement.addEventListener('hidden.bs.modal', onClose);
      }
    }
    return () => {
      if (modalRef.current) {
        const modalElement = document.getElementById('customModal');
        if (modalElement) {
          modalElement.removeEventListener('hidden.bs.modal', onClose);
        }
        modalRef.current.hide();
        modalRef.current = null;
      }
    };
  }, [isOpen, onClose]);

  const handleClose = useCallback(() => {
    if (modalRef.current) {
      modalRef.current.hide();
    }
  }, []);

  const handleSearchChange = useCallback((e) => {
    const value = e?.target?.value || '';
    setSearchTerm(value);
    if (!value.trim()) {
      setPagination({ currentPage: 1 });
    }
  }, [setPagination]);

  // Filtrage local des données
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return detailData;

    const searchTermLower = searchTerm.toLowerCase();
    return detailData.filter(item => 
      Object.values(item).some(value => 
        String(value || '').toLowerCase().includes(searchTermLower)
      )
    );
  }, [detailData, searchTerm]);

  // Ajustement de la pagination
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filteredData.length / pagination.itemsPerPage));
    if (pagination.currentPage > totalPages) {
      setPagination({ currentPage: totalPages });
    }
  }, [filteredData.length, pagination.itemsPerPage, pagination.currentPage, setPagination]);

  const currentItems = useMemo(() => {
    const start = (pagination.currentPage - 1) * pagination.itemsPerPage;
    return filteredData.slice(start, start + pagination.itemsPerPage);
  }, [pagination.currentPage, filteredData, pagination.itemsPerPage]);

  if (!element) return null;

  return (
    <div 
      className="modal fade" 
      id="customModal" 
      tabIndex="-1" 
      aria-hidden="true"
      data-bs-backdrop="static" 
      data-bs-keyboard="false"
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
              onClick={handleClose}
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
              onClick={handleClose}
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