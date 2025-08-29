import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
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
import { AvenantsImpayeColumns, branches, vehiculeAssureColumns } from '../../../../constant';
import AvenantParVehicule from './AvenantParVehicule';
import { useAuth } from '../../../components/contexts/AuthContext';
import useExtractData from '../../../components/hooks/useExtractData';

const VehiculeAssurePage = () => {
  const [selectedVehicule, setSelectedVehicule] = useState({element:"dd"});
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


  // Formatte les dates pour le filtrage
  const formatDateForFilter = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('fr-FR');
  };

  // Gestion des changements de date
  const handleDateChange = (dates, field) => {
    setDateRange(prev => ({
      ...prev,
      [field]: dates
    }));

    const [start, end] = dates;
    setFiltersForSelect(prev => ({
      ...prev,
      [field]: {
        start: start ? { value: formatDateForFilter(start) } : null,
        end: end ? { value: formatDateForFilter(end) } : null
      }
    }));
    setFilters({
      [`${field}Start`]: start ? formatDateForFilter(start) : '',
      [`${field}End`]: end ? formatDateForFilter(end) : ''
    });

    setPagination({ currentPage: 1 });
  };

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

    console.log(vehiculeAssures)


  useEffect(() => {
    fetchVehiculeAssures({
      page: pagination.currentPage,
      size: pagination.itemsPerPage
    });
  }, [fetchVehiculeAssures, pagination.currentPage, pagination.itemsPerPage]);

  const { numPoliceOptions } = useMemo(() => {
    const uniqueNumPolices = [...new Set(vehiculeAssures.map(a => a.NUMEIMMA))];

    return {
      numPoliceOptions: uniqueNumPolices.map(num => ({ value: num, label: num })),
    };
  }, [vehiculeAssures]);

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

  const handleNumAvenantChange = useCallback((selectedOption) => {
    setFiltersForSelect(prev => ({
      ...prev,
      numAvenant: selectedOption,
    }));
    setFilters({ numAvenant: selectedOption?.value });
    setPagination({ currentPage: 1 });
  }, [setFilters]);


  const handleAssureChange = useCallback((selectedOption) => {
    setFiltersForSelect(prev => ({
      ...prev,
      codeAssure: selectedOption,
    }));
    setFilters({ codeAssure: selectedOption?.value });
    setPagination({ currentPage: 1 });
  }, [setFilters]);

  const handlePoliceChange = useCallback((selectedOption) => {
    setFiltersForSelect(prev => ({
      ...prev,
      numeroPolice: selectedOption,
    }));
    setFilters({ numeroPolice: selectedOption?.value });
    setPagination({ currentPage: 1 });
  }, [setFilters]);

  const handleIntermediaireChange = useCallback((selectedOption) => {
    setFiltersForSelect(prev => ({
      ...prev,
      codeIntermediaire: selectedOption,
    }));
    setFilters({ codeIntermediaire: selectedOption?.value });
    setPagination({ currentPage: 1 });
  }, [setFilters,setPagination]);

  const transformedData = useMemo(() => {
    return vehiculeAssures.map(vehicule => ({
      // Données de base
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
      DATE_MEC: new Date(vehicule.DATE_MEC || '').toLocaleDateString('fr-FR') ?? "-",
      DATEENTR: new Date(vehicule.DATEENTR || '').toLocaleDateString('fr-FR'),
      DATECHAV: new Date(vehicule.DATECHAV || '').toLocaleDateString('fr-FR'),
      DATEACQ: new Date(vehicule.DATEACQ || '').toLocaleDateString('fr-FR'),
      primettc: `${vehicule.MONACCAV} ${vehicule.CODEDEVI}`,
      // Conservez l'objet original pour les détails
      _original: vehicule
    }));
  }, [vehiculeAssures]);

  const filteredData = useMemo(() => {
    let data = transformedData;
    if (searchTerm.trim()) {
      const searchTermCop = searchTerm.toLowerCase();
      data = data.filter(item =>
        elementKeys.some(key =>
          String(item[key] || '').toLowerCase().includes(searchTermCop)
        )
      );
    }

    if (filtersForSelect.numAvenant) {
      data = data.filter(item => item.NUMEIMMA === filtersForSelect.numAvenant.value);
    }

    // Filtrage par dates
    ['dateEntree', 'dateEcheance', 'dateEffet'].forEach(field => {
      const filter = filtersForSelect[field];
      if (filter?.start?.value || filter?.end?.value) {
        data = data.filter(item => {
          const itemDate = new Date(item[`DATE_${field.toUpperCase().replace('DATE', '')}`] || '');
          if (!itemDate) return false;

          const itemDateStr = itemDate.toLocaleDateString('fr-FR');
          const startStr = filter.start?.value || '';
          const endStr = filter.end?.value || '';

          return (
            (!startStr || itemDateStr >= startStr) &&
            (!endStr || itemDateStr <= endStr)
          );
        });
      }
    })

    return data;
  }, [ searchTerm, filtersForSelect, elementKeys,transformedData]);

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
    setSelectedVehicule(row);
    return false;
  }, []);

  const customActionButtons = [{
    icon: 'bi bi-eye-fill text-secondary',
    title: 'Voir véhicule',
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
      detailUrl: action.value === 'avenant' ? 'avenant/list-all-avenants' : 'garantie/list-all-garanties',
      elementKeys: action.value === 'avenant' ? AvenantsImpayeColumns.elementKeys : [],
      elementColumns: action.value === 'avenant' ? AvenantsImpayeColumns.columns : [],
      element: row
    }));
      
      setSelectedVehicule(row);
  }

  const {userInfo} = useAuth();

  const {policies,intermediaries,assures} = useExtractData(userInfo)

  return (
    <Wrapper>
      <SectionHeader label="Véhicules assurés" />
      <div className="card-body">
        <AccordionAndSearchBar onSearchChange={handleSearchChange}>
          <div className="row px-2">
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Branche</label>
              <Select
                options={branches}
                placeholder="-- Sélectionner --"
                isClearable
                defaultValue={branches[0]}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div> 
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Assuré</label>
              <Select
                options={assures}
                defaultValue={assures[0]}
                placeholder="-- Sélectionner --"
                value={filtersForSelect.numImma}
                isClearable
                onChange={handleAssureChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div> 
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Intermédiaire</label>
              <Select
                options={intermediaries}
                defaultValue={intermediaries[0]}
                placeholder="-- Sélectionner --"
                value={filtersForSelect.codeIntermediaire}
                isClearable
                onChange={handleIntermediaireChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Police</label>
              <Select
                options={policies}
                placeholder="-- Sélectionner --"
                defaultValue={policies[0]}
                value={filtersForSelect.numeroPolice}
                isClearable
                onChange={handlePoliceChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>

            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">N° avenant</label>
              <Select
                options={numPoliceOptions}
                placeholder="-- Sélectionner --"
                value={filtersForSelect.numImma}
                isClearable
                onChange={handleNumAvenantChange}
                classNamePrefix="react-select"
                isDisabled={numPoliceOptions.length === 1}
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>

            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Date entrée</label>
              <DatePicker
                selectsRange
                startDate={dateRange.dateEntree[0]}
                endDate={dateRange.dateEntree[1]}
                onChange={(dates) => handleDateChange(dates, 'dateEntree')}
                className="form-control"
                wrapperClassName='w-100'
                dateFormat="dd/MM/yyyy"
                placeholderText="Début - Fin"
                isClearable
                autoComplete="off"
              />
            </div>
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Date effet</label>
              <DatePicker
                selectsRange
                startDate={dateRange.dateEffet[0]}
                endDate={dateRange.dateEffet[1]}
                onChange={(dates) => handleDateChange(dates, 'dateEffet')}
                className="form-control"
                wrapperClassName='w-100'
                dateFormat="dd/MM/yyyy"
                placeholderText="Début - Fin"
                isClearable
                autoComplete="off"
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
        element={selectedVehicule}
        label="Détail d'un véhicule non rénouvelé"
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