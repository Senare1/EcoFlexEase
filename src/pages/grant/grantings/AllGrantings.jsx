import Presentation from '../../../components/ui/Presentation';


const AllGrantings = () => {
  return (
    <Presentation
      label="Octrois"
      route="grantings"
      routeKeys="grantings"
      routeAddElement="grant/add_granting"
      columns={["Date d'octroi", "Date de fin d'utilisation", "Matériel","Type de beneficiaire","Beneficiaire","Motif"]}
      elementKeys={["granting_date", "expire_date","material","beneficiaryType","beneficiary" ,"granting_motive"]}
      editUrl="/grant/edit_granting"
      viewUrl="/grant/show_granting"
    />
  )
}

export default AllGrantings
