import { create } from "zustand";
import api from "../../../services/api";

const useMaterialModelStore = create((set) => ({
  resources: [],
  sub_resources: [],
  selected: null,
  
  fetchResources: async () => {
    try {
      const { data } = await api.get("/material_models");
      set({ 
        resources: data.material_models, 
        sub_resources: data.sub_material_models 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des catégories :", error);
    }
  },

  createResource: async (newResource) => {
    try {
      await api.post("/material_models", newResource);
      await useMaterialModelStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`/material_models/${id}`, updatedResource);
      await useMaterialModelStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  deleteResource: async (id) => {
    try {
      await api.delete(`/material_models/${id}`);
      await useMaterialModelStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useMaterialModelStore;
