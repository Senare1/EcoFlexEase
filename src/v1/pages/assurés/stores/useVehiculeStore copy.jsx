import { create } from "zustand";
import api from "../../../services/api";
import { dataMocks } from "../../../../constant";

const useVehiculeStore = create((set, get) => ({
  // État initial
  vehicules: [],
  vehiculeNonAssures: [],
  vehiculeAssures: [],
  vehiculeNonRenouveles: dataMocks,
  genreVehicules: [],
  loading: false,
  error: null,
  filters: {},
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10
  },

  // Récupère tous les vehicules avec pagination et filtres
  fetchVehicules: async (params = {}) => {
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

      const { data } = await api.get('vehicule/list-all-vehicules', { 
        params: requestParams 
      });
      
      if (data?.success) {
        set({
          vehicules: data.data.content || data.data.data || [],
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
      console.error('Erreur fetchVehicules:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  // Récupère tous les vehicules avec pagination et filtres
  fetchVehiculeAssures: async (params = {}) => {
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

      const { data } = await api.get('vehicule/renewed', { 
        params: requestParams 
      });
      
      if (data?.success) {
        set({
          vehiculeAssures: data.data.content || data.data.data || [],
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
      console.error('Erreur fetchVehicules:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  // Récupère tous les vehicules avec pagination et filtres
  fetchVehiculeNonAssures: async (params = {}) => {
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

      const { data } = await api.get('vehicule/list-all-vehicules', { 
        params: requestParams 
      });
      
      if (data?.success) {
        set({
          vehicules: data.data.content || data.data.data || [],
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
      console.error('Erreur fetchVehicules:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  // Récupère tous les vehicules avec pagination et filtres
  fetchVehiculeNonRenouveles: async (params = {}) => {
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

      const { data } = await api.get('vehicule/echues', { 
        params: requestParams 
      });
      
      if (data?.success) {
        set({
          // vehiculeNonRenouveles: data.data.content || data.data.data || [],
          vehiculeNonRenouveles: dataMocks,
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
      console.error('Erreur fetchVehicules:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  // Récupère tous les genres de vehicules
  fetchGenreVehicules: async (params = {}) => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await api.get('vehicule/genres',{params});
      
      if (data?.success) {
        set({
          genreVehicules: data.data.content || data.data || [],
          loading: false
        });
      } else {
        throw new Error(data?.message || 'Réponse API invalide');
      }
    } catch (error) {
      console.error('Erreur fetchGenreVehicules:', error);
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
    get().fetchVehicules({ page: 1 });
  },

  // Met à jour la pagination
  setPagination: (updates) => {
    const newPagination = { ...get().pagination, ...updates };
    set({ pagination: newPagination });
    get().fetchVehicules({ 
      page: newPagination.currentPage,
      size: newPagination.itemsPerPage 
    });
  },

  // Récupère un vehicule spécifique
  fetchvehicule: async (id) => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await api.post(`vehicule/get-vehicule-data/`,{
        NUMEIMMA:id
      });
      
      if (data?.success) {
        // Met à jour la liste si l'vehicule existe déjà
        set(state => ({
          vehicules: state.vehicules.map(a => 
            a.NUMEAVEN === id ? { ...a, ...data.data } : a
          ),
          loading: false
        }));
        return data.data;
      }
      throw new Error(data?.message || 'Vehicule non trouvé');
    } catch (error) {
      console.error('Erreur fetchVehicule:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  // Récupère un vehicule spécifique
  createVehicule: async (body) => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await api.post(`vehicule/create-new-vehicule`,{body});
      
      if (data?.success) {
        // Met à jour la liste si l'vehicule existe déjà
        return data.message;
      }
      throw new Error(data?.message || 'Vehicule non trouvé');
    } catch (error) {
      console.error('Erreur createVehicule:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  // Réinitialise le store
  reset: () => set({ 
    vehicules: [], 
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

export default useVehiculeStore;