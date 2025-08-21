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

const useSinistreStore = create((set, get) => ({
  // État initial
  sinistres: [],
  sinistreEnCours: [],
  sinistreParSinistre: [],
  sinistreParConducteur: [],
  genreSinistre: [],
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
  fetchSinistres: async (params = {}) => {
    return get()._fetchPaginatedData('sinistre/list-all-sinistres', 'sinistres', params);
  },

  fetchSinistreEnCours: async (params = {}) => {
    return get()._fetchPaginatedData('sinistre/renewed', 'sinistreParVehicules', params);
  },

  fetchSinistreParConucteur: async (params = {}) => {
    return get()._fetchPaginatedData('sinistre/list-all-sinistres', 'sinistreParConducteur', params);
  },

  fetchSinistreParVehicule: async (params = {}) => {
    return get()._fetchPaginatedData('sinistre/echues', 'sinistreParVehicule', params);
  },

  fetchGenreSinistres: async () => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await fetchWithTimeout('sinistre/genres');
      
      if (data?.success) {
        set({
          genreSinistres: data.data.content || data.data || [],
          loading: false
        });
        return true;
      }
      throw new Error(data?.message || 'Réponse API invalide');
    } catch (error) {
      console.error('Erreur fetchGenreSinistres:', error);
      set({
        error: error.message || 'Erreur lors de la récupération des genres',
        loading: false
      });
      return false;
    }
  },

  fetchSinistre: async (id) => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await api.post('sinistre/get-Sinistre-data/', {
        NUMEIMMA: id
      });
      
      if (data?.success) {
        const updatedSinistre = data.data;
        set(state => ({
          Sinistres: state.Sinistres.map(v => 
            v.NUMEAVEN === id ? { ...v, ...updatedSinistre } : v
          ),
          SinistreAssures: state.SinistreAssures.map(v => 
            v.NUMEAVEN === id ? { ...v, ...updatedSinistre } : v
          ),
          SinistreNonAssures: state.SinistreNonAssures.map(v => 
            v.NUMEAVEN === id ? { ...v, ...updatedSinistre } : v
          ),
          loading: false
        }));
        return updatedSinistre;
      }
      throw new Error(data?.message || 'Sinistre non trouvé');
    } catch (error) {
      console.error('Erreur fetchSinistre:', error);
      set({
        error: error.response?.data?.message || error.message,
        loading: false
      });
      return null;
    }
  },

  createDeclaration: async (body) => {
    set({ loading: true, error: null });
    
    try {
      const { data } = await api.post('sinistre/create-new-declaration', { body });
      
      if (data?.success) {
        set({ loading: false });
        return data.message;
      }
      throw new Error(data?.message || 'Échec de la création');
    } catch (error) {
      console.error('Erreur createDeclaration:', error);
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
    Sinistres: [],
    SinistreNonAssures: [],
    SinistreAssures: [],
    SinistreNonRenouveles: [],
    genreSinistres: [],
    loading: false,
    error: null,
    filters: {},
    pagination: { ...DEFAULT_PAGINATION }
  })
}));

export default useSinistreStore;