import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import DataTableBody from './DataTableBody';
import Pagination from './Pagination';
import useDebounce from '../../hooks/useDebounce';
import { AvenantsImpayeColumns } from '../../../constant';
import mockData from '../../../mocks';
import useAvenantParavenantstore from '../../pages/assurés/stores/useAvenantParVehiculeStore';

const ModalForDetail = ({
  isOpen = false,
  onClose,
  element,
  label,
  columnLabels,
  columnValues,
  onSearchChange,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchValue = useDebounce(searchTerm, 300);

  const prevDataLengthRef = useRef(0);

  const {
    avenants,
    loading,
    error,
    pagination,
    fetchAvenants,
    setPagination,
    setFilters
  } = useAvenantParavenantstore();

  useEffect(() => {
    fetchAvenants({
      page: pagination.currentPage,
      size: pagination.itemsPerPage
    });
  }, [fetchAvenants, pagination.currentPage, pagination.itemsPerPage]);

  const handleSearchChange = useCallback((searchValue) => {
    setSearchTerm(searchValue);
    if (!searchValue.trim()) {
      setPagination({ currentPage: 1 });
    }
  }, []);
  
  // Déclenche onSearchChange uniquement après le délai
  React.useEffect(() => {
    if (handleSearchChange) {
      handleSearchChange(debouncedSearchValue);
    }
  }, [debouncedSearchValue, handleSearchChange]);


  // Effet pour gérer le comportement du modal avec Bootstrap
  useEffect(() => {
    if (isOpen) {
      // Afficher le modal
      const modalElement = document.getElementById('customModal');
      if (modalElement) {
        const modal = new window.bootstrap.Modal(modalElement);
        modal.show();

        // Gérer la fermeture
        modalElement.addEventListener('hidden.bs.modal', onClose);
        return () => {
          modalElement.removeEventListener('hidden.bs.modal', onClose);
        };
      }
    }
  }, [isOpen, onClose]);
  const transformedData = mockData;

  const filteredData = useMemo(() => {
    let data = transformedData;
    if (searchTerm.trim()) {
      const searchValueCop = searchTerm.toLowerCase();
      data = data.filter(item =>
        columnValues.some(key =>
          String(item[key] || '').toLowerCase().includes(searchValueCop)
        )
      );
    }

    return data;
  }, [transformedData, searchTerm, columnValues]);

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
                <form className="form-inline">
                  <input
                    className="form-control mr-sm-2"
                    type="search"
                    placeholder="Rechercher ..."
                    aria-label="Search"
                    on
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