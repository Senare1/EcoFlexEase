import { create } from "zustand";
import api from "../../../services/api";

const useSessionStore = create((set) => ({
  resources: [],
  sub_resources: [],
  selected: null,
  
  // 🔹 Récupération des ressources et sous-catégories
  fetchResources: async () => {
    try {
      const { data } = await api.get("/inventory_sessions");
      set({ 
        resources: data.inventory_sessions, 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des sessions :", error);
    }
  },

  // 🔹 Création d'une ressource et MAJ immédiate
  createResource: async (newResource) => {
    try {
      await api.post("/inventory_sessions", newResource);
      await useSessionStore.getState().fetchResources(); // 🔥 Rafraîchir les données
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  // 🔹 Mise à jour d'une ressource et MAJ immédiate
  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`/inventory_sessions/${id}`, updatedResource);
      await useSessionStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  // 🔹 Suppression d'une ressource et MAJ immédiate
  deleteResource: async (id) => {
    try {
      await api.delete(`/inventory_sessions/${id}`);
      await useSessionStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useSessionStore;
