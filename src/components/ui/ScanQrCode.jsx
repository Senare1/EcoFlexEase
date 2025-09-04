// import React, { useEffect, useState, useRef } from 'react';
// import api from '../../services/api';
// import { Html5QrcodeScanner } from 'html5-qrcode';

// const ScanQrCode = ({ isOpen, onFoundedMaterial }) => {
//     const [scanResult, setScanResult] = useState(null);
//     const [error, setError] = useState(null);
//     const scannerRef = useRef(null);

//     // Rechercher le matériel correspondant à l'id trouvé
//     useEffect(() => {
//         if (!scanResult) return;
        
//         const fetchMaterial = async () => {
//             try {
//                 const response = await api.get(`/materials/${scanResult}`);
//                 if (response.data.status && onFoundedMaterial) {
//                     onFoundedMaterial(response.data.material);
//                 }
//             } catch (err) {
//                 console.error("Erreur lors de la récupération du matériel:", err);
//                 setError('Impossible de récupérer les informations du matériel.');
//             }
//         };
        
//         fetchMaterial();
//     }, [scanResult, onFoundedMaterial]);

//     // Gestion du scanner QR code
//     useEffect(() => {
//         if (!isOpen) return;

//         const scanner = new Html5QrcodeScanner(
//             "reader",
//             {
//                 fps: 10,
//                 qrbox: { width: 250, height: 250 },
//                 aspectRatio: 1
//             },
//             false // verbose = false pour moins de logs
//         );

//         scannerRef.current = scanner;

//         const successCallback = (decodedText) => {
//             setScanResult(decodedText);
//             scanner.clear();
//         };

//         const errorCallback = (err) => {
//             console.error("Erreur de scan:", err);
//             setError('Erreur lors du scan. Veuillez réessayer.');
//         };

//         scanner.render(successCallback, errorCallback);

//         return () => {
//             if (scannerRef.current) {
//                 scannerRef.current.clear().catch(error => {
//                     console.error("Erreur lors du nettoyage du scanner:", error);
//                 });
//             }
//         };
//     }, [isOpen]);

//     if (!isOpen) return null;

//     return (
//         <div className="mx-auto p-1 max-w-md">
//             <h2 className="text-center text-secondary mb-1">Scanner le QR Code</h2>
//             {error && (
//                 <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-1">
//                     {error}
//                 </div>
//             )}
//             <div id="reader" className="border rounded-lg overflow-hidden"></div>
//             {scanResult && (
//                 <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
//                     Code scanné: {scanResult}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default ScanQrCode;

import React, { useEffect, useState, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';

const ScanQrCode = ({ isOpen, onFoundedMaterial }) => {
    const [error, setError] = useState(null);
    const scannerRef = useRef(null);
    const scannerContainerRef = useRef(null);

    useEffect(() => {
        if (!isOpen) {
            // Nettoyer le scanner quand il n'est pas ouvert
            if (scannerRef.current) {
                scannerRef.current.clear().catch(err => {
                    console.log("Erreur lors du nettoyage:", err);
                });
                scannerRef.current = null;
            }
            return;
        }

        // Vérifier que le scanner n'existe pas déjà
        if (scannerRef.current) return;

        const scanner = new Html5QrcodeScanner(
            "reader",
            {
                fps: 10,
                qrbox: { width: 250, height: 250 },
                aspectRatio: 1,
                disableFlip: true // Améliore la détection
            },
            false // verbose = false
        );

        scannerRef.current = scanner;

        const successCallback = (decodedText) => {
            console.log("Code scanné:", decodedText);
            if (onFoundedMaterial) {
                onFoundedMaterial(decodedText);
            }
            scanner.clear().then(() => {
                scannerRef.current = null;
            });
        };

        const errorCallback = (err) => {
            if (err !== 'QR code parse error, error = NotFoundException: No MultiFormat Readers were able to detect the code.') {
                console.error("Erreur de scan:", err);
                setError('Erreur lors du scan. Veuillez réessayer.');
            }
        };

        scanner.render(successCallback, errorCallback);

        return () => {
            if (scannerRef.current) {
                scannerRef.current.clear().catch(error => {
                    console.error("Erreur lors du nettoyage:", error);
                });
                scannerRef.current = null;
            }
        };
    }, [isOpen, onFoundedMaterial]);

    if (!isOpen) return null;

    return (
        <div ref={scannerContainerRef} className="mx-auto p-4 max-w-md">
            <h2 className="text-center text-xl font-semibold mb-4">Scanner le QR Code</h2>
            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}
            <div id="reader" className="border rounded-lg overflow-hidden"></div>
        </div>
    );
};

export default ScanQrCode;