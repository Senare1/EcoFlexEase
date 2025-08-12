import React, { useEffect, useRef, useState } from 'react';
import SectionHeader from '../../../components/layout/SectionHeader';
import Wrapper from '../../../components/layout/Wrapper';
import Select from 'react-select';
import VehicleBrandModelSelector from '../../../components/ui/VehicleBrandModelSelector';
import DocumentVehiculeFixed from '../../../components/ui/DocumentVehicule';
import { FaCamera, FaCarSide, FaFileAlt, FaFileContract, FaFileInvoice, FaIdCard, FaIdCardAlt, FaPassport } from 'react-icons/fa';
import { initialBrands, initialModels } from '../../../../constant';
import { useAuth } from '../../../contexts/AuthContext';
import useVehiculeStore from '../stores/useVehiculeStore';
import api from '../../../services/api';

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
    documentVehicule: null,
    imageVehicule: null,
  });


  //Recupérer les infos de l'utilisateur connecté
  const { userInfo } = useAuth()
  const {cretateVehicule} = useVehiculeStore();
  
  const {genreVehicules,fetchGenreVehicules} = useVehiculeStore();
  //Reucpérer les genres de vehicules
  useEffect(()=> {
    fetchGenreVehicules();
  },[fetchGenreVehicules])

  //Recupérer les fichiers pour document vehicules
  const handleDocumentVehicule = async (documents) => {
    setFormData({...formData,documentVehicule:documents})
  }

  //Recupérer les fichiers pour image vehicules
  const handleImageVehicule = async (documents) => {
    setFormData({...formData,imageVehicule:documents})
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Données soumises:', formData);
    // axios.post('/api/vehicules', submissionData)...
    cretateVehicule({
    NUMEIMMA:"",
    NUMECHAS:"",
    CODUSAAU:"",
    NUMEPOLI:"",
    VALEURVN:"",
    MARQVEHI:"",
    TYPEVEHI:"",
    CODGENAU:"",
    COLOVEHI:"",
    DATE_MEC:"",
    PUISVEHI:"",
    DATEACHT:'',
    DATELIVR:'',
    PROPVEHI:"",
    });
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
                <label htmlFor="numchassis" className='form-label'>Numéro chassis</label>
                <input
                  type="text"
                  className="form-control p-4"
                  id="numchassis"
                  name='numChassis'
                  placeholder="Numéro chassis"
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
                  options={['Particulier', 'Société'].map(appartenance => ({ value: appartenance, label: appartenance }))}
                  value={['Particulier', 'Société'].find(appartenance => appartenance === formData.appartenance) ? { value: formData.appartenance, label: formData.appartenance } : null}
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
                <input
                  type="text"
                  className="form-control p-4"
                  id="conducteurPrincipal"
                  name='conducteurPrincipal'
                  placeholder="Conducteur principal"
                  value={formData.conducteurPrincipal}
                  onChange={(e) => setFormData({ ...formData, conducteurPrincipal: e.target.value })}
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
                  options={userInfo?.polices.map(police => ({ value: police.NUMEPOLI, label: police.NUMEPOLI }))}
                  value={userInfo?.polices.find(police => police.NUMEPOLI === formData.police) ? { value: formData.police, label: formData.police } : null}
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
                  options={genreVehicules.map(genre => ({ 
                    value: genre.CODGENAU, 
                    label: `${genre.CODGENAU} ${genre.LIBGENAU}` 
                  }))}
                  value={genreVehicules.find(genre => genre.CODGENAU === formData.genre) 
                    ? { 
                        value: formData.genre, 
                        label: `${formData.genre} ${genreVehicules.find(g => g.CODGENAU === formData.genre)?.LIBGENAU || ''}`
                      } 
                    : null
                  }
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
                  options={['Essence', 'Diesel'].map(energie => ({ value: energie, label: energie }))}
                  value={['Essence', 'Diesel'].find(energie => energie === formData.energie) ? { value: formData.energie, label: formData.energie } : null}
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


<div className="container-fluid px-0 mt-2">
  {/* Section Documents Véhicule */}
  <div className="card shadow-sm mb-4">
    <div className="card-header bg-light">
      <h5 className="card-title mb-0 text-center font-weight-bold text-primary">
        <FaFileAlt className="mr-2 fa-2x" />
        Documents du véhicule
      </h5>
    </div>
    <div className="card-body">
      <DocumentVehiculeFixed
        elements={[
          {
            label: "Carte Grise",
            image: "/images/carte-grise-recto.jpg",
            elementName: "carteGriseRecto",
            icon: <FaIdCard className="text-info" size={100} />
          },
          {
            label: "Visite technique",
            image: "/images/carte-grise-verso.jpg",
            elementName: "visiteTechnique",
            icon: <FaFileContract className="text-success" size={100} />
          },
          {
            label: "CNIB / Passeport",
            image: "/images/car-front.jpg",
            elementName: "cnibPasseport",
            icon: <FaPassport className="text-warning" size={100} />
          },
          {
            label: "Permis de conduire",
            image: "/images/car-back.jpg",
            elementName: "permis",
            icon: <FaIdCardAlt className="text-danger" size={100} />
          }
        ]}
        onFilesChange={handleDocumentVehicule}
        columns={4}
        itemClassName="document-item"
      />
    </div>
  </div>

  {/* Section Images Véhicule */}
  <div className="card shadow-sm">
    <div className="card-header bg-light">
      <h5 className="card-title mb-0 text-center font-weight-bold text-primary">
        <FaCamera className="mr-2 fa-2x" />
        Photos du véhicule
      </h5>
    </div>
    <div className="card-body">
      <DocumentVehiculeFixed
        elements={[
          {
            label: "Vue avant",
            image: "/images/car-front.jpg",
            elementName: "imageAvant",
            // icon: <FaCarSide className="text-primary" size={100} />
          },
          {
            label: "Vue arrière",
            image: "/images/car-back.jpg",
            elementName: "imageArriere",
            // icon: <FaCarSide className="text-primary" style={{ transform: 'rotate(20deg)' }} size={100} />
          },
          {
            label: "Côté gauche",
            image: "/images/car-left.jpg",
            elementName: "imageGauche",
            // icon: <FaCarSide className="text-primary" style={{ transform: 'rotate(0deg)' }} size={100} />
          },
          {
            label: "Côté droit",
            image: "/images/car-right.jpg",
            elementName: "imageDroite",
            // icon: <FaCarSide className="text-primary" size={100} />
          }
        ]}
        onFilesChange={handleImageVehicule}
        columns={4}
        itemClassName="photo-item"
      />
    </div>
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

<style jsx>{`
  .document-item {
    border: 2px dashed #dee2e6;
    transition: all 0.3s ease;
    background-color: #f8f9fa;
  }
  
  .document-item:hover {
    border-color: #17a2b8;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  }
  
  .photo-item {
    border: 2px dashed #dee2e6;
    transition: all 0.3s ease;
    background-color: #f8f9fa;
  }
  
  .photo-item:hover {
    border-color: #28a745;
    transform: scale(1.02);
  }
  
  .card-header {
    border-bottom: 2px solid rgba(0,0,0,0.1);
  }
`}</style>

export default NewVehicule;

