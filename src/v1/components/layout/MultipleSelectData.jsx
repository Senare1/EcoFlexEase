import React, { useState, useEffect, useCallback } from 'react';
import LoadingSpinner from '../ui/LoadingSpinner';

const MultipleSelectData = ({
  columns = [],
  rows = [],
  elementKeys = [],
  onSelectedElements = () => {},
  label="Liste à selectionner",
  loading = false,
  emptyMessage = "Aucune donnée disponible",
  selectAllText = "Tout sélectionner",
  selectedRowClass = "table-primary",
}) => {
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [allSelected, setAllSelected] = useState(false);

  // Mettre à jour le parent lorsque la sélection change
  useEffect(() => {
    const selectedItems = rows.filter((_, index) => selectedRows.has(index));
    onSelectedElements(selectedItems);
  }, [selectedRows, rows, onSelectedElements]);

  // Gérer la sélection/désélection de toutes les lignes
  const toggleSelectAll = useCallback(() => {
    if (allSelected) {
      setSelectedRows(new Set());
    } else {
      const allRowIndices = new Set(rows.map((_, index) => index));
      setSelectedRows(allRowIndices);
    }
    setAllSelected(!allSelected);
  }, [allSelected, rows]);

  // Gérer la sélection/désélection d'une ligne individuelle
  const toggleRowSelection = useCallback((index) => {
    setSelectedRows(prevSelected => {
      const newSelected = new Set(prevSelected);
      if (newSelected.has(index)) {
        newSelected.delete(index);
      } else {
        newSelected.add(index);
      }
      return newSelected;
    });
  }, []);

  // Mettre à jour l'état "tout sélectionner" quand la sélection change
  useEffect(() => {
    setAllSelected(selectedRows.size === rows.length && rows.length > 0);
  }, [selectedRows, rows]);

  if (loading) {
    return (
      <div className="text-center py-5">
        <LoadingSpinner />
        <p className="mt-2 text-muted">Chargement des données...</p>
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-database-fill fs-1 text-muted mb-3 d-block"></i>
        <p className="text-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="multiple-select-table">
      <div className="table-responsive rounded border">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th style={{ width: '50px' }}>
                <div className="form-check mb-0">
                  <input 
                    type="checkbox"
                    className="form-check-input"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    aria-label={selectAllText}
                  />
                </div>
              </th>
              {(!columns || columns.length == 0) ? <th className=''>{label}</th> : columns.map((col, i) => (
                <th key={i} className="align-middle">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr 
                key={index} 
                className={selectedRows.has(index) ? selectedRowClass : ''}
                onClick={() => toggleRowSelection(index)}
                style={{ cursor: 'pointer' }}
              >
                <td onClick={(e) => e.stopPropagation()}>
                  <div className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={selectedRows.has(index)}
                      onChange={() => toggleRowSelection(index)}
                      aria-label={`Sélectionner l'élément ${index + 1}`}
                    />
                  </div>
                </td>
                {columns.length > 0 ?
                  elementKeys.map((key, keyIndex) => (
                  <td key={keyIndex} className="align-middle">
                    {row[key] || '-'}
                  </td>
                )) : <td key={index} className='align-middle'>
                  {elementKeys.map((key, keyIndex) => (
                      `${row[key]} ${ elementKeys.length-1 != keyIndex ?'|' :''}`)
                    )}
                </td>
                }
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {selectedRows.size > 0 && (
        <div className="mt-1 p-3 bg-light rounded">
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-primary">
              <i className="bi bi-check-circle-fill me-2"></i>
              {selectedRows.size} élément(s) sélectionné(s)
            </span>
            <button 
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setSelectedRows(new Set())}
            >
              <i className="bi bi-x-circle me-1"></i>
              Tout désélectionner
            </button>
          </div>
        </div>
      )}
      
      <style jsx>{`
        .multiple-select-table .table tr {
          transition: background-color 0.15s ease;
        }
        .multiple-select-table .table tr:hover {
          background-color: rgba(0, 123, 255, 0.05);
        }
        .form-check-input:checked {
          background-color: #0d6efd;
          border-color: #0d6efd;
        }
      `}</style>
    </div>
  );
};

export default MultipleSelectData;