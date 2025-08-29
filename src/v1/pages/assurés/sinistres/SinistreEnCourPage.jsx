import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import SectionHeader from '../../../components/layout/SectionHeader';
import DataTableBody from '../../../components/layout/DataTableBody';
import Pagination from '../../../components/layout/Pagination';
import ShowModal from '../../../components/layout/ShowModal';
import AccordionAndSearchBar from '../../../components/layout/AccordionAndSearchBar';
import Wrapper from '../../../components/layout/Wrapper';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import useStore from '../../../stores/useStore';
import { AvenantsImpayeColumns, branches, SinistreEnCoursColumns } from '../../../../constant';
import { useAuth } from '../../../components/contexts/AuthContext';
import AvenantParVehicule from '../vehicules/AvenantParVehicule';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';

const SinistreEnCourPage = () => {
  const [selectedElement, setSelectedElement] = useState({element:"dd"});
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersForSelect, setFiltersForSelect] = useState({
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
    sinistreEnCours,
    loading,
    error,
    pagination,
    fetchSinistreEnCours,
    setPagination,
    setFilters
  } = useStore();

  useEffect(() => {
    fetchSinistreEnCours({
      page: pagination.currentPage,
      size: pagination.itemsPerPage
    });
  }, [fetchSinistreEnCours, pagination.currentPage, pagination.itemsPerPage]);

  const { numPoliceOptions } = useMemo(() => {
    const uniqueNumPolices = [...new Set(sinistreEnCours.map(a => a.NUMEIMMA))];

    return {
      numPoliceOptions: uniqueNumPolices.map(num => ({ value: num, label: num })),
    };
  }, [sinistreEnCours]);

  const { columns, elementKeys } = useMemo(() => ({
    columns: SinistreEnCoursColumns.columns,
    elementKeys: SinistreEnCoursColumns.elementKeys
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
      numImma: selectedOption,
    }));
    setFilters({ numImma: selectedOption?.value });
    setPagination({ currentPage: 1 });
  }, [setFilters]);


const transformedData = useMemo(() => {
  return sinistreEnCours.map(sinistre => ({
    // Données de base
    NUMESINI: sinistre.NUMESINI,
    NUMEIMMA: sinistre.NUMEIMMA,
    NOM_COND: sinistre.NOM_COND,
    numsinistre: sinistre.NUMEAVEN,
    TYPEVEHI: sinistre.TYPEVEHI, // Vous pourriez mapper ça à un libellé
    NUMECHAS: sinistre.NUMECHAS, // Vous pourriez mapper ça à un libellé
    NUMEMOTE: sinistre.NUMEMOTE, // Vous pourriez mapper ça à un libellé
    TOTAL_REG: sinistre.TOTAL_REG, // Vous pourriez mapper ça à un libellé
    PA: sinistre.PA, // Vous pourriez mapper ça à un libellé
    DATEDECL: new Date(sinistre.DATEDECL || '').toLocaleDateString('fr-FR'),
    DATESURV: new Date(sinistre.DATESURV || '').toLocaleDateString('fr-FR'),
    datechav: new Date(sinistre.DATECHAV || '').toLocaleDateString('fr-FR'),
    dateemission: new Date(sinistre.DATEEMISSION || '').toLocaleDateString('fr-FR'),
    primettc: `${sinistre.MONACCAV} ${sinistre.CODEDEVI}`,
    statutquittance: sinistre.statutquittance || 'Inconnu',
    // Conservez l'objet original pour les détails
    _original: sinistre
  }));
}, [sinistreEnCours]);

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
    setSelectedElement(row);
    return false;
  }, []);

  const customActionButtons = [{
    icon: 'bi bi-eye-fill text-info',
    title: 'Voir véhicule',
    modalId: 'showSinistreModal',
    onClick: handleRowClick,
  }];

  const actionOptions = [
    { 
      label: 'Vehicules de la demande', 
      value: 'avenant', 
      icon: 'bi bi-eye-fill',
      className: 'btn-outline-secondary',
      modalId: 'vehiculeDemande'
    },
  ];

  const handleActionSelect = (row, action) => {
     setModalInfo( prev => ({
      ...prev,
      title: action.label,
      detailUrl: action.value === 'avenant' ? 'vehicule/list-all-vehicules' : 'vehicule/list-garanties',
      elementKeys: action.value === 'avenant' ? AvenantsImpayeColumns.elementKeys : [],
      elementColumns: action.value === 'avenant' ? AvenantsImpayeColumns.columns : [],
      element: row
    }));
      
    setSelectedElement(row);
  }

  const {userInfo} = useAuth();

  return (
    <Wrapper>
      <SectionHeader label="Sinistre en cours" />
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
                options={userInfo?.codes.map(str => ({
                  value: `${str} - ${userInfo.user.Assure.prenomassure} ${userInfo.user.Assure.nomassure}`,
                  label: `${str} - ${userInfo.user.Assure.prenomassure} ${userInfo.user.Assure.nomassure}` }))
                }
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
                options={userInfo?.codes.map(str => ({
                  value: `${str} - ${userInfo.user.Assure.prenomassure} ${userInfo.user.Assure.nomassure}`,
                  label: `${str} - ${userInfo.user.Assure.prenomassure} ${userInfo.user.Assure.nomassure}` }))
                }
                placeholder="-- Sélectionner --"
                value={filtersForSelect.numImma}
                isClearable
                onChange={handleAssureChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Police</label>
              <Select
                options={numPoliceOptions}
                placeholder="-- Sélectionner --"
                value={filtersForSelect.numImma}
                isClearable
                onChange={handleAssureChange}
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
        element={selectedElement}
        label="Détail d'un sinistre"
        targetButton="showSinistreModal"
        columnLabels={SinistreEnCoursColumns.hiddenColumns}
        columnValues={SinistreEnCoursColumns.hiddenElementKeys}
      />

      <AvenantParVehicule
        id="vehiculeDemande"
        title={modalInfo.title || 'Véhicule de la demande'} 
        element={selectedElement}
        detailUrl={modalInfo.detailUrl || 'vehicule/list-all-vehicules'}
      />

    </Wrapper>
  );
};

export default SinistreEnCourPage;