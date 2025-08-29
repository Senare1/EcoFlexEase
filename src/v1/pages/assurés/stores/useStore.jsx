import { create } from "zustand";
import api from "../../../services/api";

// Configuration
const API_TIMEOUT = 10000; // Si jamais tu veux le garder pour axios < v1
const DEFAULT_PAGINATION = {
  currentPage: 1,
  totalPages: 1,
  totalItems: 0,
  itemsPerPage: 10
};

// Stocker les contrôleurs pour annulation
const abortControllers = new Map();

const initialState = {
  vehicules: [],
  vehiculeNonAssures: [],
  vehiculeAssures: [],
  vehiculeNonRenouveles: [],
  genreVehicules: [],

  sinistres: [],
  sinistreEnCours: [],
  sinistreParVehicule: [],
  sinistreParConducteur: [],

  vehiculeIncorporable: [],
  vehiculeRetirable: [],
  vehiculeRenouvellable: [],

  vehiculesByPolice: [],
  users: [],
  resources: [],

  error: null,
  filters: {},
  pagination: { ...DEFAULT_PAGINATION },

  // Nouveau : loading par clé
  loadingByKey: {}
};

const useStore = create((set, get) => ({
  ...initialState,

  // Helper pour gérer loading
  _setLoading: (key, value) =>
    set((state) => ({
      loadingByKey: { ...state.loadingByKey, [key]: value }
    })),

  // Méthode helper pour extraire les données de réponse standardisées
  _extractApiData: (data, isPaginated = false) => {
    if (!data?.success) {
      throw new Error(data?.message || "Réponse API invalide");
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

    get()._setLoading(stateKey, true);
    set({ error: null });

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
        signal: controller.signal
      });

      const responseData = get()._extractApiData(data, true);

      set({
        [stateKey]: responseData.content,
        pagination: {
          currentPage: responseData.number + 1,
          totalPages: responseData.totalPages,
          totalItems: responseData.totalElements,
          itemsPerPage: responseData.size
        }
      });

      get()._setLoading(stateKey, false);
      abortControllers.delete(stateKey);
      return true;
    } catch (error) {
      if (error.name === "CanceledError" || error.name === "AbortError") {
        return false;
      }

      console.error(`Erreur sur ${endpoint}:`, error);
      set({
        error:
          error.response?.data?.message ||
          error.message ||
          "Erreur lors de la récupération des données"
      });
      get()._setLoading(stateKey, false);
      abortControllers.delete(stateKey);
      return false;
    }
  },

  _fetchElementData: async (endpoint, stateKey, params = {}) => {
    get()._setLoading(stateKey, true);
    set({ error: null });

    try {
      const { data } = await api.get(endpoint, {
        params
      });

      const responseData = get()._extractApiData(data, false);

      set({
        [stateKey]: responseData
      });
      get()._setLoading(stateKey, false);
      return responseData;
    } catch (error) {
      console.error(`Erreur sur ${endpoint}:`, error);
      set({
        error:
          error.response?.data?.message ||
          error.message ||
          "Erreur lors de la récupération des données"
      });
      get()._setLoading(stateKey, false);
      return null;
    }
  },

  _createInstance: async (endpoint, body) => {
    set({ error: null });
    get()._setLoading(endpoint, true);

    try {
      const { data } = await api.post(endpoint, body);

      if (data?.success) {
        get()._setLoading(endpoint, false);
        return data.data || data.message;
      }
      throw new Error(data?.message || "Échec de la création");
    } catch (error) {
      console.error(`Erreur sur ${endpoint}:`, error);
      set({
        error:
          error.response?.data?.message ||
          error.message ||
          "Erreur lors de la création"
      });
      get()._setLoading(endpoint, false);
      return null;
    }
  },

  // Méthodes spécifiques
  fetchVehicules: (params = {}) =>
    get()._fetchPaginatedData("vehicule/list-all-vehicules", "vehicules", params),

  fetchVehiculeAssures: (params = {}) =>
    get()._fetchPaginatedData("vehicule/renewed", "vehiculeAssures", params),

  fetchVehiculeNonAssures: (params = {}) =>
    get()._fetchPaginatedData("vehicule/echues", "vehiculeNonAssures", params),

  fetchVehiculeNonRenouveles: (params = {}) =>
    get()._fetchPaginatedData("vehicule/echues", "vehiculeNonRenouveles", params),

  fetchSinistres: (params = {}) =>
    get()._fetchPaginatedData("sinistre/list-all-sinistres", "sinistres", params),

  fetchSinistreEnCours: (params = {}) =>
    get()._fetchPaginatedData("sinistre/list-all-sinistres", "sinistreEnCours", params),

  fetchSinistreParConducteur: (params = {}) =>
    get()._fetchPaginatedData("sinistre/list-all-sinistres", "sinistreParConducteur", params),

  fetchSinistreParVehicule: (params = {}) =>
    get()._fetchPaginatedData("sinistre/list-all-sinistres", "sinistreParVehicule", params),

  fetchGenreVehicules: () =>
    get()._fetchElementData("vehicule/genres", "genreVehicules"),

  fetchVehiculesIncorporable: (params = {}) =>
    get()._fetchPaginatedData("vehicule/list-all-vehicules", "vehiculeIncorporable", params),

  fetchVehiculesRetirable: (params = {}) =>
    get()._fetchPaginatedData("vehicule/list-all-vehicules", "vehiculeRetirable", params),

  fetchVehiculesRenouvellable: (params = {}) =>
    get()._fetchPaginatedData("vehicule/list-all-vehicules", "vehiculeRenouvellable", params),

  fetchVehiculesByPolice: (numPolice = "") =>
    get()._fetchPaginatedData("vehicule/list-all-vehicules", "vehiculesByPolice", {
      filters: { numPolice }
    }),

  fetchResources: () =>
    get()._fetchPaginatedData("auth/list-all-ressources", "resources"),

  fetchUsers: () =>
    get()._fetchPaginatedData("user/list-all-users", "users"),

  fetchVehicule: (id) =>
    get()._fetchElementData(`vehicule/get-vehicule-data/${id}`, "vehicule"),

  fetchSinistre: (id) =>
    get()._fetchElementData(`sinistre/get-sinistre-data/${id}`, "sinistre"),

  createVehicule: (body) =>
    get()._createInstance("vehicule/create-new-vehicule", body),

  createDeclaration: (body) =>
    get()._createInstance("sinistre/create-new-sinistre", body),

  createCourrier: (body) =>
    get()._createInstance("transmission/create-new-courrier", body),

  createDemande: (body) =>
    get()._createInstance("avenant/create-new-avenant", body),

  cancelRequest: (stateKey) => {
    if (abortControllers.has(stateKey)) {
      abortControllers.get(stateKey)?.abort();
      abortControllers.delete(stateKey);
    }
  },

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

  reset: () => {
    abortControllers.forEach((c) => c.abort());
    abortControllers.clear();
    set(initialState);
  }
}));

export default useStore;
