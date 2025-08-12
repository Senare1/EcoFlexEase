import { create } from "zustand";
import api from "../../../services/api";

const useDetailDataStore = create((set, get) => ({
  // État initial
  detailData: [],
  loading: false,
  error: null,
  filters: {},
  currentDetailUrl: null, // Ajout pour suivre l'URL courante
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10
  },

  // Récupère les données avec pagination et filtres
  fetchDetailData: async (params = {}, detailUrl) => {
    // Ne pas recharger si l'URL est la même et qu'on a déjà des données
    if (get().currentDetailUrl === detailUrl && get().detailData.length > 0 && !params.forceRefresh) {
      return;
    }

    set({ loading: true, error: null });
    
    try {
      const { pagination, filters } = get();
      const requestParams = {
        page: params.page || pagination.currentPage,
        size: params.size || pagination.itemsPerPage,
        ...filters,
        ...params.filters
      };

      const { data } = await api.get(`${detailUrl}`, { params: requestParams });
      
      if (data?.success) {
        set({
          detailData: data.data.content || data.data.data || [],
          currentDetailUrl: detailUrl, // Mémoriser l'URL courante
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
      console.error('Erreur fetchDetailData:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
    }
  },

  // Autres méthodes inchangées...
  setFilters: (newFilters) => {
    set({ 
      filters: { ...get().filters, ...newFilters },
      pagination: { ...get().pagination, currentPage: 1 }
    });
    get().fetchDetailData({ page: 1 });
  },

  setPagination: (updates) => {
    const newPagination = { ...get().pagination, ...updates };
    set({ pagination: newPagination });
    get().fetchDetailData({ 
      page: newPagination.currentPage,
      size: newPagination.itemsPerPage 
    });
  },

  reset: () => set({ 
    detailData: [], 
    loading: false, 
    error: null,
    filters: {},
    currentDetailUrl: null,
    pagination: {
      currentPage: 1,
      totalPages: 1,
      totalItems: 0,
      itemsPerPage: 10
    }
  })
}));

export default useDetailDataStore;