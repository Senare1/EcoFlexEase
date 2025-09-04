import React, { useEffect, useState } from 'react';
import { pdf } from '@react-pdf/renderer';
import { Worker, Viewer } from '@react-pdf-viewer/core';
import { defaultLayoutPlugin } from '@react-pdf-viewer/default-layout';
import '@react-pdf-viewer/core/lib/styles/index.css';
import '@react-pdf-viewer/default-layout/lib/styles/index.css';

import SessionPDF from './SessionPDF';
import api from '../../../services/api';

const SessionReportPreview = ({ session }) => {
  const [sessionInventories, setSessionInventories] = useState([]);
  const [sessionObject, setSessionObject] = useState(null);
  const [pdfBlobUrl, setPdfBlobUrl] = useState('');

  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const response = await api.get(`/inventory_sessions/${session}`);
        if (response.data.status) {
          setSessionObject(response.data.inventory_session);
          setSessionInventories(response.data.inventories);
        }
      } catch (error) {
        console.error('Erreur lors de la récupération des données');
      }
    };

    fetchSession();
  }, [session]);

  useEffect(() => {
    const generatePdf = async () => {
      if (sessionObject) {
        const blob = await pdf(
          <SessionPDF session={sessionObject} inventories={sessionInventories} />
        ).toBlob();
        const blobUrl = URL.createObjectURL(blob);
        setPdfBlobUrl(blobUrl);
      }
    };

    generatePdf();
  }, [sessionObject, sessionInventories]);

  return (
    <div className='container-fluid w-100' style={{ height: '100vh' }}>

        {pdfBlobUrl && (
          <>
            <button
              onClick={() => {
                const link = document.createElement('a');
                link.href = pdfBlobUrl;
                link.download = `rapport_inventaire_${sessionObject?.name?.toLowerCase().replace(/\s+/g, "_") ?? 'session'}.pdf`;
                link.click();
              }}
              style={{
                margin: '10px',
                padding: '10px 15px',
                backgroundColor: '#4caf50',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
              }}
            >
              Télécharger
            </button>

            <Worker workerUrl={`https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js`}>
              <Viewer
                fileUrl={pdfBlobUrl}
                plugins={[defaultLayoutPluginInstance]}
              />
            </Worker>
          </>
        )}
    </div>
  );
};

export default SessionReportPreview;
