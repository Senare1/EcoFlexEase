import React, { useEffect, useState } from 'react';
import Presentation from '../../../components/ui/Presentation';


const AllSubCategory = () => {

  return (
    <Presentation
    label="sous-catégories"
    route="sub_categories"
    routeKeys="sub_categories"
    routeAddElement="grant/add_sub_category"
    columns={["Date d'enregistrement", "Nom","Catégorie", "Description"]}
    elementKeys={["created_at", "name", "category","description"]}
    editUrl="/grant/edit_sub_category"
    viewUrl="/grant/show_sub_category"
    isResponsive={false}
/>
  );
};

export default AllSubCategory;
