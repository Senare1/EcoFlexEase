import { Html5QrcodeScanner } from 'html5-qrcode';
import React, { useEffect, useState } from 'react'
import InventoryForm from './InventoryForm';
import './../../../assets/css/scan_reader.css'

const WithQrCode = () => {
    const [scanResult, setScanResult] = useState(null);
    const [error,setError] = useState("")

    useEffect(() => {
        const scanner = new Html5QrcodeScanner(
            "reader",
            { 
                fps: 10, 
                qrbox:{width: 250,height:250} ,
                aspectRatio:1
            }
        );

        scanner.render(
            (decodedText) => {
                setScanResult(decodedText);
                scanner.clear();
            },
            (error) => {
                console.log(error);
                setError('Nous avons rencontré une erreur los du scan.Veillez réessayer.')
            }
        );
        return () => scanner.clear(); 
    }, []);

    return (
        <div className='mx-auto'>
            <h2 className='text-center'>Scanner un QR Code</h2>
            {!scanResult ? (<div id="reader" className="row"></div>) :
            (<InventoryForm material_id={scanResult}/>)}
        </div>
    );
};

export default WithQrCode
