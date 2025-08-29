import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import SectionHeader from '../../../components/layout/SectionHeader';
import DataTableBody from '../../../components/layout/DataTableBody';
import Pagination from '../../../components/layout/Pagination';
import ShowModal from '../../../components/layout/ShowModal';
import AccordionAndSearchBar from '../../../components/layout/AccordionAndSearchBar';
import Wrapper from '../../../components/layout/Wrapper';
import Select from 'react-select';
import useStore from '../stores/useStore';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import { AvenantsImpayeColumns, branches, vehiculeAssureColumns } from '../../../../constant';
import AvenantParVehicule from './AvenantParVehicule';
import { useAuth } from '../../../components/contexts/AuthContext';

const UserPage = () => {
  const [selectedElement, setSelectedElement] = useState({element:"dd"});
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersForSelect, setFiltersForSelect] = useState({
    numAvenant: null,
  });

  const [modalInfo, setModalInfo] = useState({
    title: '',
    detailUrl: '',
    elementKeys: [],
    elementColumns: [],
    element: null
  });


  const prevDataLengthRef = useRef(0);

  const {
    vehiculeAssures,
    loading,
    error,
    pagination,
    fetchVehiculeAssures,
    setPagination,
    setFilters
  } = useStore();

  useEffect(() => {
    fetchVehiculeAssures({
      page: pagination.currentPage,
      size: pagination.itemsPerPage
    });
  }, [fetchVehiculeAssures, pagination.currentPage, pagination.itemsPerPage]);


  const { columns, elementKeys } = useMemo(() => ({
    columns: vehiculeAssureColumns.columns,
    elementKeys: vehiculeAssureColumns.elementKeys
  }), []);

  const handleSearchChange = useCallback((searchValue) => {
    setSearchTerm(searchValue);
    if (!searchValue.trim()) {
      setPagination({ currentPage: 1 });
    }
  }, []);

  const filteredData = useMemo(() => {
    let data = vehiculeAssures;
    if (searchTerm.trim()) {
      const searchTermCop = searchTerm.toLowerCase();
      data = data.filter(item =>
        elementKeys.some(key =>
          String(item[key] || '').toLowerCase().includes(searchTermCop)
        )
      );
    }

    return data;
  }, [ searchTerm, filtersForSelect, elementKeys]);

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

  const customActionButtons = [{
    icon: 'fas fa-eye text-info',
    title: 'Voir en détail',
    modalId: 'showVehiculeNonRenouveleModal',
    onClick: handleRowClick,
  }];

  const actionOptions = [
    { 
      label: 'Avenants par véhicule', 
      value: 'avenant', 
      icon: 'bi bi-eye-fill',
      className: 'btn-outline-secondary',
      modalId: 'avenantWarrantyModal'
    },
    { 
      label: 'Garanties par véhicule', 
      value: 'warranty',
      icon: 'bi bi-shield-check',
      className: 'btn-outline-secondary',
      modalId: 'avenantWarrantyModal' 
    },
  ];

  const handleActionSelect = (row, action) => {
     setModalInfo( prev => ({
      ...prev,
      title: action.label,
      detailUrl: action.value === 'avenant' ? 'vehicule/list-all-vehicules' : 'garantie/list-all-garanties',
      elementKeys: action.value === 'avenant' ? AvenantsImpayeColumns.elementKeys : [],
      elementColumns: action.value === 'avenant' ? AvenantsImpayeColumns.columns : [],
      element: row
    }));
      
      setSelectedElement(row);
  }

  const {userInfo} = useAuth();

  return (
    <Wrapper>
      <SectionHeader label="Véhicules assurés" />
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
              actionOptions={actionOptions}
              customActionButtons={customActionButtons}
              onActionSelect={handleActionSelect}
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
        label="Détail d'un véhicule non rénouvelé"
        targetButton="showVehiculeNonRenouveleModal"
        columnLabels={vehiculeAssureColumns.hiddenColumns}
        columnValues={vehiculeAssureColumns.hiddenElementKeys}
      />

      <AvenantParVehicule
        id="avenantWarrantyModal"
        title={modalInfo.title || 'Avenant par véhicule'} 
        element={selectedElement}
        detailUrl={modalInfo.detailUrl || 'vehicule/list-all-vehicules'}
      />

    </Wrapper>
  );
};

export default UserPage;