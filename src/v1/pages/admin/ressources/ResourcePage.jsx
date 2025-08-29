import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import SectionHeader from '../../../components/layout/SectionHeader';
import DataTableBody from '../../../components/layout/DataTableBody';
import Pagination from '../../../components/layout/Pagination';
import ShowModal from '../../../components/layout/ShowModal';
import AccordionAndSearchBar from '../../../components/layout/AccordionAndSearchBar';
import Wrapper from '../../../components/layout/Wrapper';
import 'react-datepicker/dist/react-datepicker.css';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import { userColumns } from '../../../../constant';
import useStore from '../../assurés/stores/useStore';
import CreateUserModal from '../../../components/modals/CreateUserModal';
import { genererUsers } from '../../../utils/mocks';

const ResourcePage = () => {
  const [selectedElement, setSelectedElement] = useState({element:"dd"});
  const [searchTerm, setSearchTerm] = useState('');

  const prevDataLengthRef = useRef(0);

  const {
    resources,
    loading,
    error,
    pagination,
    fetchResources,
    setPagination,
  } = useStore();

  useEffect(() => {
    fetchResources({
      page: pagination.currentPage,
      size: pagination.itemsPerPage
    });
  }, [fetchResources, pagination.currentPage, pagination.itemsPerPage]);


  const { columns, elementKeys } = useMemo(() => ({
    columns: userColumns.columns,
    elementKeys: userColumns.elementKeys
  }), []);

  const handleSearchChange = useCallback((searchValue) => {
    setSearchTerm(searchValue);
    if (!searchValue.trim()) {
      setPagination({ currentPage: 1 });
    }
  }, []);

  const filteredData = useMemo(() => {
    let data = resources.length > 0 ? resources : genererUsers(100);
    if (searchTerm.trim()) {
      const searchTermCop = searchTerm.toLowerCase();
      data = data.filter(item =>
        elementKeys.some(key =>
          String(item[key] || '').toLowerCase().includes(searchTermCop)
        )
      );
    }

    return data;
  }, [ searchTerm, elementKeys]);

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

  const handleRowClick = useCallback((row) => {
    setSelectedElement(row);
    return false;
  }, []);

  const customActionButtons = [
    {
      icon: 'bi bi-eye-fill text-secondary',
      title: 'Voir en détail',
      modalId: 'showVehiculeNonRenouveleModal',
      onClick: handleRowClick,
    },
    {
      icon: 'bi bi-pen-fill text-primary',
      title: 'Mettre à jour',
      modalId: 'showVehiculeNonRenouveleModal',
      onClick: handleRowClick,
    },
    {
      icon: 'bi bi-trash-fill text-danger',
      title: 'Retirer',
      modalId: 'showVehiculeNonRenouveleModal',
      onClick: handleRowClick,
    }
];

  return (
    <Wrapper>
      <SectionHeader label="Ressources enregistrées" hasAdd addButtonTarget='addUserModal'/>
      <div className="card-body">
        <AccordionAndSearchBar onSearchChange={handleSearchChange}>
        </AccordionAndSearchBar>

        {loading && <LoadingSpinner fullPage={false} />}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <>
            <DataTableBody
              columns={columns}
              rows={currentItems}
              elementKeys={elementKeys}
              customActionButtons={customActionButtons}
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

      <ShowModal
        element={selectedElement}
        label="Détail d'un utilisateur"
        targetButton="showVehiculeNonRenouveleModal"
        columnLabels={userColumns.columns}
        columnValues={userColumns.elementKeys}
      />

      <CreateUserModal 
      />

    </Wrapper>
  );
};

export default ResourcePage;