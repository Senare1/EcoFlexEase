import Presentation from '../../../components/ui/Presentation';


const AllMotive = () => {
  return (
    <Presentation
      label="motifs"
      route="granting_motives"
      routeKeys="granting_motives"
      routeAddElement="grant/add_motive"
      columns={["Date d'enregistrement", "Nom", "Description"]}
      elementKeys={["created_at", "name","description"]}
      editUrl="/grant/edit_motive"
      viewUrl="/grant/show_motive"
      isResponsive={false}
    />
  )
}

export default AllMotive
