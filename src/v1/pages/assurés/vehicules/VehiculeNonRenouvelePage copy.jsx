import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import SectionHeader from '../../../components/layout/SectionHeader';
import DataTableBody from '../../../components/layout/DataTableBody';
import Pagination from '../../../components/layout/Pagination';
import ShowModal from '../../../components/layout/ShowModal';
import AccordionAndSearchBar from '../../../components/layout/AccordionAndSearchBar';
import Wrapper from '../../../components/layout/Wrapper';
import Select from 'react-select';
import useVehiculeStore from '../stores/useVehiculeStore';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import AddDemandeModal from '../../../components/modals/AddDemandeModal';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import AddCourrierModal from '../../../components/modals/AddCourrierModal';
import AddDeclarationModal from '../../../components/modals/AddDeclarationModal';
import { genererVehicules } from '../../../utils/mocks';
import { vehiculeNonRenouveleColumns } from '../../../../constant';
import NewVehicule from './NewVehicule';
import GenericModal from '../../../components/layout/GenericModal';
import AvenantParVehicule from './AvenantParVehicule';
// import BootstrapModal from '../../../components/layout/BootstrapModal';

const VehiculeNonRenouvelePage = () => {
  const [selectedVehicule, setSelectedVehicule] = useState({element:"dd"});
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersForSelect, setFiltersForSelect] = useState({
    numAvenant: null,
  });
  const [dateRange, setDateRange] = useState({
    dateEffet: [null, null],
    dateEcheance: [null, null],
    dateEntree: [null, null]
  });

  const [modalInfo,setModalInfo] = useState({
    title:"",
    idModal:"",
  })

  const [typeModal,setTypeModal] = useState("");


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
    vehiculeNonRenouveles,
    loading,
    error,
    pagination,
    fetchVehiculeNonRenouveles,
    setPagination,
    setFilters
  } = useVehiculeStore();

  useEffect(() => {
    fetchVehiculeNonRenouveles({
      page: pagination.currentPage,
      size: pagination.itemsPerPage
    });
  }, [fetchVehiculeNonRenouveles, pagination.currentPage, pagination.itemsPerPage]);

  const transformedData = useMemo(() => {
    return genererVehicules(500).map(vehicule => ({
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
      // DATE_MEC: new Date(vehicule.DATE_MEC || '').toLocaleDateString('fr-FR'),
      DATEENTR: new Date(vehicule.DATEENTR || '').toLocaleDateString('fr-FR'),
      DATECHAV: new Date(vehicule.DATECHAV || '').toLocaleDateString('fr-FR'),
      DATEACQ: new Date(vehicule.DATEACQ || '').toLocaleDateString('fr-FR'),
      primettc: `${vehicule.MONACCAV} ${vehicule.CODEDEVI}`,
      // Conservez l'objet original pour les détails
      _original: vehicule
    }));
  }, [vehiculeNonRenouveles]);

  const { numPoliceOptions } = useMemo(() => {
    const uniqueNumPolices = [...new Set(vehiculeNonRenouveles.map(a => a.NUMEIMMA))];

    return {
      numPoliceOptions: uniqueNumPolices.map(num => ({ value: num, label: num })),
    };
  }, [vehiculeNonRenouveles]);

  const { columns, elementKeys } = useMemo(() => ({
    columns: vehiculeNonRenouveleColumns.columns,
    elementKeys: vehiculeNonRenouveleColumns.elementKeys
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
  }, [transformedData, searchTerm, filtersForSelect, elementKeys]);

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
    icon: 'fas fa-eye text-info',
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
      modalId: 'showAvenantByVehicle'
    },
    { 
      label: 'Garanties par véhicule', 
      value: 'warranty',
      icon: 'bi bi-gear',
      className: 'btn-outline-secondary',
      modalId: 'showWarrantyByVehicle' 
    },
  ];

  const handleActionSelect = (row, action) => {
    if (action === 'avenant') {
      setTypeModal("avenant")
      setSelectedVehicule(row);
    } else if (action === 'warranty') {
      setTypeModal("warranty");
      setSelectedVehicule(row);
    }
  }

  return (
    <Wrapper>
      <SectionHeader hasAdd addButtonTarget='addDemandeVehiculeNonRenouveleModal' label="Véhicules non renouvelés" />
      <div className="card-body">
        <AccordionAndSearchBar onSearchChange={handleSearchChange}>
          <div className="row px-2">
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">N° Immatriculation</label>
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
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Date écheance</label>
              <DatePicker
                selectsRange
                startDate={dateRange.dateEcheance[0]}
                endDate={dateRange.dateEcheance[1]}
                onChange={(dates) => handleDateChange(dates, 'dateEcheance')}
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
        columnLabels={vehiculeNonRenouveleColumns.hiddenColumns}
        columnValues={vehiculeNonRenouveleColumns.hiddenElementKeys}
      />
      <AddDeclarationModal
        targetButton="addDemandeVehiculeNonRenouveleModal"
      />

      {modalInfo.typeModal === "avenant" ? <AvenantParVehicule
        id='showAvenantByVehicle'
        titleOfModal='Avenant par véhicule'
        element={selectedVehicule}
      /> :  <AvenantParVehicule
        id='showWarrantyByVehicle'
        titleOfModal='Garanties par véhicules'
        element={selectedVehicule}
      />}

    </Wrapper>
  );
};

export default VehiculeNonRenouvelePage;