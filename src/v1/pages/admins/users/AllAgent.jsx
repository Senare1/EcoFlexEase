import React from "react";
import Presentation from "../../../components/ui/Presentation";


const AllAgent = () => {

  return (
      <Presentation
        label="agents"
        route="users"
        routeKeys="users"
        routeAddElement="admin/add_user"
        columns={[
          "Matricule",
          'Nom complet',
          'Email', 
          'Role'
        ]}
        elementKeys={[
          'registerNumber', 
          'fullName', 
          'email',
          'role'
        ]}
        editUrl="/admin/edit_user"
        viewUrl="/admin/show_user"
        isResponsive={false}
      />
  );
};

export default AllAgent;
