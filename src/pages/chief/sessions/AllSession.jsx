import React from 'react';
import Presentation from '../../../components/ui/Presentation';

const AllSession = () => {
  return (

      <Presentation
        label="Session d'inventaire"
        route="inventory_sessions"
        routeKeys="inventory_sessions"
        routeAddElement="chief/add_inventory_session"
        columns={["Date d'ouverture", "Date de clôture","Nom de la session","Chef d'inventaire","Mission de la session"]}
        elementKeys={["start_date", "end_date","name","chief","goals"]}
        editUrl="/chief/edit_inventory_session"
        viewUrl="/chief/show_inventory_session"
      />
  )
}

export default AllSession;
