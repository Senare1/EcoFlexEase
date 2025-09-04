import { create } from "zustand";
import api from "../../../services/api";

const useMaterialStore = create((set) => ({
  resources: [],
  sub_resources: [],
  selected: null,
  
  fetchResources: async () => {
    try {
      const { data } = await api.get("/materials");
      set({ 
        resources: data.materials, 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des catégories :", error);
    }
  },

  createResource: async (newResource) => {
    try {
      await api.post("/materials", newResource,{
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      await useMaterialStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`/materials/${id}`, updatedResource,{
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      await useMaterialStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useMaterialStore;
