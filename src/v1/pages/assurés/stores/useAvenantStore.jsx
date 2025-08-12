import { create } from "zustand";
import api from "../../../services/api";

const useAvenantStore = create((set, get) => ({
  // État initial
  avenants: [],
  loading: false,
  error: null,
  filters: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10
  },

  // Récupère tous les avenants avec pagination et filtres
  fetchAvenants: async (params = {}) => {
    set({ loading: true, error: null });
    
    try {
      // Fusion des paramètres de pagination et filtres
      const { pagination, filters } = get();
      const requestParams = {
        page: params.page || pagination.currentPage,
        size: params.size || pagination.itemsPerPage,
        ...filters,
        ...params.filters
      };

      const { data } = await api.get('avenant/list-all-avenants', { 
        params: requestParams 
      });
      
      if (data?.success) {
        set({
          avenants: data.data.content || data.data.data || [],
          pagination: {
            currentPage: data.data.number + 1 || requestParams.page,
            totalPages: data.data.totalPages || 1,
            totalItems: data.data.totalElements || data.data.totalRow || 0,
            itemsPerPage: data.data.size || requestParams.size
          },
          loading: false
        });
      } else {
        throw new Error(data?.message || 'Réponse API invalide');
      }
    } catch (error) {
      console.error('Erreur fetchAvenants:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  // Met à jour les filtres et recharge les données
  setFilters: (newFilters) => {
    set({ 
      filters: { ...get().filters, ...newFilters },
      pagination: { ...get().pagination, currentPage: 1 }
    });
    get().fetchAvenants({ page: 1 });
  },

  // Met à jour la pagination
  setPagination: (updates) => {
    const newPagination = { ...get().pagination, ...updates };
    set({ pagination: newPagination });
    get().fetchAvenants({ 
      page: newPagination.currentPage,
      size: newPagination.itemsPerPage 
    });
  },

  // Récupère un avenant spécifique
  fetchAvenant: async (id) => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await api.get(`erp/stag/avenant/get-avenant-data/${id}`);
      
      if (data?.success) {
        // Met à jour la liste si l'avenant existe déjà
        set(state => ({
          avenants: state.avenants.map(a => 
            a.NUMEAVEN === id ? { ...a, ...data.data } : a
          ),
          loading: false
        }));
        return data.data;
      }
      throw new Error(data?.message || 'Avenant non trouvé');
    } catch (error) {
      console.error('Erreur fetchAvenant:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  // Réinitialise le store
  reset: () => set({ 
    avenants: [], 
    loading: false, 
    error: null,
    filters: {},
    pagination: {
      currentPage: 1,
      totalPages: 1,
      totalItems: 0,
      itemsPerPage: 10
    }
  })
}));

export default useAvenantStore;