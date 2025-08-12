import { useState } from "react";
import Select from 'react-select';

const VehicleBrandModelSelector = ({ initialBrands = [], initialModels = {}, onSelects }) => {
  const [brands, setBrands] = useState(initialBrands);
  const [models, setModels] = useState(initialModels);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedModel, setSelectedModel] = useState(null);
  const [inputValue, setInputValue] = useState('');
  const [showAddBrandDialog, setShowAddBrandDialog] = useState(false);
  const [showAddModelDialog, setShowAddModelDialog] = useState(false);
  const [newBrand, setNewBrand] = useState('');
  const [newModel, setNewModel] = useState('');

  // Filtre les modèles en fonction de la marque sélectionnée
  const filteredModels = selectedBrand ? (models[selectedBrand.value] || []) : [];

  const handleBrandChange = (selectedOption) => {
    setSelectedBrand(selectedOption);
    setSelectedModel(null);
    if (onSelects) onSelects({ marque: selectedOption, model: null });
  };

  const handleModelChange = (selectedOption) => {
    setSelectedModel(selectedOption);
    if (onSelects) onSelects({ marque: selectedBrand, model: selectedOption });
  };

  const handleInputChange = (inputValue, { action }) => {
    if (action === 'input-change') {
      setInputValue(inputValue);
    }
  };

  const handleKeyDown = (e, type) => {
    if (e.key === 'Enter' && inputValue) {
      if (type === 'brand') {
        setNewBrand(inputValue);
        setShowAddBrandDialog(true);
      } else if (type === 'model' && selectedBrand) {
        setNewModel(inputValue);
        setShowAddModelDialog(true);
      }
    }
  };

  const confirmAddBrand = () => {
    if (newBrand && !brands.includes(newBrand)) {
      const updatedBrands = [...brands, newBrand];
      const updatedModels = { ...models, [newBrand]: [] };
      
      setBrands(updatedBrands);
      setModels(updatedModels);
      
      const newBrandOption = { value: newBrand, label: newBrand };
      setSelectedBrand(newBrandOption);
      if (onSelects) onSelects({ marque: newBrandOption, model: null });
    }
    setShowAddBrandDialog(false);
    setNewBrand('');
  };

  const confirmAddModel = () => {
    if (newModel && selectedBrand && !models[selectedBrand.value]?.includes(newModel)) {
      const updatedModels = {
        ...models,
        [selectedBrand.value]: [...(models[selectedBrand.value] || []), newModel]
      };
      
      setModels(updatedModels);
      
      const newModelOption = { value: newModel, label: newModel };
      setSelectedModel(newModelOption);
      if (onSelects) onSelects({ marque: selectedBrand, model: newModelOption });
    }
    setShowAddModelDialog(false);
    setNewModel('');
  };

  return (
    <div className="row">
      <div className="col-12 col-md-6 col-lg-6">
        <label htmlFor="brand" className='form-label'>Marque</label>
        <Select
          className='react-select-container'
          classNamePrefix='react-select'
          options={brands.map(brand => ({ value: brand, label: brand }))}
          value={selectedBrand}
          onChange={handleBrandChange}
          onInputChange={handleInputChange}
          onKeyDown={(e) => handleKeyDown(e, 'brand')}
          inputValue={inputValue}
          placeholder="Sélectionner ou ajouter une marque"
          isClearable
          noOptionsMessage={() => "Tapez pour ajouter une nouvelle marque"}
          styles={{
            control: (base) => ({
              ...base,
              minHeight: '50px',
              height: '50px',
            }),
          }}
          required
        />

        {/* Dialogue pour ajouter une nouvelle marque */}
        {showAddBrandDialog && (
          <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Confirmer l'ajout</h5>
                </div>
                <div className="modal-body">
                  <p>Voulez-vous ajouter "{newBrand}" comme nouvelle marque ?</p>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setShowAddBrandDialog(false)}
                  >
                    Annuler
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-primary" 
                    onClick={confirmAddBrand}
                  >
                    Confirmer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="col-12 col-md-6 col-lg-6">
        <label htmlFor="model" className='form-label'>Modèle</label>
        <Select
          className='react-select-container'
          classNamePrefix='react-select'
          options={filteredModels.map(model => ({ value: model, label: model }))}
          value={selectedModel}
          onChange={handleModelChange}
          onInputChange={handleInputChange}
          onKeyDown={(e) => handleKeyDown(e, 'model')}
          inputValue={inputValue}
          placeholder={selectedBrand ? "Sélectionner ou ajouter un modèle" : "Sélectionnez d'abord une marque"}
          isClearable
          isDisabled={!selectedBrand}
          noOptionsMessage={() => selectedBrand ? "Tapez pour ajouter un nouveau modèle" : "Sélectionnez d'abord une marque"}
          styles={{
            control: (base) => ({
              ...base,
              minHeight: '50px',
              height: '50px',
            }),
          }}
          required
        />

        {/* Dialogue pour ajouter un nouveau modèle */}
        {showAddModelDialog && (
          <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Confirmer l'ajout</h5>
                </div>
                <div className="modal-body">
                  <p>Voulez-vous ajouter "{newModel}" comme nouveau modèle pour {selectedBrand?.label} ?</p>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={() => setShowAddModelDialog(false)}
                  >
                    Annuler
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-primary" 
                    onClick={confirmAddModel}
                  >
                    Confirmer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VehicleBrandModelSelector;