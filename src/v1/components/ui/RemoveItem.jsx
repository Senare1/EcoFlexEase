import Swal from "sweetalert2";
import api from "../../services/api";

const RemoveItem = async (route, itemId) => {
  try {
    const result = await Swal.fire({
      title: "Êtes-vous sûr ?",
      text: "Vous ne pourrez pas annuler cette action !",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Oui, supprimer !",
      cancelButtonText: "Annuler",
    });

    if (result.isConfirmed) {
      const { data } = await api.get(`${route}/${itemId}`); // Changé de get à delete
      if (data.success) {
        await Swal.fire({
          title: "Supprimé !",
          text: data.message || "L'élément a été supprimé avec succès",
          icon: "success"
        });
        return true;
      } else {
        await Swal.fire({
          title: "Erreur",
          text: data.message || "Une erreur est survenue lors de la suppression",
          icon: "error"
        });
        return false;
      }
    }
    return false;
  } catch (error) {
    console.error("Erreur lors de la suppression :", error);
    await Swal.fire({
      title: "Erreur",
      text: error.response?.data?.message || "Une erreur inattendue est survenue",
      icon: "error"
    });
    return false;
  }
};

export default RemoveItem;