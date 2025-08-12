import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Select from 'react-select';

const FilterBar = ({ filters = [], onFilterChange ,onFilterDatePickerChange,manageSize}) => {
  const handleChange = (name, value) => {
    if (onFilterChange) {
      onFilterChange(name, value);
      console.log(name, value); // ✅ Tu veux voir ça en console
    }
  };

    const handleDatePickerChange = (index, dates) => {
    const [start, end] = dates;

    if (onFilterDatePickerChange) {
      onFilterDatePickerChange(filters[index].name, { startDate: start, endDate: end });
    }

    if (typeof filters[index].onStartDateChange === 'function') {
      filters[index].onStartDateChange(start);
    }

    if (typeof filters[index].onEndDateChange === 'function') {
      filters[index].onEndDateChange(end);
    }
  };



  return (
    <div className="row">
      <form>
        <div className="row px-2 py-2">
          {filters.map((filter, index) => (
            <div key={index} className={`col-12 col-md-6 ${manageSize} py-1`}>
              <label className="control-label">{filter.label}</label>
              {/* ✅ react-select ici */}
              {filter.type === 'select' && (
                <Select
                  options={filter.options}
                  onChange={(selectedOption) =>
                    handleChange(filter.filterParam, selectedOption?.label || '')
                  }
                  placeholder="-- Sélectionner --"
                  classNamePrefix="react-select"
                  isClearable
                  noOptionsMessage={() => 'Aucune option disponible'}
                  isDisabled = {filter.options.lenght ===1 ? true : false }
                />
              )}

              {filter.type === 'text' && (
                <input
                  type="text"
                  className="form-control"
                  placeholder={filter.placeholder || ''}
                  onChange={(e) => handleChange(filter.filterParam, e.target.value)}
                />
              )}

              {filter.type === 'date' && (
                <input
                  type="date"
                  className="form-control"
                  onChange={(e) => handleChange(filter.filterParam, e.target.value)}
                />
              )}
              {filter.type === "datePicker" &&(
                <DatePicker
                  selectsRange
                  startDate={filter.startDate}
                  endDate={filter.endDate}
                  onChange={(dates) => handleDatePickerChange(index, dates)}
                  className="form-control"
                  wrapperClassName='w-100'
                  dateFormat="dd/MM/yyyy"
                  placeholderText="Début             -                 Fin"
                  isClearable
                  autoComplete="off"
                  minDate={filter.minDate}
                  maxDate={filter.maxDate}
                />
              )}
            </div>
          ))}
        </div>
      </form>
    </div>
  );
};

export default FilterBar;
