import React, { useState, useMemo } from 'react';
import LoadingSpinner from '../ui/LoadingSpinner';
import RowActions from './RowActions';

const DataTableBody = ({
  columns = [],
  elementKeys = [],
  rows = [],
  actionOptions = [],
  onActionSelect = () => {},
  customActionButtons = [],
  loading = false,
  emptyMessage = "Aucune donnée disponible",
}) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const hasDropdown = actionOptions.length > 0;
  const hasButtons = customActionButtons.length > 0;

  // Tri des données en fonction du sortConfig
  const sortedRows = useMemo(() => {
    if (!sortConfig.key) return rows;

    return [...rows].sort((a, b) => {
      const aVal = a[sortConfig.key] ?? "";
      const bVal = b[sortConfig.key] ?? "";

      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortConfig.direction === "asc" ? aVal - bVal : bVal - aVal;
      }

      return sortConfig.direction === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    });
  }, [rows, sortConfig]);

  // Gestion du clic sur une colonne
  const handleSort = (key) => {
    if (sortConfig.key === key) {
      setSortConfig({
        key,
        direction: sortConfig.direction === "asc" ? "desc" : "asc",
      });
    } else {
      setSortConfig({ key, direction: "asc" });
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <LoadingSpinner />
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-database-fill fs-1 text-muted mb-3"></i>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover text-nowrap">
        <thead>
          <tr>
            {columns.map((col, i) => {
              const key = elementKeys[i];
              const isSorted = sortConfig.key === key;
              const sortIcon = isSorted
                ? sortConfig.direction === "asc"
                  ? "bi bi-caret-up-fill"
                  : "bi bi-caret-down-fill"
                : "bi bi-arrow-down-up";

              return (
                <th
                  key={i}
                  className="text-center bg-light sortable"
                  onClick={() => handleSort(key)}
                  style={{ cursor: "pointer", userSelect: "none" }}
                >
                  <span className="d-flex align-items-center justify-content-center gap-2">
                    {col}
                    <i className={sortIcon}></i>
                  </span>
                </th>
              );
            })}
            {(hasDropdown || hasButtons) && (
              <th className="text-center bg-light">Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          {sortedRows.map((row, i) => (
            <tr key={row.id || i}>
              {elementKeys.map((key, j) => (
                <td key={j}>
                  {row[key] ?? <span className="text-muted">--</span>}
                </td>
              ))}

              {(hasDropdown || hasButtons) && (
                <td className="text-center actions-cell space-nowrap" style={{
                  minWidth: (hasButtons && hasDropdown) ? "150px" : ""
                }}>
                  <RowActions
                    row={row}
                    customButtons={customActionButtons}
                    dropdownOptions={actionOptions}
                    onActionSelect={onActionSelect}
                  />
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTableBody;
