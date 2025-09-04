import React from 'react'
import Presentation from '../../../components/ui/Presentation'



const AllMaterial = () => {
  return (
    <Presentation
        label="matériels"
        route="materials"
        routeKeys="materials"
        routeAddElement="grant/add_material"
        columns={["Date d'enregistrement", "Désignation", "Statut","Etat","Date acquisition","Valeur acquisition",'Code immobilisation',"Modèle","Localisation du matériel"]}
        elementKeys={["created_at", "designation_name", "status","state","acquiry_date","acquiry_value","code_immobilisation","materialModel","localisation"]}
        editUrl="/grant/edit_material"
        viewUrl="/grant/show_material"
    />

  )
}

export default AllMaterial
