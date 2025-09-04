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
      const response = await api.delete(`${route}/${itemId}`);
      if (response.data.status) {
        await Swal.fire("Supprimé !", response.data.message, "Succès");
        return true;
      } else {
        await Swal.fire("Erreur", "Une erreur est survenue.", "error");
      }
    }
  } catch (error) {
    console.error("Erreur lors de la suppression :", error);
    await Swal.fire("Erreur", "Une erreur est survenue.", error);
  }
  return false;
};

export default RemoveItem;
