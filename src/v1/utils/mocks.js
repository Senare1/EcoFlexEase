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

export {genererVehicules};