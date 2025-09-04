import { create } from "zustand";
import api from "../../../services/api";

const useProfilStore = create((set) => ({
  resources: [],
  sub_resources: [],
  selected: null,
  
  fetchResources: async () => {
    try {
      const { data } = await api.get("/roles");
      set({ 
        resources: data.roles, 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des employés :", error);
    }
  },

  createResource: async (newResource) => {
    try {
      await api.post("/roles", newResource);
      await useProfilStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`/roles/${id}`, updatedResource);
      await useProfilStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useProfilStore;
