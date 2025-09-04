import Presentation from '../../../components/ui/Presentation';


const AllMaterialModel = () => {

  return (
    <Presentation
        label="modèles de matériels"
        route="material_models"
        routeKeys="material_models"
        routeAddElement="grant/add_material_model"
        columns={["Date d'enregistrement", "Nom", "Sous-categorie","Description"]}
        elementKeys={["created_at", "name","sub_category", "description"]}
        editUrl="/grant/edit_material_model"
        viewUrl="/grant/show_material_model"
        isResponsive={false}
    />
  );
};

export default AllMaterialModel;
