import React, { useEffect, useState } from 'react';
import Presentation from '../../../components/ui/Presentation';


const AllCategory = () => {
  return (
      <Presentation
          label="catégories"
          route="categories"
          routeKeys="categories"
          routeAddElement="grant/add_category"
          columns={["Date d'enregistrement", "Nom", "Description"]}
          elementKeys={["created_at", "name", "description"]}
          editUrl="/grant/edit_category"
          viewUrl="/grant/show_category"
          isResponsive={false}
      />


  );
};

export default AllCategory;

