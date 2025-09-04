import {
    Document,
    Page,
    Text,
    View,
    StyleSheet,
    Image,
    PDFViewer,
    PDFDownloadLink,
  } from '@react-pdf/renderer';
  
  // Styles PDF
  const styles = StyleSheet.create({
    page: { padding: 30, fontSize: 12, fontFamily: 'Helvetica' },
    title: { fontSize: 18, marginBottom: 10, textAlign: 'center' },
    section: { marginBottom: 12 },
    heading: { fontSize: 14, marginBottom: 5, textDecoration: 'underline' },
    item: { marginBottom: 5 },
    image: { width: 100, height: 100, marginVertical: 10, alignSelf: 'center' },
    tableHeader: { fontWeight: 'bold', marginTop: 5 },
    tableRow: { marginBottom: 2 },
  });
  
  const MaterialPDF = ({ material, grantings, inventories }) => (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Rapport du matériel</Text>
  
        <View style={styles.section}>
          <Text style={styles.heading}>Informations générales</Text>
          <Text style={styles.item}>Nom : {material.name}</Text>
          <Text style={styles.item}>Code : {material.code}</Text>
          <Text style={styles.item}>Catégorie : {material.category}</Text>
          <Text style={styles.item}>Date d’acquisition : {material.acquisition_date}</Text>
          {material.image && <Image src={material.image} style={styles.image} />}
        </View>
  
        <View style={styles.section}>
          <Text style={styles.heading}>Historique des octrois</Text>
          {grantings.length === 0 ? (
            <Text style={styles.item}>Aucun octroi enregistré.</Text>
          ) : (
            grantings.map((g, i) => (
              <View key={i} style={styles.tableRow}>
                <Text>Bénéficiaire : {g.beneficiary}</Text>
                <Text>Motif : {g.reason}</Text>
                <Text>Date : {g.date}</Text>
              </View>
            ))
          )}
        </View>
  
        <View style={styles.section}>
          <Text style={styles.heading}>Historique des inventaires</Text>
          {inventories.length === 0 ? (
            <Text style={styles.item}>Aucun inventaire enregistré.</Text>
          ) : (
            inventories.map((inv, i) => (
              <View key={i} style={styles.tableRow}>
                <Text>Session : {inv.session}</Text>
                <Text>État : {inv.status}</Text>
                <Text>Date : {inv.date}</Text>
              </View>
            ))
          )}
        </View>
      </Page>
    </Document>
  );
  