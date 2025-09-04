import { create } from "zustand";
import api from "../../../services/api";

const useUserStore = create((set) => ({
  resources: [],
  sub_resources: [],
  selected: null,
  
  fetchResources: async () => {
    try {
      const { data } = await api.get("/users");
      set({ 
        resources: data.users, 
      });
    } catch (error) {
      console.error("Erreur lors du chargement des employés :", error);
    }
  },

  createResource: async (newResource) => {
    try {
      await api.post("/users", newResource);
      await useUserStore.getState().fetchResources(); 
    } catch (error) {
      console.error("Erreur lors de la création :", error);
    }
  },

  updateResource: async (id, updatedResource) => {
    try {
      await api.put(`/users/${id}`, updatedResource);
      await useUserStore.getState().fetchResources();
    } catch (error) {
      console.error("Erreur lors de la mise à jour :", error);
    }
  },

  selectResource: (resource) => set({ selected: resource }),
  clearSelection: () => set({ selected: null }),
}));

export default useUserStore;
