import { create } from "zustand";
import api from "../../services/api";

const useAffiliateStore = create((set) => ({
  resources: [],
  sub_resources: [],
  selected: null,
  
  // 🔹 Récupération des ressources et sous-catégories
  fetchResources: async () => {
    try {
      const { data } = await api.get("/affiliates");
      set({ 
        resources: data.affiliates, 
        sub_resources: data.sub_affiliates 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des catégories :", error);
    }
  },

  // 🔹 Création d'une ressource et MAJ immédiate
  createResource: async (newResource) => {
    try {
      await api.post("/affiliates", newResource);
      await useAffiliateStore.getState().fetchResources(); // 🔥 Rafraîchir les données
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  // 🔹 Mise à jour d'une ressource et MAJ immédiate
  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`/affiliates/${id}`, updatedResource);
      await useAffiliateStore.getState().fetchResources(); // 🔥 Rafraîchir les données
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  // 🔹 Suppression d'une ressource et MAJ immédiate
  deleteResource: async (id) => {
    try {
      await api.delete(`/affiliates/${id}`);
      await useAffiliateStore.getState().fetchResources(); // 🔥 Rafraîchir les données
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useAffiliateStore;
