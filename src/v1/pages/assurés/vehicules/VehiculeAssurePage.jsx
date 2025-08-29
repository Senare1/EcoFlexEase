import { useMemo, useState, useEffect, useCallback } from 'react';
import SectionHeader from '../../../components/layout/SectionHeader';
import DataTableBody from '../../../components/layout/DataTableBody';
import Pagination from '../../../components/layout/Pagination';
import ShowModal from '../../../components/layout/ShowModal';
import AccordionAndSearchBar from '../../../components/layout/AccordionAndSearchBar';
import Wrapper from '../../../components/layout/Wrapper';
import Select from 'react-select';
import useStore from '../../../stores/useStore';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import { AvenantsImpayeColumns, vehiculeAssureColumns } from '../../../../constant';
import AvenantParVehicule from './AvenantParVehicule';
import HeaderFilter from '../../../components/layout/HeaderFilter';

const VehiculeAssurePage = () => {
  const [selectedVehicule, setSelectedVehicule] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersForSelect, setFiltersForSelect] = useState({
    codeAssure: null,
    codeIntermediaire: null,
    numeroPolice: null,
    numAvenant: null,
  });
  const [dateRange, setDateRange] = useState({
    dateEffet: [null, null],
    dateEcheance: [null, null],
    dateEntree: [null, null]
  });

  const [modalInfo, setModalInfo] = useState({
    title: '',
    detailUrl: '',
    elementKeys: [],
    elementColumns: [],
    element: null
  });

  const {
    vehiculeAssures,
    loadingByKey,
    error,
    pagination,
    fetchVehiculeAssures,
    setPagination,
    setFilters
  } = useStore();

  const loading = loadingByKey['vehiculeAssures'] ?? false;

  // Chargement des données quand pagination change
  useEffect(() => {
    fetchVehiculeAssures({
      page: pagination.currentPage,
      size: pagination.itemsPerPage,
    });
  }, [pagination.currentPage, pagination.itemsPerPage]);

  // Options N° immat
  const numImmatriculationOptions = useMemo(() => {
    const uniqueNumPolices = [...new Set(vehiculeAssures.map(a => a.NUMEIMMA))];
    return uniqueNumPolices.map(num => ({ value: num, label: num }));
  }, [vehiculeAssures]);

  const { columns, elementKeys } = vehiculeAssureColumns;

  // Search
  const handleSearchChange = useCallback((searchValue) => {
    setSearchTerm(searchValue);
    if (!searchValue.trim()) {
      setPagination({ currentPage: 1 });
    }
  }, []);

  // Filtre N° avenant
  const handleNumAvenantChange = useCallback((selectedOption) => {
    setFiltersForSelect(prev => ({
      ...prev,
      numAvenant: selectedOption,
    }));
    setFilters({ numAvenant: selectedOption?.value });
    setPagination({ currentPage: 1 });
  }, [setFilters]);

  // Transformation des données
  const transformedData = useMemo(() => {
    return vehiculeAssures.map(vehicule => ({
      NUMEIMMA: vehicule?.NUMEIMMA,
      MARQVEHI: vehicule?.MARQVEHI,
      numvehicule: vehicule?.NUMEAVEN,
      TYPEVEHI: vehicule.TYPEVEHI,
      TYPEMOTE: vehicule.TYPEMOTE,
      NUMECHAS: vehicule.NUMECHAS,
      NUMEPOLI: vehicule.NUMEPOLI,
      NUMEMOTE: vehicule.NUMEMOTE,
      PUISVEHI: vehicule.PUISVEHI,
      GENRE: vehicule.GENRE?.LIBGENAU,
      USAGE: vehicule.USAGE?.LIBUSAAU,
      DATE_MEC: vehicule.DATE_MEC ? new Date(vehicule.DATE_MEC).toLocaleDateString('fr-FR') : "-",
      DATEENTR: vehicule.DATEENTR ? new Date(vehicule.DATEENTR).toLocaleDateString('fr-FR') : "-",
      DATECHAV: vehicule.DATECHAV ? new Date(vehicule.DATECHAV).toLocaleDateString('fr-FR') : "-",
      DATEACQ: vehicule.DATEACQ ? new Date(vehicule.DATEACQ).toLocaleDateString('fr-FR') : "-",
      primettc: `${vehicule.MONACCAV} ${vehicule.CODEDEVI}`,
      _original: vehicule
    }));
  }, [vehiculeAssures]);

  const handleRowClick = useCallback((row) => {
    setSelectedVehicule(row);
  }, []);

  const customActionButtons = [{
    icon: 'bi bi-eye-fill text-secondary',
    title: 'Voir véhicule',
    modalId: 'showVehiculeNonRenouveleModal',
    onClick: handleRowClick,
  }];

  const actionOptions = [
    { label: 'Avenants par véhicule', value: 'avenant', icon: 'bi bi-eye-fill', className: 'btn-outline-secondary', modalId: 'avenantWarrantyModal' },
    { label: 'Garanties par véhicule', value: 'warranty', icon: 'bi bi-shield-check', className: 'btn-outline-secondary', modalId: 'avenantWarrantyModal' },
  ];

  const handleActionSelect = (row, action) => {
    setModalInfo({
      title: action.label,
      detailUrl: action.value === 'avenant' ? 'avenant/list-all-avenants' : 'garantie/list-all-garanties',
      elementKeys: action.value === 'avenant' ? AvenantsImpayeColumns.elementKeys : [],
      elementColumns: action.value === 'avenant' ? AvenantsImpayeColumns.columns : [],
      element: row
    });
    setSelectedVehicule(row);
  };

  return (
    <Wrapper>
      <SectionHeader label="Véhicules assurés" />
      <div className="card-body">
        <AccordionAndSearchBar onSearchChange={handleSearchChange}>
          <HeaderFilter />
          <div className="row px-2">
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">N° immatriculation</label>
              <Select
                options={numImmatriculationOptions}
                placeholder="-- Sélectionner --"
                value={filtersForSelect.numAvenant}
                isClearable
                onChange={handleNumAvenantChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>
          </div>
        </AccordionAndSearchBar>

        {loading && <LoadingSpinner fullPage={false} />}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <>
            <DataTableBody
              columns={columns}
              rows={transformedData}
              elementKeys={elementKeys}
              actionOptions={actionOptions}
              customActionButtons={customActionButtons}
              onActionSelect={handleActionSelect}
            />

            {transformedData.length > 0 && (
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
        element={selectedVehicule}
        label="Détail d'un véhicule"
        targetButton="showVehiculeNonRenouveleModal"
        columnLabels={vehiculeAssureColumns.hiddenColumns}
        columnValues={vehiculeAssureColumns.hiddenElementKeys}
      />

      <AvenantParVehicule
        id="avenantWarrantyModal"
        title={modalInfo.title || 'Avenant par véhicule'} 
        element={selectedVehicule}
        detailUrl={modalInfo.detailUrl || 'avenant/list-all-avenants'}
      />
    </Wrapper>
  );
};

export default VehiculeAssurePage;
