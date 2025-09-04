import { create } from "zustand";
import api from "../../../services/api";

const useInventorInventoryStore = create((set) => ({
  resources: [],
  selected: null,
  
  fetchResources: async () => {
    try {
      const { data } = await api.get("/inventories");
      set({ 
        resources: data.inventories, 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des catégories :", error);
    }
  },

  createResource: async (newResource) => {
    try {
      await api.post("/inventories", newResource);
      await useInventorInventoryStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`/inventories/${id}`, updatedResource);
      await useInventorInventoryStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useInventorInventoryStore;
