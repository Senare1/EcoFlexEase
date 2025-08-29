function genererVehicules(n) {
  // Données aléatoires préconfigurées
  const marques = ["PEUGEOT", "RENAULT", "TOYOTA", "VOLKSWAGEN", "MERCEDES", "BMW", "AUDI"];
  const types = ["BERLINE", "SUV", "BREAK", "CITADINE", "COUPE", "UTILITAIRE"];
  const usages = ["TOURISME", "COMMERCIAL", "PROFESSIONNEL", "LOCATION"];
  const energies = ["ESSENCE", "DIESEL", "HYBRIDE", "ELECTRIQUE"];
  const proprietaires = ["PARTICULIER", "ENTREPRISE", "LOCATION", "ADMINISTRATION"];

  const result = [];
  
  for (let i = 0; i < n; i++) {
    // Génération plaque d'immatriculation aléatoire (format AA-123-BB)
    const lettres = () => String.fromCharCode(65 + Math.floor(Math.random() * 26));
    const numPlaque = `${lettres()}${lettres()}-${Math.floor(100 + Math.random() * 900)}-${lettres()}${lettres()}`;
    
    // Dates aléatoires (entrée entre 2015 et maintenant, mise en circule 1-3 ans avant)
    const dateEntree = new Date();
    dateEntree.setFullYear(2020 + Math.floor(Math.random() * 4));
    const dateMEC = new Date(dateEntree);
    dateMEC.setFullYear(dateEntree.getFullYear() - (1 + Math.floor(Math.random() * 3)));
    
    // Construction de l'objet véhicule
    result.push({
      "NUMEIMMA": numPlaque,
      "MARQVEHI": marques[Math.floor(Math.random() * marques.length)],
      "TYPEVEHI": types[Math.floor(Math.random() * types.length)],
      "PUISVEHI": `${3 + Math.floor(Math.random() * 10)} CV`,
      "DATE_ENTREE": dateEntree.toISOString().split('T')[0],
      "DATE_MEC": dateMEC.toISOString().split('T')[0],
      "CODGENAU": proprietaires[Math.floor(Math.random() * proprietaires.length)],
      "CODUSAAU": usages[Math.floor(Math.random() * usages.length)],
      "TYPEMOTE": energies[Math.floor(Math.random() * energies.length)],
      "NUMEMOTE": `M${Math.floor(10000000 + Math.random() * 90000000)}`,
      "NUMECHAS": `CH${Math.floor(10000000 + Math.random() * 90000000)}`
    });
  }
  
  return result;
}

const genererUsers = (n) => {
  const noms = ["SAKANDE", "KABRE", "KABORE", "NIKIEMA", "OUEDRAOGO"];
  const prenoms = ["MOUSSA", "SALIF", "MIKAEL", "FIDEL", "RABI"];
  const domaines = ["gmail.com", "yahoo.fr", "hotmail.com", "outlook.com"];
  const ressourceIds = ["ASSURE", "INTERMEDIAIRE", "COURTIER"];
  
  const result = [];
  
  // Fonctions utilitaires
  const getRandomElement = (array) => array[Math.floor(Math.random() * array.length)];
  const genererEmail = (prenom, nom) => {
    const prefixe = `${prenom.toLowerCase()}.${nom.toLowerCase()}`;
    const domaine = getRandomElement(domaines);
    return `${prefixe}@${domaine}`;
  };
  const genererTelephone = () => {
    const prefixe = "77" + Math.floor(Math.random() * 10);
    const suffixe = Math.random().toString().substring(2, 9);
    return `${prefixe}${suffixe}`.substring(0, 9);
  };
  const genererCodeAssure = () => {
    return "ASS" + Math.random().toString(36).substring(2, 10).toUpperCase();
  };

  for (let i = 0; i < n; i++) {
    const nom = getRandomElement(noms);
    const prenom = getRandomElement(prenoms);
    
    result.push({
      unom: nom,
      uprenom: prenom,
      ressourceId: getRandomElement(ressourceIds),
      email: genererEmail(prenom, nom),
      phone: genererTelephone(),
      codeassure: genererCodeAssure(),
      id: i + 1 // Ajout d'un identifiant unique
    });
  }

  return result;
};

export {genererVehicules,genererUsers};