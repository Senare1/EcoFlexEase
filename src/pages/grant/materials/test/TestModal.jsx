import React, { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import api from '../../../../services/api';

const MySwal = withReactContent(Swal);

const beneficiaryTypes = [
    {key:"offices",label : "Bureau"},
    {key:"agencies",label : "Agence"},
    {key:"users",label : "Employé"},
    {key:"partitions",label : "Partition"},
]

const TestOfModal = () => {
    const [beneficiary_type, setBeneficiaryType] = useState('');
    const [beneficiary_id, setBeneficiaryId] = useState('');
    const [beneficiaryTypeOptions, setBeneficiaryTypeOptions] = useState([]);
    const [swalInstance, setSwalInstance] = useState(null); // Référence à la modal

    useEffect(() => {
        const fetchData = async () => {
            if (!beneficiary_type) return;
            try {
                const response = await api.get(`/${beneficiary_type}`);
                if (response.data.status) {
                    const options = response.data[beneficiary_type] || [];
                    setBeneficiaryTypeOptions(options);
                    setBeneficiaryId("");

                     if (swalInstance) {
                        swalInstance.update({
                            html: (
                                <div className='row'>
                                    <div className="col form-group">
                                        <label htmlFor="beneficiary_type">Beneficiary Type</label>
                                        <select
                                            className='form-control'
                                            id="swal-beneficiary_type"
                                            value={beneficiary_type}
                                            onChange={(e) => setBeneficiaryType(e.target.value)}
                                        >
                                            {beneficiaryTypes.map((option) => (
                                                <option key={option.key} value={option.key}>
                                                    {option.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col form-group">
                                        <label htmlFor="beneficiary_id">Beneficiary</label>
                                        <select
                                            className='form-control'
                                            id="swal-beneficiary_id"
                                            value={beneficiary_id}
                                            onChange={(e) => setBeneficiaryId(e.target.value)}
                                        >
                                            {options.map((option) => (
                                                <option key={option.id} value={option.id}>
                                                    {option.name || option.fullName || option.number}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            ),
                        });
                    }
                }
            } catch (error) {
                console.error("Erreur lors de la récupération des données :", error);
            }
        };
        fetchData();
    }, [beneficiary_type, swalInstance]); // Dépendance ajoutée

    const openFormModal = () => {
        const modal = MySwal.fire({
            title: <strong>Modal Title</strong>,
            html: (
                <div className='row'>
                    <div className="col form-group">
                        <label htmlFor="beneficiary_type">Beneficiary Type</label>
                        <select
                            className='form-control'
                            id="swal-beneficiary_type"
                            value={beneficiary_type}
                            onChange={(e) => setBeneficiaryType(e.target.value)}
                        >
                            {beneficiaryTypes.map((option) => (
                                <option key={option.key} value={option.key}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col form-group">
                        <label htmlFor="beneficiary_id">Beneficiary</label>
                        <select
                            className='form-control'
                            id="swal-beneficiary_id"
                            value={beneficiary_id}
                            onChange={(e) => setBeneficiaryId(e.target.value)}
                        >
                            {beneficiaryTypeOptions.map((option) => (
                                <option key={option.id} value={option.id}>
                                    {option.name || option.fullName || option.number}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            ),
            showCancelButton: true,
            confirmButtonText: 'Submit',
            cancelButtonText: 'Cancel',
            preConfirm: () => {
                if (!beneficiary_type || !beneficiary_id) {
                    Swal.showValidationMessage('Please select both fields');
                    return false;
                }
                return { beneficiaryType: beneficiary_type, beneficiaryId: beneficiary_id };
            },
        });

        setSwalInstance(modal); // Sauvegarder la référence de la modal
    };

    return (
        <div>
            <button onClick={openFormModal}>Open Modal</button>
            <div className="row">
                <div className="col-lg-12 col-md-12 col-sm-12">
                    <h3 className="card-title">Test Modal</h3>
                </div>
            </div>
        </div>
    );
};

export default TestOfModal
