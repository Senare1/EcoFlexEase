import { create } from "zustand";
import api from "../../../../services/api";

const useOfficeStore = create((set) => ({
  resources: [],
  sub_resources: [],
  selected: null,
  
  fetchResources: async () => {
    try {
      const { data } = await api.get("/offices");
      set({ 
        resources: data.offices, 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des catégories :", error);
    }
  },

  createResource: async (newResource) => {
    try {
      await api.post("/offices", newResource);
      await useOfficeStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`/offices/${id}`, updatedResource);
      await useOfficeStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useOfficeStore;
