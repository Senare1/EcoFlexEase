import { create } from "zustand";
import api from "../../../services/api";

// Configuration
const API_TIMEOUT = 10000; // 10 secondes
const DEFAULT_PAGINATION = {
  currentPage: 1,
  totalPages: 1,
  totalItems: 0,
  itemsPerPage: 10
};

// Fonction helper pour les requêtes avec timeout
const fetchWithTimeout = async (url, options = {}, timeout = API_TIMEOUT) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await api.get(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('La requête a expiré');
    }
    throw error;
  }
};

const useVehiculeStore = create((set, get) => ({
  // État initial
  vehicules: [],
  vehiculeNonAssures: [],
  vehiculeAssures: [],
  vehiculeNonRenouveles: [],
  genreVehicules: [],
  loading: false,
  error: null,
  filters: {},
  pagination: { ...DEFAULT_PAGINATION },

  // Méthode générique pour les requêtes paginées
  _fetchPaginatedData: async (endpoint, stateKey, params = {}) => {
    set({ loading: true, error: null });
    
    try {
      const { pagination, filters } = get();
      const requestParams = {
        page: params.page || pagination.currentPage,
        size: params.size || pagination.itemsPerPage,
        ...filters,
        ...params.filters
      };

      const { data } = await fetchWithTimeout(endpoint, { params: requestParams });

      if (!data?.success) {
        throw new Error(data?.message || 'Réponse API invalide');
      }

      set({
        [stateKey]: data.data.content || data.data.data || [],
        pagination: {
          currentPage: data.data.number + 1 || requestParams.page,
          totalPages: data.data.totalPages || 1,
          totalItems: data.data.totalElements || data.data.totalRow || 0,
          itemsPerPage: data.data.size || requestParams.size
        },
        loading: false
      });

      return true;
    } catch (error) {
      console.error(`Erreur sur ${endpoint}:`, error);
      set({
        error: error.message || 'Erreur lors de la récupération des données',
        loading: false
      });
      return false;
    }
  },

  // Méthodes spécifiques
  fetchVehicules: async (params = {}) => {
    return get()._fetchPaginatedData('vehicule/list-all-vehicules', 'vehicules', params);
  },

  fetchVehiculeAssures: async (params = {}) => {
    return get()._fetchPaginatedData('vehicule/renewed', 'vehiculeAssures', params);
  },

  fetchVehiculeNonAssures: async (params = {}) => {
    return get()._fetchPaginatedData('vehicule/list-all-vehicules', 'vehiculeNonAssures', params);
  },

  fetchVehiculeNonRenouveles: async (params = {}) => {
    return get()._fetchPaginatedData('vehicule/echues', 'vehiculeNonRenouveles', params);
  },

  fetchGenreVehicules: async () => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await fetchWithTimeout('vehicule/genres');
      
      if (data?.success) {
        set({
          genreVehicules: data.data.content || data.data || [],
          loading: false
        });
        return true;
      }
      throw new Error(data?.message || 'Réponse API invalide');
    } catch (error) {
      console.error('Erreur fetchGenreVehicules:', error);
      set({
        error: error.message || 'Erreur lors de la récupération des genres',
        loading: false
      });
      return false;
    }
  },

  fetchVehicule: async (id) => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await api.post('vehicule/get-vehicule-data/', {
        NUMEIMMA: id
      });
      
      if (data?.success) {
        const updatedVehicule = data.data;
        set(state => ({
          vehicules: state.vehicules.map(v => 
            v.NUMEAVEN === id ? { ...v, ...updatedVehicule } : v
          ),
          vehiculeAssures: state.vehiculeAssures.map(v => 
            v.NUMEAVEN === id ? { ...v, ...updatedVehicule } : v
          ),
          vehiculeNonAssures: state.vehiculeNonAssures.map(v => 
            v.NUMEAVEN === id ? { ...v, ...updatedVehicule } : v
          ),
          loading: false
        }));
        return updatedVehicule;
      }
      throw new Error(data?.message || 'Véhicule non trouvé');
    } catch (error) {
      console.error('Erreur fetchVehicule:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  createVehicule: async (body) => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await api.post('vehicule/create-new-vehicule', { body });
      
      if (data?.success) {
        set({ loading: false });
        return data.message;
      }
      throw new Error(data?.message || 'Échec de la création');
    } catch (error) {
      console.error('Erreur createVehicule:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  // Gestion des filtres et pagination
  setFilters: (newFilters) => {
    const updatedFilters = { ...get().filters, ...newFilters };
    set({ 
      filters: updatedFilters,
      pagination: { ...get().pagination, currentPage: 1 }
    });
  },

  setPagination: (updates) => {
    set({ 
      pagination: { ...get().pagination, ...updates }
    });
  },

  // Réinitialisation
  reset: () => set({ 
    vehicules: [],
    vehiculeNonAssures: [],
    vehiculeAssures: [],
    vehiculeNonRenouveles: [],
    genreVehicules: [],
    loading: false,
    error: null,
    filters: {},
    pagination: { ...DEFAULT_PAGINATION }
  })
}));

export default useVehiculeStore;