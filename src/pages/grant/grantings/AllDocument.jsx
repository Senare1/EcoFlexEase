import Presentation from '../../../components/ui/Presentation';


const AllDocument = () => {
  return (
    <Presentation
      label="Documents"
      route="documents"
      routeKeys="documents"
      routeAddElement="grant/add_document"
      columns={["Date d'enregistrement", "Titre", "Type de fichier","chemin","Motif"]}
      elementKeys={["created_at", "title","type","path" ,"motive"]}
      editUrl="/grant/edit_document"
      viewUrl="/grant/show_document"
      isResponsive={false}
    />
  )
}

export default AllDocument
