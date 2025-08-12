import { useMemo, useState, useEffect, useRef, useCallback } from 'react';
import SectionHeader from '../../../components/layout/SectionHeader';
import DataTableBody from '../../../components/layout/DataTableBody';
import Pagination from '../../../components/layout/Pagination';
import ShowModal from '../../../components/layout/ShowModal';
import AccordionAndSearchBar from '../../../components/layout/AccordionAndSearchBar';
import Wrapper from '../../../components/layout/Wrapper';
import Select from 'react-select';
import useVehiculeStore from '../stores/useVehiculeStore';
import {vehiculeNonAssureColumns} from '../../../../constant';
import { useAuth } from '../../../components/contexts/AuthContext';

const VehiculeNonAssurePage = () => {
  const [selectedVehicule, setSelectedVehicule] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filtersForSelect, setFiltersForSelect] = useState({
    numAvenant: null,
  });

  //Récupération des infos de l'utilisateur
  const {userInfo} = useAuth();

  const prevDataLengthRef = useRef(0);

  const {
    vehicules,
    loading,
    error,
    pagination,
    fetchVehicules,
    setPagination,
    setFilters
  } = useVehiculeStore();

  useEffect(() => {
    fetchVehicules({
      page: pagination.currentPage,
      size: pagination.itemsPerPage
    });
  }, [fetchVehicules, pagination.currentPage, pagination.itemsPerPage]);

  const transformedData = useMemo(() => {
    return vehicules.map(vehicule => ({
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
  }, [vehicules]);

  const { numPoliceOptions} = useMemo(() => {
    const uniqueNumPolices = [...new Set(userInfo.polices.map(a => a.NUMEPOLI))];

    return {
      numPoliceOptions: uniqueNumPolices.map(num => ({ value: num, label: num })),
    };
  }, [vehicules]);

  const { columns, elementKeys } = useMemo(() => ({
    columns: vehiculeNonAssureColumns.columns,
    elementKeys: vehiculeNonAssureColumns.elementKeys
  }), []);

  const handleSearchChange = useCallback((searchValue) => {
    setSearchTerm(searchValue);
    if (!searchValue.trim()) {
      setPagination({ currentPage: 1 });
    }
  }, []);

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
      data = data.filter(item => item.NUMEIMMA === filtersForSelect.numAvenant.value);
    }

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
    modalId: 'showVehiculeNonAssureModal',
    onClick: handleRowClick,
  }];

  const actionOptions = [
    { label: 'Avenants par véhicule', value: 'view' },
    { label: 'Garanties par véhicule', value: 'edit' },
  ];

  return (
    <Wrapper>
      <SectionHeader label="Véhicules non assurés" />
      <div className="card-body">
        <AccordionAndSearchBar onSearchChange={handleSearchChange}>
          <div className="row px-2">
            <div className="col-12 col-md-6 col-lg-4 py-1">
              <label className="control-label">Assuré</label>
              <Select
                options={userInfo.codes.map(str => ({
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
            <div className="col-12 col-md-6 col-lg-4 py-1">
              <label className="control-label">Intermédiaire</label>
              <Select
                options={userInfo.codes.map(str => ({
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
        label="Détail d'un véhicule non assuré"
        targetButton="showVehiculeNonAssureModal"
        columnLabels={vehiculeNonAssureColumns.hiddenColumns}
        columnValues={vehiculeNonAssureColumns.hiddenElementKeys}
      />
    </Wrapper>
  );
};

export default VehiculeNonAssurePage;