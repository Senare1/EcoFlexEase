import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
} from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 12,
    fontFamily: 'Helvetica',
    lineHeight: 1.4,
  },
  title: {
    fontSize: 20,
    marginBottom: 12,
    textAlign: 'center',
    fontWeight: 'bold',
    border: '1 solid #00B0F0',
    padding: 10,
  },
  section: { marginBottom: 12 },
  heading: {
    fontSize: 12,
    marginVertical: 6,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  image: {
    width: 100,
    height: 100,
    marginVertical: 10,
    alignSelf: 'center',
  },
  centeredText: {
    textAlign: 'center',
    marginVertical: 4,
  },
});

const stylesTable = StyleSheet.create({
  table: {
    display: 'table',
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    marginBottom: 10,
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableColHeader: {
    width: '16.66%',
    width: '16.66%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    backgroundColor: '#e0e0e0',
    padding: 4,
    fontWeight: 'bold',
    fontSize: 10,
  },
  tableColHeaderCover: {
    width: '33.33%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    backgroundColor: '#e0e0e0',
    padding: 4,
    fontWeight: 'bold',
    fontSize: 10,
  },
  tableCol: {
    width: '25%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 4,
    fontSize: 10,
  },
  tableColCover: {
    width: '33.33%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 4,
    fontSize: 10,
  },
  tableColInv: {
    width: '16.66%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    padding: 4,
    fontSize: 9,
  },
});

const dateActuelle = new Date();

const SessionPDF = ({ session, inventories }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Image src="/images/logo_ecobank.png" style={styles.image} />
      <Text style={styles.centeredText}>
        Le {dateActuelle.getDate()} {dateActuelle.toLocaleString('default', { month: 'long' })} {dateActuelle.getFullYear()}
      </Text>

      <Text style={styles.title}>Rapport de la {session.name}</Text>

      <Text style={styles.centeredText}>Informations générales</Text>
      <View style={stylesTable.table}>
        <View style={stylesTable.tableRow}>
          {/* <Text style={stylesTable.tableColHeaderCover}>Nom</Text> */}
          <Text style={stylesTable.tableColHeaderCover}>Début</Text>
          <Text style={stylesTable.tableColHeaderCover}>Fin</Text>
          <Text style={stylesTable.tableColHeaderCover}>Mission</Text>
        </View>
        <View style={stylesTable.tableRow}>
          {/* <Text style={stylesTable.tableColCover}>{session.name}</Text> */}
          <Text style={stylesTable.tableColCover}>{session.start_date}</Text>
          <Text style={stylesTable.tableColCover}>{session.end_date}</Text>
          <Text style={stylesTable.tableColCover}>{session.goals}</Text>
        </View>
      </View>

      <Text style={styles.centeredText}>Etats des matériels récensés</Text>
      <View style={stylesTable.table}>
        <View style={stylesTable.tableRow}>
          <Text style={stylesTable.tableColHeaderCover}>Bons</Text>
          <Text style={stylesTable.tableColHeaderCover}>Perdus</Text>
          <Text style={stylesTable.tableColHeaderCover}>Maintenance</Text>
          <Text style={stylesTable.tableColHeaderCover}>Absents</Text>
        </View>
        <View style={stylesTable.tableRow}>
          <Text style={stylesTable.tableColCover}>458</Text>
          <Text style={stylesTable.tableColCover}>85</Text>
          <Text style={stylesTable.tableColCover}>8</Text>
          <Text style={stylesTable.tableColCover}>6</Text>
        </View>
      </View>

      <Text style={styles.heading}>La banque panafricaine</Text>
    </Page>

    <Page size="A4" style={styles.page}>
      <Text style={styles.title}>Historique des inventaires</Text>

        <View style={stylesTable.table}>
          <View style={stylesTable.tableRow}>
            {/* <Text style={stylesTable.tableColHeader}>Session</Text> */}
            <Text style={stylesTable.tableColHeader}>Date</Text>
            <Text style={stylesTable.tableColHeader}>État</Text>
            <Text style={stylesTable.tableColHeader}>Statut</Text>
            <Text style={stylesTable.tableColHeader}>Désignation</Text>
            <Text style={stylesTable.tableColHeader}>Code</Text>
            <Text style={stylesTable.tableColHeader}>Observation</Text>
          </View>
          {inventories.length > 0 ? inventories.map((inv, i) => (
          <View style={stylesTable.tableRow}>
            {/* <Text style={stylesTable.tableColInv}>{inv.inventory_session_name}</Text> */}
            <Text style={stylesTable.tableColInv}>{inv.inventory_date}</Text>
            <Text style={stylesTable.tableColInv}>{inv.material_status}</Text>
            <Text style={stylesTable.tableColInv}>{inv.material_state}</Text>
            <Text style={stylesTable.tableColInv}>{inv.material_designation_name}</Text>
            <Text style={stylesTable.tableColInv}>{inv.code_immobilisation}</Text>
            <Text style={stylesTable.tableColInv}>{inv.observation}</Text>
          </View>
          )) : (
            <Text style={styles.centeredText}>Aucun inventaire enregistré.</Text>
          )}
        </View>

      <Text style={styles.heading}>La banque panafricaine</Text>
    </Page>
  </Document>
);

export default SessionPDF;
