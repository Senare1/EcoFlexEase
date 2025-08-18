const redirectUser = (role) => {
  const roles = {
    administrateur: "/gesflo/home",
    assure: "/gesflo/home",
  };

  return roles[role.toLowerCase()] || "/";
};

export default redirectUser;