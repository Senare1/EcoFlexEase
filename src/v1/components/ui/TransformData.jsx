import React from 'react'

const TransformData = () => {
    return genererVehicules(500).map(vehicule => ({
      // Données de base
      NUMEIMMA: vehicule?.NUMEIMMA,
      MARQVEHI: vehicule?.MARQVEHI,
      numvehicule: vehicule?.NUMEAVEN,
      TYPEVEHI: vehicule.TYPEVEHI,
      TYPEMOTE: vehicule.TYPEMOTE,
      NUMECHAS: vehicule.NUMECHAS,
      NUMEPOLI: vehicule.NUMEPOLI,
      NUMEMOTE: vehicule.NUMEMOTE,
      PUISVEHI: vehicule.PUISVEHI,
      DATEENTR: new Date(vehicule.DATEENTR || '').toLocaleDateString('fr-FR'),
      DATECHAV: new Date(vehicule.DATECHAV || '').toLocaleDateString('fr-FR'),
      DATEACQ: new Date(vehicule.DATEACQ || '').toLocaleDateString('fr-FR'),
      primettc: `${vehicule.MONACCAV} ${vehicule.CODEDEVI}`,
      _original: vehicule
    }));
  }, [vehiculeNonRenouveles]);
}

export default TransformData