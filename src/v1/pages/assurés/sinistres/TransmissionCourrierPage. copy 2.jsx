import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import SectionHeader from '../../../components/layout/SectionHeader';
import DataTableBody from '../../../components/layout/DataTableBody';
import Pagination from '../../../components/layout/Pagination';
import ShowModal from '../../../components/layout/ShowModal';
import AccordionAndSearchBar from '../../../components/layout/AccordionAndSearchBar';
import Wrapper from '../../../components/layout/Wrapper';
import Select from 'react-select';
import 'react-datepicker/dist/react-datepicker.css';
import useStore from '../stores/useStore';
import { AvenantsImpayeColumns, branches, DeclarationPageColumns } from '../../../../constant';
import AvenantParVehicule from '../vehicules/AvenantParVehicule';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import AddDeclarationModal from '../../../components/modals/AddDeclarationModal';
import AddDemandeModal from '../../../components/modals/AddDemandeModal';
import { useAuth } from '../../../components/contexts/AuthContext';

const TransmissionCourrierPage = () => {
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

  const { userInfo } = useAuth();

  const prevDataLengthRef = useRef(0);

  const {
    vehiculeNonRenouveles,
    loading,
    error,
    pagination,
    fetchVehiculeNonRenouveles,
    setPagination,
    setFilters
  } = useStore();

  useEffect(() => {
    fetchVehiculeNonRenouveles({
      page: pagination.currentPage,
      size: pagination.itemsPerPage
    });
  }, [fetchVehiculeNonRenouveles, pagination.currentPage, pagination.itemsPerPage]);


  const { numPoliceOptions, numNumAvenantOptions, numStatutQuittanceOptions, numTypeAvenantOptions } = useMemo(() => {
    const uniqueNumPolices = [...new Set(userInfo?.polices.map(a => a.NUMEPOLI))];
    const uniqueTypeAvenants = [...new Set(vehiculeNonRenouveles.map(a => a.CODTYPAV))];
    const uniqueNumAvenants = [...new Set(vehiculeNonRenouveles.map(a => a.NUMEAVEN))];
    const uniqueStatutQuittances = [...new Set(vehiculeNonRenouveles.map(a => a.REFEAVEN))];

    return {
      numPoliceOptions: uniqueNumPolices.map(num => ({ value: num, label: num })),
      numTypeAvenantOptions: uniqueTypeAvenants.map(num => ({ value: num, label: num })),
      numNumAvenantOptions: uniqueNumAvenants.map(num => ({ value: num, label: num })),
      numStatutQuittanceOptions: uniqueStatutQuittances.map(num => ({ value: num, label: num })),
    };
  }, [vehiculeNonRenouveles]);


  const { columns, elementKeys } = useMemo(() => ({
    columns: DeclarationPageColumns.columns,
    elementKeys: DeclarationPageColumns.elementKeys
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
    let data = vehiculeNonRenouveles;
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


  return (
    <Wrapper>
      <SectionHeader hasAdd addButtonTarget="addDeclaration" label="Declaration de sinistres" />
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
              <label className="control-label">Assuré</label>
              <Select
                options={userInfo?.codes.map(str => ({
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
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Intermédiaire</label>
              <Select
                options={userInfo?.codes.map(str => ({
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
              <label className="control-label">N° Sinistre</label>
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
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Immatriculation</label>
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
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Nature Courrier</label>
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
            <div className="col-12 col-md-6 col-lg-3 py-1">
              <label className="control-label">Envoyé Par </label>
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
        columnLabels={DeclarationPageColumns.hiddenColumns}
        columnValues={DeclarationPageColumns.hiddenElementKeys}
      />
      <AddDemandeModal
        targetButton='addDeclaration'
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

export default TransmissionCourrierPage;