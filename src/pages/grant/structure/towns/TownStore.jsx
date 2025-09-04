import { create } from "zustand";
import api from "../../../../services/api";

const useTownStore = create((set) => ({
  resources: [],
  sub_resources: [],
  selected: null,
  
  // 🔹 Récupération des ressources et sous-catégories
  fetchResources: async () => {
    try {
      const { data } = await api.get("/towns");
      set({ 
        resources: data.towns, 
        sub_resources: data.subTowns 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des catégories :", error);
    }
  },

  // 🔹 Création d'une ressource et MAJ immédiate
  createResource: async (newResource) => {
    try {
      await api.post("/towns", newResource);
      await useTownStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  // 🔹 Mise à jour d'une ressource et MAJ immédiate
  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`towns/${id}`, updatedResource);
      await useTownStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  // 🔹 Suppression d'une ressource et MAJ immédiate
  deleteResource: async (id) => {
    try {
      await api.delete(`towns/${id}`);
      await useTownStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useTownStore;
