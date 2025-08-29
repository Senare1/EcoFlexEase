// VEHICULES CONSTANTS
// This file contains constants related to vehicles, including columns and element keys for different vehicle types.
const vehiculeAssureColumns = {
    columns : ['IMMATRICULATION', "MARQUE", "TYPE VEHICULE", "P.A.", "DATE ENTREE", "1ère MEC", 'GENRE', 'USAGE', 'TYPE MOTEUR', "N° MOTEUR", "N° CHASSIS"],
    elementKeys : ['NUMEIMMA', 'MARQVEHI', 'TYPEVEHI', 'PUISVEHI', 'DATEENTR', 'DATE_MEC', "GENRE", 'USAGE', 'TYPEMOTE', 'NUMEMOTE', 'NUMECHAS'],
    // hidden columns and keys
    hiddenColumns : ['CODE INTERMEDIAIRE', 'INTERMEDIAIRE', 'N° POLICE', 'NOM ASSURE', 'Code RISQUE'],
    hiddenElementKeys : ['CODEINTE', 'INTERMEDIAIRE', 'NUMEPOLI', 'nomassure', 'CODERISQ']
}

const vehiculeNonAssureColumns = {
    columns : ['IMMATRICULATION', "MARQUE", "MODÈLE", "GENRE", "TYPE VÉHICULE", "1ère MEC", "P.A.", "VALEUR VÉHICULE"],
    elementKeys : ['NUMEIMMA', 'MARQVEHI', "modele", "CODGENAU", 'TYPEVEHI', 'DATE_MEC', 'PUISVEHI', 'valeurvehicule'],
    // hidden columns and keys
    hiddenColumns :['TYPE MOTEUR','N° MOTEUR', 'N° CHASSIS', 'N° POLICE', 'NOM ASSURE', 'DATE D\'ACQUISITION', 'ENERGIE', 'EST ASSURE?', 'COULEUR'],
    hiddenElementKeys : ['TYPEMOTE', 'NUMEMOTE', 'NUMECHAS', 'NUMEPOLI', 'nomassure', 'dateacquisition', 'TYPEMOTE', 'estassure', 'couleur']
}

const vehiculeNonRenouveleColumns ={
  columns : ['IMMATRICULATION', "MARQUE", "TYPE VEHICULE", "P.A.", "DATE ENTREE", "1ère MEC", 'GENRE', 'USAGE', 'TYPE MOTEUR', 'N° MOTEUR', 'N° CHASSIS'],
  elementKeys : ['NUMEIMMA', 'MARQVEHI', 'TYPEVEHI', 'PUISVEHI', 'DATE_ENTREE', 'DATE_MEC', 'CODGENAU', 'CODUSAAU', 'TYPEMOTE', 'NUMEMOTE', 'NUMECHAS'],
  // hidden columns and keys
  hiddenColumns : ['CODE INTERMEDIAIRE', 'INTERMEDIAIRE', 'N° POLICE', 'NOM ASSURE', 'N° RISQUE'],
  hiddenElementKeys : ['CODEINTE', 'INTERMEDIAIRE', 'NUMEPOLI', 'nomassure', 'CODERISQ']
}


// AVENANTS CONSTANTS
// This file contains constants related to policy amendments, including columns and element keys for different types of amendments.
const AvenantsImpayeColumns = {
  columns : ['N° QUITTANCE', "N° POLICE", "N° AVENANT", "TYPE D'AVENANT", "DATE EFFET", "DATE ECHEANCE", 'DATE EMISSION', 'PRIME TTC', 'STATUT QUITTANCE'],
  elementKeys : ['nquittance', 'NUMEPOLI', 'NUMEAVEN', 'TYPE_AVENANT', 'DATEFFAV', 'DATECHAV', 'DATEAVEN', 'MONTANNU', 'statutquittance'],
  // hidden columns and keys
  hiddenColumns : ['DATE STATUT', 'ENCAISSEMENT', 'CODE INTERMEDIAIRE', 'INTERMEDIAIRE', 'N° ASSURE', 'NOM ASSURE'],
  hiddenElementKeys : ['datestatut', 'encaissement', 'CODEINTE', 'INTERMEDIAIRE', 'nassure', 'nomassure']
}

// DEMANDES CONSTANTS
// This file contains constants related to requests, including columns and element keys for different types of requests.
const DemandeEnCoursColumns = {
  columns : ['N° COURRIER', "TYPE COURRIER", "NATURE COURRIER", "N° POLICE", "N° SINISTRE", "IMMATRICULATION", 'OBJET', 'N° CHRONO', 'ENVOYEE PAR', 'STATUT COURRIER'],
  elementKeys : ['ncourrier', 'typecourrier', 'naturecourrier', 'NUMEPOLI', 'NUMESINI', 'NUMEIMMA', 'objet', 'nchrono', 'envoyepar', 'statutcourrier'],
  // no hidden columns and keys
}

// SINISTRES CONSTANTS
// This file contains constants related to claims, including columns and element keys for different types of claims.
const SinistreEnCoursColumns = {
  columns : ["N°SINISTRE", "DATE DE SURVENANCE", "DATE DE DECLARATION", "IMMATRICULATION", "CONDUCTEUR", "TOTAL REGLEMENT", "STATUT SINISTRE"],
  elementKeys : ['NUMESINI', 'DATESURV', 'DATEDECL', 'NUMEIMMA', 'NOM_COND', 'totalreglement', 'statutsinistre'],
  // hidden columns and keys
  hiddenColumns : ['DATE STATUT', 'N° POLICE', 'N° INTERMEDIAIRE', 'INTERMEDIAIRE', 'N° ASSURE', 'NOM ASSURE'],
  hiddenElementKeys : ['datestatut', 'NUMEPOLI', 'CODEINTE', 'INTERMEDIAIRE', 'nassure', 'nomassure']
}

const SinistreParVehiculeColumns = {
  columns : ["IMMATRICULATION", "N° ASSURE", "NOM ASSURE", "N° POLICE", "INTERMEDIAIRE", "NOMBRE DE SINISTRES", "TOTAL REGLEMENTS", "STATUT SINISTRE"],
  elementKeys : ['NUMEIMMA', 'nassure', 'nomassure', 'NUMEPOLI', 'INTERMEDIAIRE', 'nombresinistres', 'totalreglements', 'statutsinistre'],
  // hidden columns and keys
  hiddenColumns: ['N° SINISTRE', 'DATE DE SURVENANCE', 'DATE DE DECLARATION', 'CONDUCTEUR', 'DATE STATUT', 'MONTANT REGLEMENTS'],
  hiddenElementKeys: ['NUMESINI', 'DATESURV', 'DATEDECL', 'NOM_COND', 'datestatut', 'totalreglement']
}

const SinistreParConducteurColumns = {
  columns : ["CONDUCTEUR", "N° ASSURE", "NOM ASSURE", 'N° POLICE', "N° INTERMEDIAIRE", "INTERMEDIAIRE", "NOMBRE DE SINISTRES", "TOTAL REGLEMENT", "DATE STATUT"],
  elementKeys : ['NOM_COND', 'nassure', 'nomassure', 'NUMEPOLI', 'CODEINTE', 'INTERMEDIAIRE', 'nombresinistres', 'totalreglement', 'datestatut'], 
  // hidden columns and keys
  hiddenColumns: ['N° SINISTRE', 'DATE DE SURVENANCE', 'DATE DE DECLARATION', 'IMMATRICULATION', 'STATUT SINISTRE', 'MONTANT REGLEMENTS'],
  hiddenElementKeys: ['NUMESINI', 'DATESURV', 'DATEDECL', 'NUMEIMMA', 'statutsinistre', 'montantreglement']
}

const TransmissionCourrierColumns = {
  columns : ["N° COURRIER", "TYPE DE COURRIER", "NATURE COURRIER", "REFERENCE DE LA PIECE", "TYPE SINISTRE", "N° POLICE", 'N°SINISTRE', "N° DECLARATION", "EMETTEUR", "OBJET", "NATURE BENEFICIAIRE", "MONTANT", "PIECE JOINTE"],
  elementKeys : ['ncourrier', 'typecourrier', 'NATUSINI', 'referencepiece', 'typesinistre', 'NUMEPOLI', 'NUMESINI', 'ndeclaration', 'emetteur', 'objet', 'naturebeneficiaire', 'montant', 'piecejointe'],
  // no hidden columns and keys 

}

const DeclarationPageColumns = {
  columns: ['N°SINISTRE', "DATE DE SURVENANCE", "DATE DE DECLARATION", "IMMATRICULATION", "CONDUCTEUR", "TOTAL REGLEMENT", "STATUT SINISTRE"],
  elementKeys: ['NUMESINI', 'DATESURV', 'DATEDECL', 'NUMEIMMA', 'NOM_COND', 'TOTAL_REG', "CODGENAU"],
  // hidden columns and keys
  hiddenColumns : [''],
  hiddenElementKeys : ['']
}

const initialBrands = [
  'Peugeot', 'Renault', 'Citroën', 'Volkswagen', 'Toyota', 
  'Ford', 'Opel', 'BMW', 'Mercedes', 'Audi', 
  'Fiat', 'Nissan', 'Hyundai', 'Kia', 'Skoda',
  'Seat', 'Dacia', 'Volvo', 'Mazda', 'Suzuki',
  'Mini', 'Jeep', 'DS', 'Lexus', 'Porsche',
  'Jaguar', 'Land Rover', 'Alfa Romeo', 'Tesla', 'Honda'
];

const initialModels = {
  'Peugeot': ['108', '208', '2008', '301', '308', '3008', '5008', '508', 'Partner', 'Expert', 'Boxer'],
  'Renault': ['Twingo', 'Clio', 'Captur', 'Mégane', 'Scénic', 'Kadjar', 'Austral', 'Arkana', 'Zoe', 'Talisman', 'Espace', 'Kangoo', 'Trafic', 'Master'],
  'Citroën': ['C1', 'C3', 'C3 Aircross', 'C4', 'C4 Cactus', 'C5 Aircross', 'Berlingo', 'Jumpy', 'Spacetourer'],
  'Volkswagen': ['Polo', 'Golf', 'T-Roc', 'Tiguan', 'Touran', 'Passat', 'Arteon', 'ID.3', 'ID.4', 'ID.5', 'Caddy', 'Transporter', 'California'],
  'Toyota': ['Aygo', 'Yaris', 'Corolla', 'C-HR', 'RAV4', 'Prius', 'Camry', 'Supra', 'Land Cruiser', 'Proace'],
  'Ford': ['Fiesta', 'Focus', 'Puma', 'Kuga', 'Mustang Mach-E', 'S-Max', 'Galaxy', 'Tourneo', 'Ranger'],
  'Opel': ['Corsa', 'Astra', 'Mokka', 'Grandland', 'Crossland', 'Insignia', 'Combo', 'Movano'],
  'BMW': ['Série 1', 'Série 3', 'Série 5', 'X1', 'X3', 'X5', 'X7', 'i3', 'i4', 'iX'],
  'Mercedes': ['Classe A', 'Classe B', 'Classe C', 'Classe E', 'GLA', 'GLC', 'GLE', 'Classe S', 'EQE', 'EQS'],
  'Audi': ['A1', 'A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'Q2', 'Q3', 'Q5', 'Q7', 'Q8', 'e-tron'],
  'Fiat': ['500', 'Panda', 'Tipo', '500X', '500L', 'Ducato'],
  'Nissan': ['Micra', 'Leaf', 'Qashqai', 'X-Trail', 'Juke', 'Navara'],
  'Hyundai': ['i10', 'i20', 'i30', 'Kona', 'Tucson', 'Santa Fe', 'Bayon'],
  'Kia': ['Picanto', 'Rio', 'Ceed', 'XCeed', 'Niro', 'Sportage', 'Sorento', 'EV6'],
  'Skoda': ['Fabia', 'Scala', 'Octavia', 'Superb', 'Kamiq', 'Karoq', 'Kodiaq'],
  'Seat': ['Ibiza', 'Leon', 'Arona', 'Ateca', 'Tarraco'],
  'Dacia': ['Sandero', 'Logan', 'Duster', 'Jogger', 'Spring'],
  'Volvo': ['XC40', 'XC60', 'XC90', 'S60', 'S90', 'V60', 'V90', 'C40'],
  'Mazda': ['2', '3', 'CX-3', 'CX-30', 'CX-5', 'MX-5'],
  'Suzuki': ['Ignis', 'Swift', 'Vitara', 'S-Cross', 'Swace'],
  'Mini': ['Cooper 3p', 'Cooper 5p', 'Clubman', 'Countryman', 'Electric'],
  'Jeep': ['Renegade', 'Compass', 'Wrangler', 'Grand Cherokee'],
  'DS': ['DS 3', 'DS 4', 'DS 7', 'DS 9'],
  'Lexus': ['UX', 'NX', 'RX', 'ES', 'LS'],
  'Porsche': ['911', 'Taycan', 'Macan', 'Cayenne', 'Panamera'],
  'Jaguar': ['XE', 'XF', 'F-Pace', 'E-Pace', 'I-Pace'],
  'Land Rover': ['Defender', 'Discovery', 'Discovery Sport', 'Range Rover', 'Range Rover Sport', 'Range Rover Evoque'],
  'Alfa Romeo': ['Giulia', 'Stelvio', 'Tonale'],
  'Tesla': ['Model 3', 'Model S', 'Model X', 'Model Y'],
  'Honda': ['Jazz', 'Civic', 'HR-V', 'CR-V']
};


const branches = [
  { value: 'Auto', label: 'Automobile' },
  // { value: 'Habitation', label: 'Habitation' },
  // { value: 'Santé', label: 'Santé' },
  // { value: 'Vie', label: 'Vie' },
  // { value: 'Responsabilité Civile', label: 'Responsabilité Civile' },
  // { value: 'Multirisque Professionnelle', label: 'Multirisque Professionnelle' }
];

const userColumns = {
  columns:["Nom","Prenom","Ressource","Email","Code Assuré","Telephone"],
  elementKeys:["unom","uprenom","ressourceId","email","codeassure","phone"],
};
const ressourceColumns = {
  columns:["Code ressource","Nom","Ressource","Description","Crée le","Mis à jour le"],
  elementKeys:["rcode","nomressource","descriptionressource","createdAt","updatedAt"],
};

// Exporting all constants as a default object
export  {
  vehiculeAssureColumns,
  vehiculeNonAssureColumns,
  vehiculeNonRenouveleColumns,
  AvenantsImpayeColumns,
  DemandeEnCoursColumns,
  SinistreEnCoursColumns,
  SinistreParVehiculeColumns,
  SinistreParConducteurColumns,
  TransmissionCourrierColumns,
  DeclarationPageColumns,
  initialBrands,
  initialModels,
  branches,
  userColumns,
  ressourceColumns
}