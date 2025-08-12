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

  useEffect(() => {
    if (isOpen && detailUrl) {
      reset();
      fetchDetailData({ page: 1, size: pagination.itemsPerPage }, detailUrl);
    }
  }, [isOpen, detailUrl, fetchDetailData, pagination.itemsPerPage, reset]);

  useEffect(() => {
    if (!isOpen) {
      setSearchTerm('');
    }
  }, [isOpen]);

  useEffect(() => {
    let timeoutId;

    if (isOpen) {
      timeoutId = setTimeout(() => {
        const modalElement = document.getElementById('customModal');
        if (modalElement) {
          try {
            modalRef.current = new window.bootstrap.Modal(modalElement, {
              backdrop: 'static',
              keyboard: false,
            });
            modalElement.addEventListener('hidden.bs.modal', onClose);
            modalRef.current.show();
          } catch (err) {
            console.warn('Erreur Bootstrap modal show:', err);
          }
        }
      }, 0);
    }

    return () => {
      clearTimeout(timeoutId);

      if (modalRef.current) {
        const modalInstance = modalRef.current;
        const modalEl = modalInstance._element;

        try {
          if (modalEl) {
            modalEl.removeEventListener('hidden.bs.modal', onClose);
            modalInstance.hide();
            modalInstance.dispose();
          }
        } catch (err) {
          console.warn('Erreur nettoyage Bootstrap modal:', err);
        }

        modalRef.current = null;
      }

      // Nettoyage du backdrop
      document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
      document.body.classList.remove('modal-open');
      document.body.style = '';
    };
  }, [isOpen, onClose]);

  const handleClose = useCallback(() => {
    try {
      if (modalRef.current) {
        modalRef.current.hide();
      }
    } catch (err) {
      console.warn('Erreur fermeture modale Bootstrap :', err);
    }
  }, []);

  const handleSearchChange = useCallback((e) => {
    const value = e?.target?.value || '';
    setSearchTerm(value);
    setPagination(prev => ({ ...prev, currentPage: 1 }));
  }, [setPagination]);

  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return detailData;

    const lowerTerm = searchTerm.toLowerCase();
    return detailData.filter(item =>
      Object.values(item).some(value =>
        String(value || '').toLowerCase().includes(lowerTerm)
      )
    );
  }, [detailData, searchTerm]);

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(filteredData.length / pagination.itemsPerPage));
    if (pagination.currentPage > totalPages) {
      setPagination(prev => ({ ...prev, currentPage: totalPages }));
    }
  }, [filteredData.length, pagination.itemsPerPage]);

  const currentItems = useMemo(() => {
    const start = (pagination.currentPage - 1) * pagination.itemsPerPage;
    return filteredData.slice(start, start + pagination.itemsPerPage);
  }, [pagination.currentPage, filteredData, pagination.itemsPerPage]);

  if (!isOpen || !element) return null;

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
              className="btn-close"
              onClick={handleClose}
              aria-label="Fermer"
            />
          </div>

          <div className="card">
            <div className="card-header">
              <form className="form-inline" onSubmit={(e) => e.preventDefault()}>
                <input
                  className="form-control"
                  type="search"
                  placeholder="Rechercher ..."
                  autoComplete="off"
                  value={searchTerm}
                  onChange={handleSearchChange}
                />
              </form>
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
                      onPageChange={(newPage) =>
                        setPagination(prev => ({ ...prev, currentPage: newPage }))
                      }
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
