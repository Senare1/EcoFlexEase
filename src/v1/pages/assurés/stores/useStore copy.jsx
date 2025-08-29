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

// Stocker les contrôleurs pour annulation
const abortControllers = new Map();

const useStore = create((set, get) => ({
  // État initial
  vehicules: [],
  vehiculeNonAssures: [],
  vehiculeAssures: [],
  vehiculeNonRenouveles: [],
  genreVehicules: [],

  sinistres: [], // Ajout de l'état manquant
  sinistreEnCours: [],
  sinistreParVehicule: [], // Ajout de l'état manquant
  sinistreParConducteur: [],

  vehiculeIncorporable: [],
  vehiucleRetirable: [],
  vehiculeRenouvellable: [],

  users: [],
  resources: [],

  vehiculesByPolice : [],

  loading: false,
  error: null,
  filters: {},
  pagination: { ...DEFAULT_PAGINATION },

  // Méthode helper pour extraire les données de réponse standardisées
  _extractApiData: (data, isPaginated = false) => {
    if (!data?.success) {
      throw new Error(data?.message || 'Réponse API invalide');
    }

    if (isPaginated) {
      return {
        content: data.data?.content || data.data?.data || data.data || [],
        number: data.data?.number || 0,
        totalPages: data.data?.totalPages || 1,
        totalElements: data.data?.totalElements || data.data?.totalRow || 0,
        size: data.data?.size || DEFAULT_PAGINATION.itemsPerPage
      };
    }
    
    return data.data || null;
  },

  // Méthode générique pour les requêtes paginées
  _fetchPaginatedData: async (endpoint, stateKey, params = {}) => {
    // Annuler la requête précédente pour cette clé
    if (abortControllers.has(stateKey)) {
      abortControllers.get(stateKey)?.abort();
    }

    const controller = new AbortController();
    abortControllers.set(stateKey, controller);

    set({ loading: true, error: null });
    
    try {
      const { pagination, filters } = get();
      const requestParams = {
        page: params.page || pagination.currentPage,
        size: params.size || pagination.itemsPerPage,
        ...filters,
        ...params.filters
      };

      const { data } = await api.get(endpoint, {
        params: requestParams,
        signal: controller.signal,
        timeout: API_TIMEOUT
      });

      const responseData = get()._extractApiData(data, true);

      set({
        [stateKey]: responseData.content,
        pagination: {
          currentPage: responseData.number + 1,
          totalPages: responseData.totalPages,
          totalItems: responseData.totalElements,
          itemsPerPage: responseData.size
        },
        loading: false
      });

      abortControllers.delete(stateKey);
      return true;
    } catch (error) {
      if (error.name === 'CanceledError' || error.name === 'AbortError') {
        // Requête annulée volontairement, on ne montre pas d'erreur
        return false;
      }

      console.error(`Erreur sur ${endpoint}:`, error);
      set({
        error: error.response?.data?.message || error.message || 'Erreur lors de la récupération des données',
        loading: false
      });
      abortControllers.delete(stateKey);
      return false;
    }
  },

  _fetchElementData: async (endpoint, stateKey, params = {}) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.get(endpoint, { 
        params,
        timeout: API_TIMEOUT 
      });
      
      const responseData = get()._extractApiData(data, false);
      
      set({
        [stateKey]: responseData,
        loading: false
      });
      return responseData;
    } catch (error) {
      console.error(`Erreur sur ${endpoint}:`, error);
      set({
        error: error.response?.data?.message || error.message || 'Erreur lors de la récupération des données',
        loading: false
      });
      return null;
    }
  },

  _createInstance: async (endpoint, body) => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.post(endpoint, body, {
        timeout: API_TIMEOUT
      });
      
      if (data?.success) {
        set({ loading: false });
        return data.data || data.message;
      }
      throw new Error(data?.message || 'Échec de la création');
    } catch (error) {
      console.error(`Erreur sur ${endpoint}:`, error);
      set({
        error: error.response?.data?.message || error.message || 'Erreur lors de la création',
        loading: false
      });
      return null;
    }
  },

  // Méthodes spécifiques CORRIGÉES
  fetchVehicules: async (params = {}) => {
    return get()._fetchPaginatedData('vehicule/list-all-vehicules', 'vehicules', params);
  },

  fetchVehiculeAssures: async (params = {}) => {
    return get()._fetchPaginatedData('vehicule/renewed', 'vehiculeAssures', params);
  },

  fetchVehiculeNonAssures: async (params = {}) => {
    return get()._fetchPaginatedData('vehicule/echues', 'vehiculeNonAssures', params);
  },

  fetchVehiculeNonRenouveles: async (params = {}) => {
    return get()._fetchPaginatedData('vehicule/echues', 'vehiculeNonRenouveles', params);
  },

  fetchSinistres: async (params = {}) => {
    return get()._fetchPaginatedData('sinistre/list-all-sinistres', 'sinistres', params);
  },

  fetchSinistreEnCours: async (params = {}) => {
    return get()._fetchPaginatedData('sinistre/list-all-sinistres', 'sinistreEnCours', params);
  },

  fetchSinistreParConducteur: async (params = {}) => { // CORRIGÉ: "Conducteur"
    return get()._fetchPaginatedData('sinistre/list-all-sinistres', 'sinistreParConducteur', params);
  },

  fetchSinistreParVehicule: async (params = {}) => {
    return get()._fetchPaginatedData('sinistre/list-all-sinistres', 'sinistreParVehicule', params);
  },

  fetchGenreVehicules: async () => {
    return get()._fetchElementData('vehicule/genres', 'genreVehicules');
  },

  fetchVehiculesIncorporable: async () => {
    return get()._fetchPaginatedData('vehicule/list-all-vehicules', 'vehiculeIncorporable');
  },

  fetchVehiculesRetirable: async () => {
    return get()._fetchPaginatedData('vehicule/list-all-vehicules', 'vehiculeRetirable');
  },

  fetchVehiculesRenouvellable: async () => {
    return get()._fetchPaginatedData('vehicule/list-all-vehicules', 'vehiculeRenouvellable');
  },

  fetchVehiculesByPolice: async (numPolice="") => {
    return get()._fetchPaginatedData('vehicule/list-all-vehicules', 'vehiculesByPolice',numPolice);
  },

  fetchResources: async () => {
    return get()._fetchPaginatedData('auth/list-all-ressources','resources')
  },

  fetchUsers: async () => {
    return get()._fetchPaginatedData('user/list-all-users','users')
  },

  /**
   * 
   * @param {*} id 
   * @returns {Promise<Object|null>} Détails du véhicule ou null en cas d'erreur
   * Cette méthode récupère les détails d'un véhicule spécifique par les paramètres fournis.
   */
  fetchVehicule: async (params) => {
    return get()._fetchElementData(`vehicule/get-vehicule-data/${params}`, 'vehicule');
  },

  /**
   * 
   * @param {*} params 
   * @returns {Promise<Object|null} Détail du sinistre ou null en cas d'erreur
   * Cette méthode récupère les détails d'un véhicule spécifique par les paramètres fournis.
   */
  fetchSinistre: async (params) => {
    return get()._fetchElementData(`sinistre/get-sinistre-data/${params}`, 'sinistre');
  },

  // Méthodes de création
  /**
   * 
   * @param {*} body 
   * @returns {}
   */
  createVehicule: async (body) => {
    return get()._createInstance('vehicule/create-new-vehicule', body);
  },
  
  createDeclaration: async (body) => {
    return get()._createInstance('sinistre/create-new-sinistre', body);
  },

  createCourrier: async (body) => {
    return get()._createInstance('transmission/create-new-courrier', body);
  },

  createDemande: async (body) => {
    return get()._createInstance('avenant/create-new-avenant', body);
  },

  // Méthode pour annuler une requête spécifique
  cancelRequest: (stateKey) => {
    if (abortControllers.has(stateKey)) {
      abortControllers.get(stateKey)?.abort();
      abortControllers.delete(stateKey);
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
  reset: () => {
    // Annuler toutes les requêtes en cours
    abortControllers.forEach(controller => controller.abort());
    abortControllers.clear();
    
    set({ 
      vehicules: [],
      vehiculeNonAssures: [],
      vehiculeAssures: [],
      vehiculeNonRenouveles: [],
      genreVehicules: [],
      sinistres: [],
      sinistreEnCours: [],
      sinistreParVehicules: [],
      sinistreParConducteurs: [],
      vehiculeIncorporable: [],
      vehiculeRenouvellable: [],
      vehiucleRetirable: [],
      loading: false,
      error: null,
      filters: {},
      pagination: { ...DEFAULT_PAGINATION }
    });
  }
}));

export default useStore;