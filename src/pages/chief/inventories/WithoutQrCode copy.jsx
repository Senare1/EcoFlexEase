import React, { useEffect, useState } from 'react';
import api from '../../../services/api';
import ListAllMaterial from '../../../components/ui/ListAllMaterial';
import InventoryForm from './InventoryForm';
import { Link } from 'react-router-dom';


const WithoutQrCode = () => {
    const [agencyOptions, setAgencyOptions] = useState([]);
    const [partitionOptions, setPartitionOptions] = useState([]);
    const [officeOptions, setOfficeOptions] = useState([]);
    const [usersOptions, setUsersOptions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [agency, setAgency] = useState("");
    const [partition, setPartition] = useState("");
    const [office, setOffice] = useState("");
    const [employee, setEmployee] = useState("");
    const [materials, setMaterials] = useState([]);
    const [material, setMaterial] = useState("");
    const [searchItem,setSearchItem] = useState("");
    const [openfForm,setOpenForm] = useState(true)


    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5; // Nombre d'éléments par page

    // Filtrer les matériels affichés selon la recherche
    const filteredMaterials = materials.filter(material =>
        material?.localisation.toLowerCase().includes(searchItem.toLowerCase())
    );

    // Calculer les index pour la pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentMaterials = filteredMaterials.slice(indexOfFirstItem, indexOfLastItem);

    // Changer de page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const handleMaterial = (e) => {
        setMaterial(e.target.value);
        setTimeout(()=>{
            setOpenForm(false)
        },[200])
    };
    
//Tous les agences, départements,bureaux,employés de l'inventoriste ou du chief d'inventoriste
    useEffect(() => {
        const fetchAgencies = async () => {
            try {
                const response = await api.get("commons/getInventoryOptions");
                
                if (response.data.status) {
                    setAgencyOptions(response.data.agencies || []);
                    setPartitionOptions(response.data.partitions || []);
                    setOfficeOptions(response.data.offices || []);
                    setUsersOptions(response.data.users || []);
                }
            } catch (error) {
                setError("Une erreur est survenue. Veuillez réessayer.");
            } finally {
                setLoading(false);
            }
        };
        fetchAgencies();
    }, []);

//Tous les matériels de l'agence selectionnée
    useEffect(() => {
        if (!agency) return;
        const fetchData = async () => {
            try {
                const response = await api.get(`/agencies/${agency}`);
                if (response.data.status) {
                    setMaterials(response.data.materials || []);
                }
            } catch (error) {
                setError("Une erreur est survenue. Veuillez réessayer.");
            }
        };
        fetchData();
    }, [agency]);


    //Tous les matériels du département (partition) selectionné
    useEffect(() => {
        if (!partition) return;
        const fetchData = async () => {
            try {
                const response = await api.get(`/partitions/${partition}`);
                if (response.data.status) {
                    setMaterials(response.data.materials || []);
                }
            } catch (error) {
                setError("Une erreur est survenue. Veuillez réessayer.");
            }
        };
        fetchData();
    }, [partition]);

    //Tous les matériels du bureau selectionné
    useEffect(() => {
        if (!office) return;
        const fetchData = async () => {
            try {
                const response = await api.get(`/offices/${office}`);
                if (response.data.status) {
                    setMaterials(response.data.materials || []);
                }
            } catch (error) {
                setError("Une erreur est survenue. Veuillez réessayer.");
            }
        };
        fetchData();
    }, [office]);

    //Tous les matériels de l'employé selectionné
    useEffect(() => {
        if (!employee) return;
        const fetchData = async () => {
            try {
                const response = await api.get(`/users/${employee}`);
                if (response.data.status) {
                    setMaterials(response.data.materials || []);
                }
            } catch (error) {
                setError("Une erreur est survenue. Veuillez réessayer.");
            }
        };
        fetchData();
    }, [employee]);

    return (
        <div className="row m-2">
            <div className="col-lg-3 col-md-12 m-2 rounded border">
                <p>
                    <label htmlFor="agency">Agence</label>
                    <select 
                        name="agency"
                        value={agency}
                        onChange={(e) => setAgency(e.target.value)} 
                        id="agency" 
                        className='form-control'
                    >
                        <option value="" disabled>Choisissez l'agence</option>
                        {agencyOptions.length > 0 ? 
                            agencyOptions.map((agency) => (
                                <option key={agency.id} value={agency.id}>{agency.name}</option>
                            )) : <option disabled>Aucune agence disponible</option>}
                    </select>
                </p>
                <p>
                    <label htmlFor="partition">Département</label>
                    <select 
                        name="partition"
                        value={partition}
                        onChange={(e) => setPartition(e.target.value)} 
                        id="partition" 
                        className='form-control'
                    >
                        <option value="" disabled>Choisissez le département</option>
                        {partitionOptions.length > 0 ? 
                            partitionOptions.map((partition) => (
                                <option key={partition.id} value={partition.id}>{partition.name}</option>
                            )) : <option disabled>Aucun département disponible</option>}
                    </select>
                </p>
                <p>
                    <label htmlFor="office">Bureau</label>
                    <select 
                        name="office"
                        value={office}
                        onChange={(e) => setOffice(e.target.value)} 
                        id="office" 
                        className='form-control'
                    >
                        <option value="" disabled>Choisissez le département</option>
                        {officeOptions.length > 0 ? 
                            officeOptions.map((office) => (
                                <option key={office.id} value={office.id}>{office.number}</option>
                            )) : <option disabled>Aucun bureau disponible</option>}
                    </select>
                </p>
                <p>
                    <label htmlFor="user">Employé</label>
                    <select 
                        name="user"
                        value={employee}
                        onChange={(e) => setEmployee(e.target.value)} 
                        id="user" 
                        className='form-control'
                    >
                        <option value="" disabled>Choisissez l'employé</option>
                        {usersOptions.length > 0 ? 
                            usersOptions.map((user) => (
                                <option key={user.id} value={user.id}>{user.fullName}</option>
                            )) : <option disabled>Aucun employé disponible</option>}
                    </select>
                </p>
            </div>
            <div className="col m-2 rounded border">
                <div className="row m-2">
                    <input 
                        type="text"
                        className='form-control'
                        name='searchItem'
                        value={searchItem}
                        onChange={(e)=>setSearchItem(e.target.value)} 
                    />
                </div>
                <ListAllMaterial 
                    occupant_name 
                    selectedValue={material} 
                    materials={currentMaterials} 
                    onSelect={handleMaterial} 
                />
                <div className="pagination mt-3">
                    {Array.from({ length: Math.ceil(filteredMaterials.length / itemsPerPage) }, (_, i) => (
                        <button 
                            key={i + 1} 
                            onClick={() => paginate(i + 1)} 
                            className={`btn btn-sm ${currentPage === i + 1 ? 'btn-primary' : 'btn-secondary'} mx-1`}
                        >
                            {i + 1}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WithoutQrCode;
