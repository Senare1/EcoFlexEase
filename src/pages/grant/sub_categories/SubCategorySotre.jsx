import { create } from "zustand";
import api from "../../../services/api";

const useSubCategoryStore = create((set) => ({
  resources: [],
  sub_resources: [],
  selected: null,
  
  fetchResources: async () => {
    try {
      const { data } = await api.get("/sub_categories");
      set({ 
        resources: data.sub_categories, 
        sub_resources: data.sub_sub_categories 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des sous-catégories :", error);
    }
  },

  createResource: async (newResource) => {
    try {
      await api.post("/sub_categories", newResource);
      await useSubCategoryStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`/sub_categories/${id}`, updatedResource);
      await useSubCategoryStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  deleteResource: async (id) => {
    try {
      await api.delete(`/sub_categories/${id}`);
      await useSubCategoryStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la suppression :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useSubCategoryStore;
