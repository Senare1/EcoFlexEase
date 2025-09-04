import React from 'react';
import { PDFViewer, PDFDownloadLink } from '@react-pdf/renderer';
import MaterialPDF from './MaterialReport'; // (le composant ci-dessus)

const MaterialReportPreview = ({ material, grantings, inventories }) => {
  return (
    <div>
      <h2>Prévisualisation du rapport</h2>

      <PDFViewer style={{ width: '100%', height: '90vh' }}>
        <MaterialPDF
          material={material}
          grantings={grantings}
          inventories={inventories}
        />
      </PDFViewer>

      <div style={{ marginTop: 20 }}>
        <PDFDownloadLink
          document={
            <MaterialPDF
              material={material}
              grantings={grantings}
              inventories={inventories}
            />
          }
          fileName={`rapport-${material.code}.pdf`}
        >
          {({ loading }) => (
            <button disabled={loading}>
              {loading ? 'Préparation...' : '📄 Télécharger le rapport PDF'}
            </button>
          )}
        </PDFDownloadLink>
      </div>
    </div>
  );
};

export default MaterialReportPreview;
