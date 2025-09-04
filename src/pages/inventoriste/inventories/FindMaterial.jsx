import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { CLOSE_BUTTON_STYLES, MODAL_STYLES, OVERLAY_STYLES } from '../../constants/constants';
import api from '../../../services/api';
import ListAllMaterial from '../../../components/ui/ListAllMaterial';
import InventoryForm from '../../chief/inventories/InventoryFormChief';
import Select from 'react-select';
import ScanQrCode from '../../../components/ui/ScanQrCode';

const entityOptions = [
    { key: 'agencies', label: "Agence" },
    { key: 'partitions', label: "Département" },
    { key: 'offices', label: "Bureau" },
    { key: 'users', label: "Employé" },
];

const FindMaterial = ({ isOpen, onClose }) => {
    const [code_immobilisation, setCodeImmobilisation] = useState("");
    const [materials, setMaterials] = useState([]);
    const [selectedMaterial, setSelectedMaterial] = useState(null);
    const [searchItem, setSearchItem] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [filteredMaterials, setFilteredMaterials] = useState([]);
    const [itemsPerPage] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchType, setSearchType] = useState("code");
    const [showInventoryForm, setShowInventoryForm] = useState(false);

    const [entityType, setEntityType] = useState('');
    const [entityId, setEntityId] = useState('');
    const [entityTypeOptions, setEntityTypeOptions] = useState([]);

    const [openScanner,setOpenScanner] = useState(false); 

    // Recherche par code d'immobilisation
    const handleCodeSearch = async (e) => {
        e.preventDefault();
        if (!code_immobilisation.trim()) return;

        try {
            setLoading(true);
            const response = await api.get(`/search_by_code_immobilisation/${code_immobilisation}`);
            if (response.data.status) {
                setMaterials(response.data.material ? [response.data.material] : []);
                setSearchType("code");
            } else {
                setMaterials([]);
            }
        } catch (error) {
            setError("Matériel non trouvé ou erreur de connexion");
            setMaterials([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(()=>{
        if(!isOpen) {
            setEntityType("");
            setEntityId("");
            setMaterials([]);
            setEntityTypeOptions([]);
        }
    },[isOpen])

    // Charger les entités (ex: agences, partitions...)
    useEffect(() => {
        if (!entityType) return;
        const fetchData = async () => {
            try {
                const response = await api.get(`/${entityType}`);
                const options = response.data?.[entityType];
                if (response.data.status && Array.isArray(options)) {
                    setEntityTypeOptions(options);
                } else {
                    setEntityTypeOptions([]);
                }
            } catch (err) {
                console.error("Erreur de chargement d'entité :", err);
                setEntityTypeOptions([]);
            }
        };
        fetchData();
    }, [entityType]);

    // Charger les matériels liés à une entité donnée
    useEffect(() => {
        if (!entityType || !entityId) return;
        const fetchData = async () => {
            try {
                const response = await api.get(`${entityType}/${entityId}`);
                if (response.data.status && Array.isArray(response.data.materials)) {
                    setMaterials(response.data.materials);
                } else {
                    setMaterials([]);
                }
            } catch (err) {
                console.error("Erreur chargement matériels :", err);
                setMaterials([]);
            }
        };
        fetchData();
    }, [entityType, entityId]);

    // Filtrage en live
    useEffect(() => {
        if (!searchItem.trim()) {
            setFilteredMaterials(materials);
        } else {
            const filtered = materials.filter(mat =>
                mat.code_immobilisation?.toLowerCase().includes(searchItem.toLowerCase()) ||
                mat.designation_name?.toLowerCase().includes(searchItem.toLowerCase()) ||
                mat.description?.toLowerCase().includes(searchItem.toLowerCase())
            );
            setFilteredMaterials(filtered);
        }
    }, [searchItem, materials]);

    // Pour désactiver scroll et escape
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.body.style.overflow = 'unset';
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    const handleScan = (material) => {
        setMaterials([material]);
        setOpenScanner(false)
    };

    const handleSelectMaterial = (material) => {
        setSelectedMaterial(material);
        setShowInventoryForm(true);
    };

    const handleBackToSearch = () => {
        setShowInventoryForm(false);
        setSelectedMaterial(null);
    };

    if (!isOpen) return null;

    // Construction des options pour react-select
    const entityOptionsFormatted = Array.isArray(entityTypeOptions)
        ? entityTypeOptions.map(opt => ({
            value: opt.id,
            label: opt.name || opt.number || opt.fullName || `ID: ${opt.id}`
        }))
        : [];

    return ReactDOM.createPortal(
        <>
            <div style={OVERLAY_STYLES} onClick={onClose} role="presentation" />
            <div style={MODAL_STYLES} role="dialog" aria-modal="true">
                <button
                    style={CLOSE_BUTTON_STYLES}
                    onClick={onClose}
                    aria-label="Fermer la modal"
                    type='button'
                >
                    <span style={{ fontWeight: "bolder", fontSize: "2rem", color: "gray" }}>×</span>
                </button>

                {showInventoryForm ? (
                    <InventoryForm
                        isOpen={true}
                        onClose={handleBackToSearch}
                        material={selectedMaterial}
                    />
                ) : (
                    <div className='container-fluid'>
                        <div className='row mt-2'>
                            <div className='col'>
                                <div className='card card-primary'>
                                    <div className='card-header'>
                                        <h3 className='card-title'>Chercher un matériel</h3>
                                    </div>

                                    <div className="nav nav-tabs mt-2">
                                        <button 
                                            className={`nav-link ${searchType === 'code' ? 'active' : ''}`} 
                                            onClick={() => {
                                                setSearchType('code');
                                                setMaterials([]);
                                                setEntityType(null);
                                                setEntityId(null)}}
                                            >Par code</button>
                                        <button 
                                            className={`nav-link ${searchType === 'entity' ? 'active' : ''}`} 
                                            onClick={() => {setSearchType('entity');
                                            setMaterials([]);
                                            setCodeImmobilisation("");}}
                                        >Par entité</button>
                                        <button 
                                            className={`nav-link ${searchType === 'scanner' ? 'active' : ''}`} 
                                            // onClick={()=>setOpenScanner(true)}
                                            onClick={() => {setSearchType('scanner');
                                                setMaterials([]);
                                                setCodeImmobilisation("");}}
                                        >Par QrCode</button>
                                    </div>

                                    {searchType === 'code' && (
                                        <div className='m-2'>
                                            <div className='align-item-center col-lg-10 col-md-10 col-12'>
                                                <label htmlFor="code_immobilisation">Code immobilisation</label>
                                                <div className="input-group">
                                                    <input
                                                        className='form-control p-2 border rounded'
                                                        value={code_immobilisation}
                                                        onChange={(e) => setCodeImmobilisation(e.target.value)}
                                                        type="text"
                                                        id='code_immobilisation'
                                                        name='code_immobilisation'
                                                        placeholder='Entrez le code'
                                                    />
                                                    <button
                                                        className="btn btn-primary"
                                                        onClick={handleCodeSearch}
                                                        disabled={!code_immobilisation.trim()}
                                                    >
                                                        Rechercher
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {searchType === 'entity' && (
                                        <div className='m-2'>
                                            <div className='row'>
                                                <div className="col-3">
                                                    <label htmlFor="entityType">Nature de l'entité</label>
                                                    <select
                                                        name="entityType"
                                                        className='form-select w-100'
                                                        id="entityType"
                                                        onChange={(e) => {
                                                            setEntityId('');
                                                            setEntityType(e.target.value);
                                                            setMaterials([]);
                                                        }}
                                                    >
                                                        <option value="" disabled selected>Nature</option>
                                                        {entityOptions.map((entity) => (
                                                            <option key={entity.key} value={entity.key}>{entity.label}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="col">
                                                    <label htmlFor="entityId">Instance de l'entité</label>
                                                    <Select
                                                        id='entityId'
                                                        name='entityId'
                                                        isDisabled={!entityType}
                                                        placeholder="L'entité correspondante"
                                                        noOptionsMessage={() => 'Aucun enregistrement disponible'}
                                                        options={entityOptionsFormatted}
                                                        value={entityOptionsFormatted.find(opt => opt.value === entityId) || null}
                                                        onChange={(selected) => setEntityId(selected?.value || "")}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {searchType === 'scanner' && ( 
                                            <div className="mt-2 ml-3">
                                                <button 
                                                    className="btn btn-primary mb-1"
                                                    onClick={() => setOpenScanner(!openScanner)}
                                                >
                                                    {openScanner ? 'Fermer le scanner' : 'Ouvrir le scanner'}
                                                </button>
                                                {openScanner && (
                                                    <ScanQrCode 
                                                        isOpen={openScanner} 
                                                        onFoundedMaterial={handleScan}
                                                    />
                                                )}
                                            </div>
                                        )}

                                    <div className="row m-2">
                                        <div className="col m-2 rounded border">
                                            <div className="row m-2">
                                                <input
                                                    type="text"
                                                    className='form-control'
                                                    name='searchItem'
                                                    value={searchItem}
                                                    onChange={(e) => setSearchItem(e.target.value)}
                                                    placeholder="Filtrer les résultats..."
                                                />
                                            </div>

                                            {loading ? (
                                                <div className="text-center p-4">
                                                    <div className="spinner-border text-primary" role="status">
                                                        <span className="visually-hidden">Chargement...</span>
                                                    </div>
                                                </div>
                                            ) : error ? (
                                                <div className="alert alert-danger">{error}</div>
                                            ) : (
                                                <>
                                                    <ListAllMaterial
                                                        selectedValue={selectedMaterial}
                                                        materials={filteredMaterials}
                                                        onSelect={handleSelectMaterial}
                                                    />

                                                    {filteredMaterials.length > 0 && (
                                                        <div className="pagination text-center mt-3">
                                                            {Array.from({ length: Math.ceil(filteredMaterials.length / itemsPerPage) }, (_, i) => (
                                                                <button
                                                                    key={i + 1}
                                                                    className={`btn btn-sm ${currentPage === i + 1 ? 'btn-primary' : 'btn-secondary'} mx-1`}
                                                                    onClick={() => setCurrentPage(i + 1)}
                                                                >
                                                                    {i + 1}
                                                                </button>
                                                            ))}
                                                        </div>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>,
        document.getElementById('portal')
    );
};

export default FindMaterial;
