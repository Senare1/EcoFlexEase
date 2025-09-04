import React from 'react'
import Presentation from '../../../components/ui/Presentation'

const AllRole = () => {
  return (
<Presentation
  label="rôles"
  route="roles"
  routeKeys="roles"
  routeAddElement="admin/add_role"
  columns={["Date d'enregistrement", "Nom", "Description"]}
  elementKeys={["created_at", "name", "description"]}
  editUrl="/admin/edit_role"
  viewUrl="/admin/show_role"
  isResponsive={false}
/>
  )
}

export default AllRole