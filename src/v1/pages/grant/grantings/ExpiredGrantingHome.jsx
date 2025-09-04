import { useMemo, useState, useEffect, useCallback } from 'react';
import useStore from '../../../stores/useStore';
import { inventorColumns } from '../../../../constant';
import AccordionAndSearchBar from '../../../components/layout/AccordionAndSearchBar';
import DataTableBody from '../../../components/layout/DataTableBody';
import Pagination from '../../../components/layout/Pagination';
import ShowModal from '../../../components/layout/ShowModal';
import Wrapper from '../../../components/layout/Wrapper';
import SectionHeader from '../../../components/layout/SectionHeader';

const ExpiredGrantingHome = () => {
  const [selectedElement, setSelectedElement] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const { elementKeys, columns } = inventorColumns;

  const {
    loadingByKey,
    error,
    pagination,
    fetchVehiculeAssures,
    setPagination,
  } = useStore();

  const loading = loadingByKey['vehiculeAssures'] ?? false;


  // Search
  const handleSearchChange = useCallback((searchValue) => {
    setSearchTerm(searchValue);
    if (!searchValue.trim()) {
      setPagination({ currentPage: 1 });
    }
  }, []);



  const filteredData = useMemo(() => {
    let data = [];
    if (searchTerm.trim()) {
      const searchTermCop = searchTerm.toLowerCase();
      data = data.filter(item =>
        elementKeys.some(key =>
          String(item._original[key] || '').toLowerCase().includes(searchTermCop)
        )
      );
    }

    return data;
  }, [searchTerm, elementKeys]);


  const handleRowClick = useCallback((row) => {
    setSelectedElement(row);
    return false;
  }, []);

  const customActionButtons = [{
    icon: 'bi bi-eye-fill text-secondary',
    title: 'Voir véhicule',
    modalId: 'showDetailModal',
    onClick: handleRowClick,
  }];

  const actionOptions = [
    { label: 'Garanties par véhicule', value: 'warranty', icon: 'bi bi-shield-check', className: '', modalId: 'warrantyModal' },
  ];


  return (
    <Wrapper>
      <SectionHeader label="Les octrois expirés" />
      <div className="card-body">
        <AccordionAndSearchBar onSearchChange={handleSearchChange}>
        </AccordionAndSearchBar>

        {loading && <LoadingSpinner fullPage={false} />}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <>
            <DataTableBody
              columns={columns}
              rows={filteredData}
              elementKeys={elementKeys}
              actionOptions={actionOptions}
              customActionButtons={customActionButtons}
            />

            {filteredData.length > 0 && (
              <Pagination
                totalItems={pagination.totalItems}
                itemsPerPage={pagination.itemsPerPage}
                currentPage={pagination.currentPage}
                onPageChange={(newPage) => setPagination({ currentPage: newPage })}
                onItemsPerPageChange={(size) => setPagination({ itemsPerPage: size, currentPage: 1 })}
              />
            )}
          </>
        )}
      </div>

      <ShowModal
        element={selectedElement}
        label="Détail d'un véhicule"
        targetButton="showDetailModal"
      />
    </Wrapper>
  );
};

export default ExpiredGrantingHome;
