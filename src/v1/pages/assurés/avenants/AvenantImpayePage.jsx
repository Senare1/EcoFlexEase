import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import SectionHeader from '../../../components/layout/SectionHeader';
import DataTableBody from '../../../components/layout/DataTableBody';
import Pagination from '../../../components/layout/Pagination';
import ShowModal from '../../../components/layout/ShowModal';
import AccordionAndSearchBar from '../../../components/layout/AccordionAndSearchBar';
import Wrapper from '../../../components/layout/Wrapper';
import { useAuth } from '../../../contexts/AuthContext';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import useAvenantStore from '../stores/useAvenantStore';
import {AvenantsImpayeColumns} from '../../../../constant';

const AvenantImPayePage = () => {
  const [selectedVehicule, setSelectedVehicule] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersForSelect, setFiltersForSelect] = useState({
    numAvenant: null,
    typeAvenant: null,
    statutQuittance: null,
  });
  const [dateRange, setDateRange] = useState({
    dateEffet: [null, null],
    dateEcheance: [null, null],
    dateEntree: [null, null]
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


  //Récupération des infos de l'utilisateur
  const { userInfo } = useAuth();


  const prevDataLengthRef = useRef(0);

  const {
    avenants,
    loading,
    error,
    pagination,
    fetchAvenants,
    setPagination,
    setFilters
  } = useAvenantStore();

  useEffect(() => {
    fetchAvenants({
      page: pagination.currentPage,
      size: pagination.itemsPerPage
    });
  }, [fetchAvenants, pagination.currentPage, pagination.itemsPerPage]);

  // Transformez les données pour l'affichage
  const transformedData = useMemo(() => {
    return avenants.map(avenant => ({
      // Données de base
      REFEAVEN: avenant.REFEAVEN,
      NUMEPOLI: avenant.POLICE?.NUMEPOLI,
      NUMAVENANT: avenant.NUMEAVEN,
      TYPE_AVENANT: avenant.CODTYPAV, // Vous pourriez mapper ça à un libellé
      DATEFFAV: new Date(avenant.DATEFFAV || '').toLocaleDateString('fr-FR'),
      DATECHAV: new Date(avenant.DATECHAV || '').toLocaleDateString('fr-FR'),
      DATEAVEN: new Date(avenant.DATEAVEN || '').toLocaleDateString('fr-FR'),
      primettc: `${avenant.MONACCAV} ${avenant.CODEDEVI}`,
      statutquittance: avenant.statutquittance || '--',
      // Conservez l'objet original pour les détails
      _original: avenant
    }));
  }, [avenants]);


  const { numPoliceOptions, numNumAvenantOptions, numStatutQuittanceOptions, numTypeAvenantOptions } = useMemo(() => {
    const uniqueNumPolices = [...new Set(userInfo.polices.map(a => a.NUMEPOLI))];
    const uniqueTypeAvenants = [...new Set(avenants.map(a => a.CODTYPAV))];
    const uniqueNumAvenants = [...new Set(avenants.map(a => a.NUMEAVEN))];
    const uniqueStatutQuittances = [...new Set(avenants.map(a => a.REFEAVEN))];

    return {
      numPoliceOptions: uniqueNumPolices.map(num => ({ value: num, label: num })),
      numTypeAvenantOptions: uniqueTypeAvenants.map(num => ({ value: num, label: num })),
      numNumAvenantOptions: uniqueNumAvenants.map(num => ({ value: num, label: num })),
      numStatutQuittanceOptions: uniqueStatutQuittances.map(num => ({ value: num, label: num })),
    };
  }, [avenants]);

   const { columns, elementKeys } = useMemo(() => ({
      columns: AvenantsImpayeColumns.columns,
      elementKeys: AvenantsImpayeColumns.elementKeys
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

  const handleTypeAvenantChange = useCallback((selectedOption) => {
    setFiltersForSelect(prev => ({
      ...prev,
      typeAvenant: selectedOption,
    }));
    setFilters({ typeAvenant: selectedOption?.value });
    setPagination({ currentPage: 1 });
  }, [setFilters]);

  const handleStatutQuittanceChange = useCallback((selectedOption) => {
    setFiltersForSelect(prev => ({
      ...prev,
      statutQuittance: selectedOption,
    }));
    setFilters({ statutQuittance: selectedOption?.value });
    setPagination({ currentPage: 1 });
  }, [setFilters]);

  const handleAssureChange = useCallback((selectedOption) => {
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
      data = data.filter(item => item.NUMEAVEN === filtersForSelect.numAvenant.value);
    }

    if (filtersForSelect.typeAvenant) {
      data = data.filter(item => item.CODTYPAV === filtersForSelect.typeAvenant.value);
    }

    if (filtersForSelect.statutQuittance) {
      data = data.filter(item => item.REFEAVEN === filtersForSelect.statutQuittance.value);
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
    modalId: 'showAvenantImpayeModal',
    onClick: handleRowClick,
  }];

  const actionOptions = [
    { label: "Voir les vehicules de l'avenant", value: 'view' },
  ];

  return (
    <Wrapper>
      <SectionHeader label="Avenants impayés" />
      <div className="card-body">
        <AccordionAndSearchBar onSearchChange={handleSearchChange}>
          <div className="row px-2">
            <div className="col-12 col-md-6 col-lg-4 py-1">
              <label className="control-label">Assuré</label>
              <Select
                options={userInfo.codes.map(str => ({
                  value: `${str} - ${userInfo.user.Assure.prenomassure} ${userInfo.user.Assure.nomassure}`,
                  label: `${str} - ${userInfo.user.Assure.prenomassure} ${userInfo.user.Assure.nomassure}`
                }))
                }
                placeholder="-- Sélectionner --"
                value={filtersForSelect.numImma}
                isClearable
                onChange={handleAssureChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>
            <div className="col-12 col-md-6 col-lg-4 py-1">
              <label className="control-label">Intermédiaire</label>
              <Select
                options={userInfo.codes.map(str => ({
                  value: `${str} - ${userInfo.user.Assure.prenomassure} ${userInfo.user.Assure.nomassure}`,
                  label: `${str} - ${userInfo.user.Assure.prenomassure} ${userInfo.user.Assure.nomassure}`
                }))
                }
                placeholder="-- Sélectionner --"
                value={filtersForSelect.numImma}
                isClearable
                onChange={handleAssureChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>
            <div className="col-12 col-md-6 col-lg-4 py-1">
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
            <div className="col-12 col-md-6 col-lg-4 py-1">
              <label className="control-label">N° Avenant</label>
              <Select
                options={numNumAvenantOptions}
                placeholder="-- Sélectionner --"
                value={filtersForSelect.numAvenant}
                isClearable
                onChange={handleNumAvenantChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>
            <div className="col-12 col-md-6 col-lg-4 py-1">
              <label className="control-label">Type Avenant</label>
              <Select
                options={numTypeAvenantOptions}
                placeholder="-- Sélectionner --"
                value={filtersForSelect.typeAvenant}
                isClearable
                onChange={handleTypeAvenantChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>
            <div className="col-12 col-md-6 col-lg-4 py-1">
              <label className="control-label">Statut Quittance</label>
              <Select
                options={numStatutQuittanceOptions}
                placeholder="-- Sélectionner --"
                value={filtersForSelect.statutQuittance}
                isClearable
                onChange={handleStatutQuittanceChange}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>

            <div className="col-12 col-md-6 col-lg-4 py-1">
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
            <div className="col-12 col-md-6 col-lg-4 py-1">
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
            <div className="col-12 col-md-6 col-lg-4 py-1">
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

        {loading && <div className="text-center">Chargement...</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        {!loading && !error && (
          <>
            <DataTableBody
              columns={columns}
              rows={currentItems}
              elementKeys={elementKeys}
              actionOptions={actionOptions}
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
        element={selectedVehicule}
        label="Détail d'un avenant impayé"
        targetButton="showAvenantImpayeModal"
        columnLabels={AvenantsImpayeColumns.hiddenColumns}
        columnValues={AvenantsImpayeColumns.hiddenElementKeys}
      />
    </Wrapper>
  );
};

export default AvenantImPayePage;