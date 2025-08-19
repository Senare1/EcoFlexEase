import React, { useCallback, useEffect, useMemo, useState } from 'react';
import GenericModal from '../../../components/layout/GenericModal';
import useDetailDataStore from '../stores/useDetailDataStore';
import { AvenantsImpayeColumns, vehiculeNonRenouveleColumns } from '../../../../constant';
import Pagination from '../../../components/layout/Pagination';
import DataTableBody from '../../../components/layout/DataTableBody';
import LoadingSpinner from '../../../components/ui/LoadingSpinner';
import { genererVehicules } from '../../../utils/mocks';

const AvenantParVehicule = ({
    id,
    element,
    detailUrl = "vehicules/list-all-vehicules"
}) => {
    const [searchTerm, setSearchTerm] = useState('');

    const {
        detailData,
        loading,
        error,
        pagination,
        fetchDetailData,
        setPagination,
        reset
    } = useDetailDataStore();

    useEffect(() => {
        if (detailUrl) {
            reset();
            fetchDetailData({ page: 1, size: pagination.itemsPerPage }, detailUrl);
        }
    }, [detailUrl, fetchDetailData, pagination.itemsPerPage, reset]);


    const dataMocks = genererVehicules(100)

    const handleSearchChange = useCallback((e) => {
        const value = e?.target?.value || '';
        setSearchTerm(value);
        setPagination(prev => ({ ...prev, currentPage: 1 }));
    }, [setPagination]);

    const filteredData = useMemo(() => {
        if (!searchTerm.trim()) return detailData;

        const lowerTerm = searchTerm.toLowerCase();
        return dataMocks.filter(item =>
            Object.values(item).some(value =>
                String(value || '').toLowerCase().includes(lowerTerm)
            )
        );
    }, [detailData, searchTerm]);

    useEffect(() => {
        const totalPages = Math.max(1, Math.ceil(filteredData.length / pagination.itemsPerPage));
        if (pagination.currentPage > totalPages) {
            setPagination(prev => ({ ...prev, currentPage: totalPages }));
        }
    }, [filteredData.length, pagination.itemsPerPage]);

    const currentItems = useMemo(() => {
        const start = (pagination.currentPage - 1) * pagination.itemsPerPage;
        return filteredData.slice(start, start + pagination.itemsPerPage);
    }, [pagination.currentPage, filteredData, pagination.itemsPerPage]);

    if (!element) return null;

    return (
        <GenericModal
            id={id || 'showAvenantParVehiculeModal'}
            title={`Avenants pour le véhicule : ${element.immatriculation}`}
        >
                    <form className="d-flex ms-auto my-1" style={{ maxWidth: '300px' }} onSubmit={(e) => e.preventDefault()}>
                        <div className="input-group">
                            <input
                                className="form-control"
                                type="search"
                                placeholder="Rechercher..."
                                aria-label="Search"
                                autoComplete="off"
                                value={searchTerm}
                                onChange={handleSearchChange}
                            />
                            <span className="input-group-text bg-white border-start-0">
                                <i className="bi bi-search"></i>
                            </span>
                        </div>
                    </form>

            <div className="row g-3">
                {loading && <LoadingSpinner fullPage={false} />}
                {/* {error && <div className="alert alert-danger">{error}</div>}
                {!loading && !error && ( */}
                    <>
                        <DataTableBody
                            columns={vehiculeNonRenouveleColumns.columns}
                            rows={currentItems}
                            elementKeys={vehiculeNonRenouveleColumns.elementKeys}
                        />
                        {filteredData.length > 0 && (
                            <Pagination
                                totalItems={filteredData.length}
                                itemsPerPage={pagination.itemsPerPage}
                                currentPage={pagination.currentPage}
                                onPageChange={(newPage) =>
                                    setPagination(prev => ({ ...prev, currentPage: newPage }))
                                }
                            />
                        )}
                    </>
                {/* )} */}
            </div>
        </GenericModal>
    );
};

export default AvenantParVehicule;
