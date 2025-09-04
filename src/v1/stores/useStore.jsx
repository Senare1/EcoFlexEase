import { create } from "zustand";
import api from "../services/api";

// Configuration
const API_TIMEOUT = 10000;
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

  demandeEnCours: [],

  transmissionCourriers: [],

  avenantImpayes: [],

  assures: [],

  vehiculeIncorporable: [],
  vehiculeRetirable: [],
  vehiculeRenouvellable: [],

  vehiculesByPolice: [],
  users: [],
  resources: [],

  error: null,
  filters: {},
  pagination: { ...DEFAULT_PAGINATION },

  loadingByKey: {}
};

const useStore = create((set, get) => ({
  ...initialState,

  // Helper loading
  _setLoading: (key, value) =>
    set((state) => ({
      loadingByKey: { ...state.loadingByKey, [key]: value }
    })),

  // Extraction des données API
  _extractApiData: (data, isPaginated = false) => {
    if (!data?.success) {
      throw new Error(data?.message || "Réponse API invalide");
    }

    if (isPaginated) {
      return {
        content: data.data?.data || [],
        totalPages: data.data?.totalPage || 1,
        totalElements: data.data?.totalRow || 0,
        size: data.data?.size || DEFAULT_PAGINATION.itemsPerPage
      };
    }

    return data.data || null;
  },

  // Méthode générique pour pagination
  _fetchPaginatedData: async (endpoint, stateKey, params = {}) => {
    // Annuler la requête précédente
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
        limit: params.size || pagination.itemsPerPage, // ✅ CORRECTION : "limit"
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
          currentPage: requestParams.page,
          totalPages: responseData.totalPages,
          totalItems: responseData.totalElements,
          itemsPerPage: requestParams.limit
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

  // Requête simple (non paginée)
  _fetchElementData: async (endpoint, stateKey, params = {}) => {
    get()._setLoading(stateKey, true);
    set({ error: null });

    try {
      const { data } = await api.get(endpoint, { params });
      const responseData = get()._extractApiData(data, false);

      set({ [stateKey]: responseData });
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

  // Création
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
  // Création
  _updateInstance: async (endpoint, body) => {
    set({ error: null });
    get()._setLoading(endpoint, true);

    try {
      const { data } = await api.put(endpoint, body);

      if (data?.success) {
        get()._setLoading(endpoint, false);
        return data.data || data.message;
      }
      throw new Error(data?.message || "Échec de la mise à jour");
    } catch (error) {
      console.error(`Erreur sur ${endpoint}:`, error);
      set({
        error:
          error.response?.data?.message ||
          error.message ||
          "Erreur lors de la mise à jour"
      });
      get()._setLoading(endpoint, false);
      return null;
    }
  },

  // Méthodes spécifiques
  fetchVehicules: (params = {}) =>
    get()._fetchPaginatedData("vehicule/list-all-vehicules", "vehicules", params),

  fetchVehiculeAssures: (params = {}) =>
    get()._fetchPaginatedData("vehicule/list-all-vehicules", "vehiculeAssures", params),

  fetchVehiculeNonAssures: (params = {}) =>
    get()._fetchPaginatedData("vehicule/echues", "vehiculeNonAssures", params),

  fetchVehiculeNonRenouveles: (params = {}) =>
    get()._fetchPaginatedData("vehicule/renewed", "vehiculeNonRenouveles", params),

  fetchSinistres: (params = {}) =>
    get()._fetchPaginatedData("sinistre/list-all-sinistres", "sinistres", params),

  fetchDemandeEnCours: (params = {}) =>
    get()._fetchPaginatedData("sinistre/list-all-sinistres", "demandeEnCours", params),

  fetchTransmissionCourriers: (params = {}) =>
    get()._fetchPaginatedData("sinistre/list-all-sinistres", "transmissionCourriers", params),

  fetchAvenantImpayes: (params = {}) =>
    get()._fetchPaginatedData("avenant/list-all-avenants", "avenantImpayes", params),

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
  
  fetchAssures: () =>
    get()._fetchPaginatedData("assure/list-all-assures", "assures"),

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

  createUser: (body) =>
    get()._createInstance("user/create-new-user", body),
  
  createResource: (body) =>
    get()._updateInstance("auth/create-new-ressource", body),
  
  updateUser: (body) =>
    get()._createInstance("user/update-user", body),
  
  updateResource: (body) =>
    get()._updateInstance("auth/update-ressource", body),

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
