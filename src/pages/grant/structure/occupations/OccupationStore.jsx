import { create } from "zustand";
import api from "../../../../services/api";

const useOccupationStore = create((set) => ({
  resources: [],
  sub_resources: [],
  selected: null,
  
  fetchResources: async () => {
    try {
      const { data } = await api.get("/occupations");
      set({ 
        resources: data.occupations, 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des catégories :", error);
    }
  },

  createResource: async (newResource) => {
    try {
      await api.post("/occupations", newResource);
      await useOccupationStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`/occupations/${id}`, updatedResource);
      await useOccupationStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useOccupationStore;
