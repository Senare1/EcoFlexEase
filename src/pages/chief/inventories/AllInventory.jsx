import React from 'react'
import Presentation from '../../../components/ui/Presentation'

const AllInventory = () => {
  return (
    <Presentation
    label="inventaires"
    route="inventories"
    routeKeys="inventories"
    routeAddElement="chief/add_inventory"
    columns={["Date de réalisation", "Statut du matériel","Etat du matériel","Type Occupant","Occupant","Date de début session","Date de fin session","Inventoriste","Observation"]}
    elementKeys={["inventory_date","material_status","material_state","occupantType","occupant","start_date_session", "end_date_session","inventor","observation"]}
    editUrl="/chief/edit_inventory"
    viewUrl="/chief/show_inventory"
  />
  )
}

export default AllInventory
