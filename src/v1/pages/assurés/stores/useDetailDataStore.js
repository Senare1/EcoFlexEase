import { create } from "zustand";
import api from "../../../services/api";

// Configuration
const API_TIMEOUT = 10000; // 10 secondes

// Stocker les contrôleurs pour annulation
const abortControllers = new Map();

const useDetailDataStore = create((set, get) => ({
  // État initial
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
  },

  // Récupère les données avec pagination et filtres
  fetchDetailData: async (params = {}, detailUrl) => {
    if (get().currentDetailUrl === detailUrl) {
      return;
    }

    // Annuler la requête précédente pour cette URL
    if (abortControllers.has(detailUrl)) {
      abortControllers.get(detailUrl)?.abort();
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), API_TIMEOUT);
    abortControllers.set(detailUrl, controller);

    set({ loading: true, error: null });
    
    try {
      const { pagination, filters } = get();
      const requestParams = {
        page: params.page || pagination.currentPage,
        size: params.size || pagination.itemsPerPage,
        ...filters,
        ...params.filters
      };

      const { data } = await api.get(`${detailUrl}`, { 
        params: requestParams,
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      abortControllers.delete(detailUrl);

      if (data?.success) {
        set({
          detailData: data.data.content || data.data.data || [],
          currentDetailUrl: detailUrl,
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
      clearTimeout(timeoutId);
      abortControllers.delete(detailUrl);
      
      if (error.name === 'AbortError' || error.name === 'CanceledError') {
        console.log('Requête annulée ou expirée:', detailUrl);
        set({ 
          error: 'La requête a expiré ou a été annulée',
          loading: false 
        });
      } else {
        console.error('Erreur fetchDetailData:', error);
        set({
          error: error.response?.data?.message || error.message || 'Erreur lors de la récupération des données',
          loading: false
        });
      }
    }
  },

  // Méthode pour annuler manuellement une requête
  cancelRequest: (detailUrl) => {
    if (abortControllers.has(detailUrl)) {
      abortControllers.get(detailUrl)?.abort();
      abortControllers.delete(detailUrl);
      set({ loading: false });
    }
  },

  // Autres méthodes
  setFilters: (newFilters) => {
    set({ 
      filters: { ...get().filters, ...newFilters },
      pagination: { ...get().pagination, currentPage: 1 }
    });
    get().fetchDetailData({ page: 1 }, get().currentDetailUrl);
  },

  setPagination: (updates) => {
    const newPagination = { ...get().pagination, ...updates };
    set({ pagination: newPagination });
    get().fetchDetailData({ 
      page: newPagination.currentPage,
      size: newPagination.itemsPerPage 
    }, get().currentDetailUrl);
  },

  reset: () => {
    // Annuler toutes les requêtes en cours
    abortControllers.forEach(controller => controller.abort());
    abortControllers.clear();
    
    set({ 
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
    });
  }
}));

export default useDetailDataStore;