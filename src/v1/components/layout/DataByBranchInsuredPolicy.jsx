import React from 'react'
import Select from 'react-select';

const DataByBranchInsuredPolicy = ({branches=[],assures=[],intermediaries=[],policies=[]},onMatchedData=()=>{}) => {
    if(onMatchedData) {
        console.log("")
    }
  return (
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
                isClearable
                onChange={()=>{}}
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
                isClearable
                onChange={()=>{}}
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
                isClearable
                onChange={()=>{}}
                classNamePrefix="react-select"
                noOptionsMessage={() => 'Aucune option disponible'}
              />
            </div>
        </div>
  )
}

export default DataByBranchInsuredPolicy;