const redirectUser = (role) => {
  const roles = {
    administrateur: "/admin/dash",
    assure: "/assures/dash",
  };

  return roles[role.toLowerCase()] || "/";
};

export default redirectUser;