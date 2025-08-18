import React, { useState, useMemo } from 'react';
import Select from 'react-select';

const VehicleBrandModelSelector = ({ initialBrands = [], initialModels = {}, onSelects }) => {
  // États
  const [brandInput, setBrandInput] = useState('');
  const [modelInput, setModelInput] = useState('');
  const [brands, setBrands] = useState(initialBrands);
  const [models, setModels] = useState(initialModels);
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [selectedModel, setSelectedModel] = useState(null);
  
  // États modales
  const [pendingBrand, setPendingBrand] = useState(null);
  const [pendingModel, setPendingModel] = useState(null);

  // Modèles filtrés
  const filteredModels = useMemo(() => {
    return selectedBrand ? (models[selectedBrand.value] || []) : [];
  }, [selectedBrand, models]);

  // Gestion marque
  const handleBrandChange = (selectedOption) => {
    setSelectedBrand(selectedOption);
    setSelectedModel(null);
    if (onSelects) onSelects({ marque: selectedOption, model: null });
  };

  const handleBrandKeyDown = (e) => {
    if (e.key === 'Enter' && brandInput && !brands.includes(brandInput)) {
      setPendingBrand(brandInput);
    }
  };

  const confirmAddBrand = () => {
    const newBrand = pendingBrand.trim();
    if (newBrand) {
      // Ajouter la marque
      const updatedBrands = [...brands, newBrand];
      setBrands(updatedBrands);
      
      // Initialiser les modèles si nécessaire
      if (!models[newBrand]) {
        setModels(prev => ({ ...prev, [newBrand]: [] }));
      }
      
      // Sélectionner la nouvelle marque
      const brandOption = { value: newBrand, label: newBrand };
      setSelectedBrand(brandOption);
      if (onSelects) onSelects({ marque: brandOption, model: null });
      
      // Réinitialiser
      setBrandInput('');
      setPendingBrand(null);
    }
  };

  const cancelAddBrand = () => {
    setPendingBrand(null);
  };

  // Gestion modèle
  const handleModelKeyDown = (e) => {
    if (e.key === 'Enter' && modelInput && selectedBrand && 
        !filteredModels.includes(modelInput)) {
      setPendingModel(modelInput);
    }
  };

  const confirmAddModel = () => {
    const newModel = pendingModel.trim();
    if (newModel && selectedBrand) {
      // Ajouter le modèle
      const updatedModels = {
        ...models,
        [selectedBrand.value]: [...(models[selectedBrand.value] || []), newModel]
      };
      setModels(updatedModels);
      
      // Sélectionner le nouveau modèle
      const modelOption = { value: newModel, label: newModel };
      setSelectedModel(modelOption);
      if (onSelects) onSelects({ marque: selectedBrand, model: modelOption });
      
      // Réinitialiser
      setModelInput('');
      setPendingModel(null);
    }
  };

  const cancelAddModel = () => {
    setPendingModel(null);
  };

  return (
    <div className="row">
      {/* Sélecteur de marque */}
      <div className="col-12 col-md-6 col-lg-6">
        <label className="form-label">Marque</label>
        <Select
          options={brands.map(brand => ({ value: brand, label: brand }))}
          value={selectedBrand}
          onChange={handleBrandChange}
          onInputChange={setBrandInput}
          onKeyDown={handleBrandKeyDown}
          inputValue={brandInput}
          placeholder="Sélectionner ou ajouter une marque"
          isClearable
          noOptionsMessage={() => "Tapez le nom et appuyez sur Entrée pour ajouter"}
        />
        
        {/* Modale d'ajout de marque */}
        {pendingBrand && (
          <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title fs-5 fw-bold">Confirmer l'ajout</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={cancelAddBrand}>
                  </button>
                </div>
                <div className="modal-body">
                  <p>Voulez-vous ajouter "{pendingBrand}" comme nouvelle marque ?</p>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={cancelAddBrand}
                  >
                    <i className='bi bi-arrow-left me-2'></i>
                    Annuler
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-primary" 
                    onClick={confirmAddBrand}
                  >
                    <i className='bi bi-check-circle me-2'></i>
                    Confirmer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sélecteur de modèle */}
      <div className="col-12 col-md-6 col-lg-6">
        <label className="form-label">Modèle</label>
        <Select
          options={filteredModels.map(model => ({ value: model, label: model }))}
          value={selectedModel}
          onChange={(option) => {
            setSelectedModel(option);
            if (onSelects) onSelects({ marque: selectedBrand, model: option });
          }}
          onInputChange={setModelInput}
          onKeyDown={handleModelKeyDown}
          inputValue={modelInput}
          placeholder={selectedBrand ? "Sélectionner ou ajouter un modèle" : "Sélectionnez d'abord une marque"}
          isClearable
          isDisabled={!selectedBrand}
          noOptionsMessage={() => selectedBrand 
            ? "Tapez le nom et appuyez sur Entrée pour ajouter" 
            : "Sélectionnez d'abord une marque"}
        />
        
        {/* Modale d'ajout de modèle */}
        {pendingModel && (
          <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title fs-5 fw-bold">Confirmer l'ajout</h5>
                  <button type="button" className="btn-close btn-close-white" onClick={cancelAddModel}>
                  </button>
                </div>
                <div className="modal-body">
                  <p>Voulez-vous ajouter "{pendingModel}" comme nouveau modèle pour {selectedBrand?.label} ?</p>
                </div>
                <div className="modal-footer">
                  <button 
                    type="button" 
                    className="btn btn-secondary" 
                    onClick={cancelAddModel}
                  >
                    <i className='bi bi-arrow-left me-2'></i>
                    Annuler
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-primary" 
                    onClick={confirmAddModel}
                  >
                    <i className='bi bi-check-circle me-2'></i>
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