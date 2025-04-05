import React, { useEffect, useState } from 'react';
import api from '../../../services/api';
import ListAllMaterial from '../../../components/ui/ListAllMaterial';

const transLateType = (type_name) => {
    switch (type_name) {
        case "agencies":
            return "Agence"
        case "offices":
            return "Bureau"
        case "users":
            return "Employé"
        case "partitions":
            return "Département"
        default:
            break;
    }
}

const AddInven = () => {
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
    const [occupant_id,setOccupantId] = useState("");
    const [occupant_type,setOccupantType] = useState("");
    const [openfForm,setOpenForm] = useState(true)
    const [materialInfos,setMaterialInfos] = useState([]);
    const [occupant_name,setOccupantName] = useState("")
    const [occupant_name_type,setOccupantNameType] = useState("")


     // Pagination
     const [currentPage, setCurrentPage] = useState(1);
     const itemsPerPage = 5; // Nombre d'éléments par page

    // Filtrer les matériels affichés selon la recherche
    const filteredMaterials = materials.filter(material =>
        material?.code_immobilisation.toLowerCase().includes(searchItem.toLowerCase())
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

    useEffect(() => {
        const fetchAgencies = async () => {
            try {
                const response = await api.get("/agencies");
                if (response.data.status) {
                    setAgencyOptions(response.data.agencies || []);
                }
            } catch (error) {
                setError("Une erreur est survenue. Veuillez réessayer.");
            } finally {
                setLoading(false);
            }
        };
        fetchAgencies();
    }, []);

    useEffect(() => {
        if (!agency) return;
        const fetchData = async () => {
            try {
                const response = await api.get(`/agencies/${agency}`);
                if (response.data.status) {
                    setMaterials(response.data.materials || []);
                    setPartitionOptions(response.data.partitions || []);
                    setOccupantType("agencies");
                    setOccupantId(agency)
                    setOccupantName(response.data.agency.name)
                }
            } catch (error) {
                setError("Une erreur est survenue. Veuillez réessayer.");
            }
        };
        fetchData();
    }, [agency]);

    useEffect(() => {
        if (!partition) return;
        const fetchData = async () => {
            try {
                const response = await api.get(`/partitions/${partition}`);
                if (response.data.status) {
                    setMaterials(response.data.materials || []);
                    setOfficeOptions(response.data.offices || []);
                    setOccupantType("partitions");
                    setOccupantId(partition)
                    setOccupantName(response.data.partition.name)
                }
            } catch (error) {
                setError("Une erreur est survenue. Veuillez réessayer.");
            }
        };
        fetchData();
    }, [partition]);

    useEffect(() => {
        if (!office) return;
        const fetchData = async () => {
            try {
                const response = await api.get(`/offices/${office}`);
                if (response.data.status) {
                    setMaterials(response.data.materials || []);
                    setUsersOptions(response.data.users || []);
                    setOccupantType("offices");
                    setOccupantId(office)
                    setOccupantName(response.data.office.number)
                }
            } catch (error) {
                setError("Une erreur est survenue. Veuillez réessayer.");
            }
        };
        fetchData();
    }, [office]);

    useEffect(() => {
        if (!employee) return;
        const fetchData = async () => {
            try {
                const response = await api.get(`/users/${employee}`);
                if (response.data.status) {
                    setMaterials(response.data.materials || []);
                    setOccupantType("users");
                    setOccupantId(employee)
                    setOccupantName(response.data.user.fullName)
                }
            } catch (error) {
                setError("Une erreur est survenue. Veuillez réessayer.");
            }
        };
        fetchData();
    }, [employee]);

    return (
            <section className="content">
                {openfForm ? (
            <div className="container-fluid">
                <div className="row mt-4">
                    <div className="col">
                        <div className="card card-primary">
                            <div className="card-header">
                                <h3 className="card-title">Inventaire de matériel</h3>
                            </div>
                            <div className="row m-2">
                                <div className="col-3 m-2 rounded border">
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
                                                )) : <option disabled>Aucune donnée disponible</option>}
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
                                                )) : <option disabled>Aucune donnée disponible</option>}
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
                                                )) : <option disabled>Aucune donnée disponible</option>}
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
                                                )) : <option disabled>Aucune donnée disponible</option>}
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
                        </div>
                    </div>
                </div>
            </div>):(
                <>
                {/* <AddInventoryWithoutQrCode occupant_name_type={transLateType(occupant_type)} occupant_name={occupant_name} material_id={material} occupant_id={occupant_id} occupant_type={occupant_type}/> */}
                </>
)}
        </section>
    );
};

export default AddInven;
