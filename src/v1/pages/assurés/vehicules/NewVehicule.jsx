import React, { useEffect, useState } from 'react';
import Select from 'react-select';
import VehicleBrandModelSelector from '../../../components/ui/VehicleBrandModelSelector';
import DocumentVehiculeFixed from '../../../components/ui/DocumentVehicule';
import { FaCamera, FaFileAlt, FaFileContract, FaIdCard, FaIdCardAlt, FaPassport } from 'react-icons/fa';
import { initialBrands, initialModels } from '../../../../constant';
import useVehiculeStore from '../stores/useVehiculeStore';

const NewVehicule = ({ targetButton }) => {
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
    documentVehicule: null,
    imageVehicule: null,
  });

  const { createVehicule, genreVehicules, fetchGenreVehicules } = useVehiculeStore();

  useEffect(() => {
    fetchGenreVehicules();
  }, [fetchGenreVehicules]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, selectedOption) => {
    setFormData(prev => ({ ...prev, [name]: selectedOption?.value || '' }));
  };

  const handleDocumentVehicule = (documents) => {
    setFormData(prev => ({ ...prev, documentVehicule: documents }));
  };

  const handleImageVehicule = (documents) => {
    setFormData(prev => ({ ...prev, imageVehicule: documents }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const submissionData = {
      NUMEIMMA: formData.immatriculation,
      NUMECHAS: formData.numChassis,
      CODUSAAU: formData.appartenance,
      NUMEPOLI: formData.police,
      VALEURVN: formData.valeurVehicule,
      MARQVEHI: formData.marque,
      TYPEVEHI: formData.modele,
      CODGENAU: formData.genre,
      COLOVEHI: formData.couleur,
      DATE_MEC: formData.miseEnCirculation,
      PUISVEHI: "",
      DATEACHT: formData.dateAcquisition,
      DATELIVR: formData.dateLivraison,
      PROPVEHI: formData.conducteurPrincipal,
    };

    createVehicule(submissionData);
  };

  const handleBrandModelSelect = ({ marque, model }) => {
    setFormData(prev => ({
      ...prev,
      marque: marque?.value || '',
      modele: model?.value || ''
    }));
  };

  const appartenanceOptions = [
    { value: 'Particulier', label: 'Particulier' },
    { value: 'Société', label: 'Société' }
  ];

  const energieOptions = [
    { value: 'Essence', label: 'Essence' },
    { value: 'Diesel', label: 'Diesel' }
  ];

  const customSelectStyles = {
    control: (base) => ({
      ...base,
      minHeight: '44px',
      height: '44px',
    }),
  };

  return (
    <div className="modal fade" id={targetButton} tabIndex="-1" aria-labelledby={`${targetButton}ModalLabel`} aria-hidden="true">
      <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title fs-5 fw-bold">Nouveau véhicule</h5>
            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>

          <div className="modal-body">
            <form onSubmit={handleSubmit}>
              <fieldset className="border p-3 rounded-3">
                <legend className="float-none w-auto px-3 text-primary fw-bold">
                  Informations du véhicule
                </legend>

                {/* <div className="alert alert-info d-flex align-items-center justify-content-between">
                  <span>Saisir manuellement ou scanner la carte grise</span>
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => console.log('Scanning...')}
                  >
                    <i className="bi bi-camera me-2"></i>
                    Scanner
                  </button>
                </div> */}

                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label">Immatriculation</label>
                    <input
                      type="text"
                      className="form-control p-2"
                      name="immatriculation"
                      placeholder='Exemple: 1234-ABC'
                      value={formData.immatriculation}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Numéro chassis</label>
                    <input
                      type="text"
                      className="form-control p-2"
                      placeholder='Exemple: 1HGBH41JXMN109186'
                      name="numChassis"
                      value={formData.numChassis}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label">Appartenance</label>
                    <Select
                      className='react-select-container'
                      classNamePrefix='react-select'
                      options={appartenanceOptions}
                      value={appartenanceOptions.find(opt => opt.value === formData.appartenance)}
                      onChange={(option) => handleSelectChange('appartenance', option)}
                      placeholder="Sélectionner..."
                      styles={customSelectStyles}
                      isClearable
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Conducteur principal</label>
                    <input
                      type="text"
                      className="form-control"
                      name="conducteurPrincipal"
                      value={formData.conducteurPrincipal}
                      onChange={handleInputChange}
                      required
                      placeholder='Exemple: Jean Dupont'
                    />
                  </div>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label">Police</label>
                    <Select
                      className='react-select-container'
                      classNamePrefix='react-select'
                      name='numPolice'
                      options={[]}
                      styles={customSelectStyles}
                      placeholder="Sélectionner..."
                      isClearable
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Valeur véhicule</label>
                    <input
                      type="number"
                      className="form-control"
                      name="valeurVehicule"
                      placeholder='Exemple: 15000000'
                      min="500000"
                      value={formData.valeurVehicule}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <VehicleBrandModelSelector
                  initialBrands={initialBrands}
                  initialModels={initialModels}
                  onSelects={handleBrandModelSelect}
                />

                <div className="row g-3 mb-4 my-1">
                  <div className="col-md-6">
                    <label className="form-label">Genre de véhicule</label>
                    <Select
                      options={genreVehicules?.map(genre => ({
                        value: genre.CODGENAU,
                        label: `${genre.CODGENAU} - ${genre.LIBGENAU}`
                      }))}
                      value={genreVehicules?.find(genre => genre.CODGENAU === formData.genre)}
                      onChange={(option) => handleSelectChange('genre', option)}
                      placeholder="Sélectionner..."
                      styles={customSelectStyles}
                      isClearable
                      noOptionsMessage={() => "Aucun résultat"}
                      className='react-select-container'

                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Couleur</label>
                    <input
                      type="text"
                      className="form-control p-2"
                      name="couleur"
                      placeholder='Exemple: Rouge'
                      value={formData.couleur}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label">Mise en circulation</label>
                    <input
                      type="date"
                      className="form-control p-2"
                      name="miseEnCirculation"
                      value={formData.miseEnCirculation}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Énergie</label>
                    <Select
                      options={energieOptions}
                      value={energieOptions.find(opt => opt.value === formData.energie)}
                      onChange={(option) => handleSelectChange('energie', option)}
                      placeholder="Sélectionner..."
                      styles={customSelectStyles}
                      isClearable
                      required
                    />
                  </div>
                </div>

                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label">Date d'acquisition</label>
                    <input
                      type="date"
                      className="form-control p-2"
                      name="dateAcquisition"
                      value={formData.dateAcquisition}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Date de livraison</label>
                    <input
                      type="date"
                      className="form-control p-2"
                      name="dateLivraison"
                      value={formData.dateLivraison}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="card mb-4">
                  <div className="card-header bg-light">
                    <h5 className="card-title mb-0 d-flex align-items-center">
                      <FaFileAlt className="me-2" />
                      Documents du véhicule
                    </h5>
                  </div>
                  <div className="card-body">
                    <DocumentVehiculeFixed
                      elements={[
                        {
                          label: "Carte Grise",
                          elementName: "carteGriseRecto",
                          icon: <FaIdCard className="text-info fs-1" />
                        },
                        {
                          label: "Visite technique",
                          elementName: "visiteTechnique",
                          icon: <FaFileContract className="text-success fs-1" />
                        },
                        {
                          label: "CNIB / Passeport",
                          elementName: "cnibPasseport",
                          icon: <FaPassport className="text-warning fs-1" />
                        },
                        {
                          label: "Permis de conduire",
                          elementName: "permis",
                          icon: <FaIdCardAlt className="text-danger fs-1" />
                        }
                      ]}
                      onFilesChange={handleDocumentVehicule}
                      columns={4}
                    />
                  </div>
                </div>

                <div className="card mb-4">
                  <div className="card-header bg-light">
                    <h5 className="card-title mb-0 d-flex align-items-center">
                      <FaCamera className="me-2" />
                      Photos du véhicule
                    </h5>
                  </div>
                  <div className="card-body">
                    <DocumentVehiculeFixed
                      elements={[
                        { label: "Vue avant", elementName: "imageAvant" },
                        { label: "Vue arrière", elementName: "imageArriere" },
                        { label: "Côté gauche", elementName: "imageGauche" },
                        { label: "Côté droit", elementName: "imageDroite" }
                      ]}
                      onFilesChange={handleImageVehicule}
                      columns={4}
                    />
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <button type="button" className="btn btn-secondary px-4" data-bs-dismiss="modal">
                    <i className="bi bi-arrow-left me-2"></i>
                    Annuler
                  </button>
                  <button type="submit" className="btn btn-primary px-4">
                    <i className="bi bi-check-circle me-2"></i>
                    Enregistrer
                  </button>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewVehicule;