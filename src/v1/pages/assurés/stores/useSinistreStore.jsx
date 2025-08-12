import { create } from "zustand";
import api from "../../../services/api";

const useSinistreStore = create((set, get) => ({
  // État initial
  sinistres: [],
  loading: false,
  error: null,
  filters: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10
  },

  // Récupère tous les sinistres avec pagination et filtres
  fetchSinistres: async (params = {}) => {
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

      const { data } = await api.get('sinistre/list-all-sinistres', { 
        params: requestParams 
      });
      
      if (data?.success) {
        set({
          sinistres: data.data.content || data.data.data || [],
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
      console.error('Erreur fetchSinistres:', error);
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
    get().fetchSinistres({ page: 1 });
  },

  // Met à jour la pagination
  setPagination: (updates) => {
    const newPagination = { ...get().pagination, ...updates };
    set({ pagination: newPagination });
    get().fetchSinistres({ 
      page: newPagination.currentPage,
      size: newPagination.itemsPerPage 
    });
  },

  // Récupère un sinistre spécifique
  fetchSinistre: async (id) => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await api.get(`sinistre/get-sinistre-data/${id}`);
      
      if (data?.success) {
        // Met à jour la liste si l'sinistre existe déjà
        set(state => ({
          sinistres: state.sinistres.map(a => 
            a.NUMEAVEN === id ? { ...a, ...data.data } : a
          ),
          loading: false
        }));
        return data.data;
      }
      throw new Error(data?.message || 'sinistre non trouvé');
    } catch (error) {
      console.error('Erreur fetchSinistre:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  // Réinitialise le store
  reset: () => set({ 
    sinistres: [], 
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

export default useSinistreStore;