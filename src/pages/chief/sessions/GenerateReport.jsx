import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import SessionReportPreview from '../reports/SessionReportPreview';

const GenerateReport = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [reportId, setReportId] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const id = location.state?.report_id;

        if (!id) {
            setError("ID de la session introuvable. Veuillez réessayer.");
            setLoading(false);
        } else {
            setReportId(id);
            setLoading(false);
        }
    }, [location.state]);

    if (loading) {
        return <p>Chargement...</p>;
    }

    if (error) {
        return (
            <div className='text-center text-danger'>
                <p>{error}</p>
                <button onClick={() => navigate(-1)} className='btn btn-secondary'>
                    Retour
                </button>
            </div>
        );
    }

    return <SessionReportPreview session={reportId} />;
};

export default GenerateReport;
