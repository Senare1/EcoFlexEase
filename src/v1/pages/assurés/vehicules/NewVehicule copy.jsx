import React, { useRef, useState } from 'react';
import SectionHeader from '../../../components/layout/SectionHeader';
import Wrapper from '../../../components/layout/Wrapper';
import Select from 'react-select';

const NewVehicule = () => {
  const [formData, setFormData] = useState({
    immatriculation: '',
    numChassis: '',
    conducteurPrincipal: '',
    appartenance: '',
    police: '',
    marque: '',
    modele: '',
    genre: '',
    couleur: '',
    miseEnCirculation: '',
    energie: '',
    dateAcquisition: '',
    dateLivraison: '',
    valeurVehicule: '',
    careGrise: null,
    documentProprietaire: '',
    imagesVehicule: null,
  });

  const [imagesVehicule, setImagesVehicule] = useState([]);
  const [documentsVehicule, setDocumentsVehicule] = useState([]);
  const [documentsProprietaire, setDocumentsProprietaire] = useState([]);

  const options = {
    conducteurs: ['Nana Boureima', 'Sakandé Issa', 'Kkabré Tanga'],
    appartenance: ['Société', 'Entreprise'],
    departements: ['Production', 'Automobile'],
    police: ['Luxe', 'Classic'],
    marques: ['Toyota', 'Hondaye'],
    modeles: ['Sport', 'Spot'],
    genres: ['Nana Boureima', 'Sakandé Issa', 'Kkabré Tanga'],
    energies: ['Essence', 'Diesel'],
  };

  // Données initiales optionnelles
  const initialBrands = ['Peugeot', 'Renault', 'Citroën'];
  const initialModels = {
    'Peugeot': ['208', '308', '508'],
    'Renault': ['Clio', 'Mégane', 'Scénic'],
    'Citroën': ['C3', 'C4', 'C5']
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Préparer les données à soumettre
    const submissionData = {
      ...formData,
      imagesVehicule: imagesVehicule.map(img => img.file),
      documentsVehicule: documentsVehicule.map(doc => doc.file),
      documentsProprietaire: documentsProprietaire.map(doc => doc.file)
    };

    // Afficher les données dans la console
    console.log('Données soumises:', submissionData);

    // Ici vous pourriez ajouter la logique pour envoyer les données à votre API
    // axios.post('/api/vehicules', submissionData)...
  };

  const handleBrandModelSelect = ({ marque, model }) => {
    setFormData({
      ...formData,
      marque: marque ? marque.value : '',
      modele: model ? model.value : ''
    });
  };

  return (
    <Wrapper>
      <SectionHeader label="Nouveau Véhicule" />
      {/* Formulaire d'ajout */}
      <div className="card-body">
        <fieldset className='border p-2'>
          <legend className='text-center border font-weight-bolder text-purple'>Informations du véhicule</legend>
          <form onSubmit={handleSubmit}>
            <div className="rounded-lg p-3 my-2 shadow-sm" style={{ backgroundColor: '#CFF4FC', border: '1px solid #B6EBF7' }}>
              <div className="d-flex flex-column flex-md-row align-items-center justify-content-between">
                <p className="mb-2 mb-md-0 text-center text-md-start">
                  Saisir manuellement ou gagner du temps par le scannage
                </p>
                <button
                  className='btn btn-primary btn-sm ms-md-2'
                  type='button'
                  title='Scanner la carte grise'
                  style={{ whiteSpace: 'nowrap' }}
                >
                  <i className='fas fa-camera mx-2'></i>
                  <span className='fw-bold'>Scanner</span>
                </button>
              </div>
            </div>
            <div className="row">
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="immatriculation" className='form-label'>Immatriculation</label>
                <input 
                  type="text" 
                  className="form-control p-4" 
                  id="immatriculation" 
                  name='immatriculation'
                  placeholder="Immatriculation"
                  value={formData.immatriculation} 
                  onChange={(e) => setFormData({ ...formData, immatriculation: e.target.value })}
                  required
                />
              </div>
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="numchassis" className='form-label'>NUMERO CHASSIS</label>
                <input 
                  type="text" 
                  className="form-control p-4" 
                  id="numchassis" 
                  name='numChassis'
                  placeholder="NUMERO CHASSIS"
                  value={formData.numChassis} 
                  onChange={(e) => setFormData({ ...formData, numChassis: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="row">
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="numchassis" className='form-label'>Appartenance</label>
                <Select
                  className='react-select-container'
                  classNamePrefix='react-select'
                  options={options.appartenance.map(appartenance => ({ value: appartenance, label: appartenance }))}
                  value={options.appartenance.find(appartenance => appartenance === formData.appartenance) ? { value: formData.appartenance, label: formData.appartenance } : null}
                  onChange={(selectedOption) => setFormData({ ...formData, appartenance: selectedOption ? selectedOption.value : '' })}
                  placeholder="Sélectionner une appartenance"
                  isClearable
                  styles={{
                    control: (base) => ({
                      ...base,
                      minHeight: '50px',
                      height: '50px',
                    }),
                  }}
                  required
                />            
              </div>
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="conducteurPrincipal" className='form-label'>Conducteur principal</label>
                <Select
                  className='react-select-container'
                  classNamePrefix='react-select'
                  options={options.conducteurs.map(conducteur => ({ value: conducteur, label: conducteur }))}
                  value={options.conducteurs.find(conducteur => conducteur === formData.conducteurPrincipal) ? { value: formData.conducteurPrincipal, label: formData.conducteurPrincipal } : null}
                  onChange={(selectedOption) => setFormData({ ...formData, conducteurPrincipal: selectedOption ? selectedOption.value : '' })}
                  placeholder="Sélectionner un conducteur"
                  isClearable
                  noOptionsMessage={() => 'Aucun conducteur disponible'}
                  styles={{
                    control: (base) => ({
                      ...base,
                      minHeight: '50px',
                      height: '50px',
                    }),
                  }}
                  required
                />
              </div>
            </div>
            <div className="row">
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="numchassis" className='form-label'>Police</label>
                <Select
                  className='react-select-container'
                  classNamePrefix='react-select'
                  options={options.police.map(police => ({ value: police, label: police }))}
                  value={options.police.find(police => police === formData.police) ? { value: formData.police, label: formData.police } : null}
                  onChange={(selectedOption) => setFormData({ ...formData, police: selectedOption ? selectedOption.value : '' })}
                  placeholder="Sélectionner une police"
                  isClearable
                  styles={{
                    control: (base) => ({
                      ...base,
                      minHeight: '50px',
                      height: '50px',
                    }),
                  }}
                  required
                />               
              </div>
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="valeurVehicule" className='form-label'>Valeur vehicule</label>
                <input 
                  type="number" 
                  className="form-control p-4" 
                  id="valeurVehicule" 
                  placeholder="Valeur vehicule" 
                  value={formData.valeurVehicule}
                  onChange={(e) => setFormData({ ...formData, valeurVehicule: e.target.value })}
                  required
                />
              </div>
            </div>

            <VehicleBrandModelSelector
              initialBrands={initialBrands}
              initialModels={initialModels}
              onSelects={handleBrandModelSelect}
            />

            <div className="row">
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="genre" className='form-label'>Genre de véhicule</label>
                <Select
                  className='react-select-container'
                  classNamePrefix='react-select'
                  options={options.genres.map(genre => ({ value: genre, label: genre }))}
                  value={options.genres.find(genre => genre === formData.genre) ? { value: formData.genre, label: formData.genre } : null}
                  onChange={(selectedOption) => setFormData({ ...formData, genre: selectedOption ? selectedOption.value : '' })}
                  placeholder="Sélectionner un genre"
                  isClearable
                  noOptionsMessage={() => 'Aucun genre correspondant'}
                  styles={{
                    control: (base) => ({
                      ...base,
                      minHeight: '50px',
                      height: '50px',
                    }),
                  }}
                  required
                />            
              </div>
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="couleur" className='form-label'>Couleur</label>
                <input 
                  type="text" 
                  className="form-control p-4" 
                  placeholder="Couleur" 
                  id='couleur'
                  name='couleur'
                  value={formData.couleur}
                  onChange={(e) => setFormData({ ...formData, couleur: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="row">
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="miseEnCirculation" className='form-label'>Mise en circulation</label>
                <input 
                  type="date" 
                  className="form-control p-4" 
                  id="miseEnCirculation"
                  name='miseEnCirculation'
                  placeholder="Mise en circulation"
                  value={formData.miseEnCirculation}
                  onChange={(e) => setFormData({ ...formData, miseEnCirculation: e.target.value })}
                  required
                />
              </div>
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="energie" className='form-label'>Energie</label>
                <Select
                  className='react-select-container'
                  classNamePrefix='react-select'
                  options={options.energies.map(energie => ({ value: energie, label: energie }))}
                  value={options.energies.find(energie => energie === formData.energie) ? { value: formData.energie, label: formData.energie } : null}
                  onChange={(selectedOption) => setFormData({ ...formData, energie: selectedOption ? selectedOption.value : '' })}
                  placeholder="Sélectionner une énergie"
                  isClearable
                  noOptionsMessage={() => 'Aucune énergie disponible'}
                  styles={{
                    control: (base) => ({
                      ...base,
                      minHeight: '50px',
                      height: '50px',
                    }),
                  }}
                  required
                />           
              </div>
            </div>
            <div className="row">
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="dateAcquisition" className='form-label'>Date d'acquisition</label>
                <input 
                  type="date" 
                  className="form-control p-4" 
                  id="dateAcquisition" 
                  placeholder="Date d'acquisition" 
                  value={formData.dateAcquisition}
                  onChange={(e) => setFormData({ ...formData, dateAcquisition: e.target.value })}
                  required
                />
              </div>
              <div className="col-12 col-md-6 col-lg-6">
                <label htmlFor="dateLiraison" className='form-label'>Date de livraison</label>
                <input 
                  type="date" 
                  className="form-control p-4" 
                  id="dateLiraison" 
                  placeholder="NUMERO CHASSIS" 
                  value={formData.dateLivraison}
                  onChange={(e) => setFormData({ ...formData, dateLivraison: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="row">
              <div className="col-12 col-md-6 col-lg-4">
                <MultipleUploadImage 
                  label='Documents vehicule'
                  onImagesChange={setDocumentsVehicule}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <MultipleUploadImage 
                  label='Documents propriétaire'
                  onImagesChange={setDocumentsProprietaire}
                />
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <MultipleUploadImage 
                  label='Images véhicule'
                  onImagesChange={setImagesVehicule}
                />
              </div>
            </div>
            <div className="row my-2 float-right mr-2">
              <button className='btn btn-primary btn-md' type="submit">Enregistrer</button>
            </div>
          </form>
        </fieldset>
      </div>
    </Wrapper>
  );
};

export default NewVehicule;

const MultipleUploadImage = ({ label, onImagesChange }) => {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef(null);
  
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    
    if (files.length > 0) {
      const newImages = files.map(file => ({
        id: Date.now() + Math.random(),
        file,
        url: URL.createObjectURL(file)
      }));
      
      const updatedImages = [...images, ...newImages];
      setImages(updatedImages);
      if (onImagesChange) onImagesChange(updatedImages);
      e.target.value = '';
    }
  };
  
  const triggerFileInput = () => {
    fileInputRef.current.click();
  };
  
  const openImageModal = (image) => {
    setSelectedImage(image);
  };
  
  const closeImageModal = () => {
    setSelectedImage(null);
  };
  
  const removeImage = (id, e) => {
    e.stopPropagation();
    const updatedImages = images.filter(img => img.id !== id);
    setImages(updatedImages);
    if (onImagesChange) onImagesChange(updatedImages);
  };
  
  return (
    <div className="container">
      <label className="form-label">{label ?? "Upload d'Images Infini"}</label>
      
      <div className="image-upload-container">
        {images.map(image => (
          <div 
            key={image.id} 
            className="image-upload-item"
            onClick={() => openImageModal(image)}
          >
            <img src={image.url} alt="Uploaded content" />
            <div className="image-actions">
              <button 
                className="btn btn-danger btn-sm-circle"
                onClick={(e) => removeImage(image.id, e)}
              >
                ×
              </button>
            </div>
          </div>
        ))}
        
        <div 
          className="image-upload-item"
          onClick={triggerFileInput}
        >
          <div className="add-icon fas fa-plus"></div>
        </div>
        
        <input
          type="file"
          ref={fileInputRef}
          className="image-upload-input"
          onChange={handleImageUpload}
          accept="image/*"
          multiple
        />
      </div>
      
      {/* Modal pour afficher l'image en grand */}
      {selectedImage && (
        <div className="modal fade show" style={{ display: 'block' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Image affiché en grand</h5>
                <button type="button" className="close" onClick={closeImageModal}>
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body text-center">
                <img 
                  src={selectedImage.url} 
                  alt="Zoomed content" 
                  className="modal-image"
                />
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={closeImageModal}
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {selectedImage && (
        <div className="modal-backdrop fade show"></div>
      )}

      <style jsx>{`
        .image-upload-container {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
        }
        
        .image-upload-item {
          width: 100px;
          height: 100px;
          border-radius: 8px;
          overflow: hidden;
          position: relative;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px dashed #ddd;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f8f9fa;
        }
        
        .image-upload-item:hover {
          border-color: #007bff;
        }
        
        .image-upload-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .image-upload-input {
          display: none;
        }
        
        .add-icon {
          font-size: 24px;
          color: #6c757d;
        }
        
        .image-upload-item:hover .add-icon {
          color: #007bff;
        }
        
        .modal-image {
          max-width: 100%;
          max-height: 80vh;
        }
        
        .image-actions {
          position: absolute;
          top: 5px;
          right: 5px;
          opacity: 0;
          transition: opacity 0.3s;
        }
        
        .image-upload-item:hover .image-actions {
          opacity: 1;
        }
        
        .btn-sm-circle {
          width: 24px;
          height: 24px;
          padding: 0;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </div>
  );
};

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