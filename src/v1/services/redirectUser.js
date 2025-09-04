const redirectUser = (role) => {
    switch (role.toLowerCase()) {
      case "administrateur":
        return "/admins/dash";
      case "employé":
        return "/employee/dash";
      case "responsable octroi":
        return "/grant/dash";
      case "inventoriste":
        return "/inventor/dash";
      case "chef inventoriste":
      case "chef d'inventaire":
        return "/chief/dash";
      default:
        return "/";
    }
  };

  const findUserSubRoute = (role) => {
    switch (role.toLowerCase()) {
      case "inventoriste":
        return "inventor";
      case "chef inventoriste":
      case "chef d'inventaire":
      case "chef inventaire":
        return "chief";
      default:
        return "";
    }
  };

export {redirectUser,findUserSubRoute}