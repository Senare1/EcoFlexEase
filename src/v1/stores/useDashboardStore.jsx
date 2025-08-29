// stores/dashboardStore.js
import { create } from 'zustand';

const useDashboardStore = create((set, get) => ({
  // États
  policies: [],
  policyData: {},
  selectedPolicy: '',
  selectedIntermediary: '',
  loading: false,
  error: null,

  // Actions
  setSelectedPolicy: (policy) => {
    set({ selectedPolicy: policy, selectedIntermediary: '' });
    if (policy) {
      get().fetchPolicyDetails(policy);
    }
  },

  setSelectedIntermediary: (intermediary) => set({ selectedIntermediary: intermediary }),

  fetchPolicies: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('http://localhost:3001/api/policies');
      const data = await response.json();
      set({ policies: data.polices, loading: false });
    } catch (error) {
      set({ error: 'Erreur lors du chargement des polices', loading: false });
    }
  },

  fetchPolicyDetails: async (policyId) => {
    set({ loading: true });
    try {
      const response = await fetch(`http://localhost:3001/api/policy/${policyId}`);
      const data = await response.json();
      set((state) => ({
        policyData: {
          ...state.policyData,
          [policyId]: data
        },
        loading: false
      }));
    } catch (error) {
      set({ error: 'Erreur lors du chargement des détails', loading: false });
    }
  },

  // Filtres et données calculées
  getFilteredIntermediaries: () => {
    const { policies, selectedPolicy } = get();
    if (!selectedPolicy) return [];
    return policies
      .filter(policy => policy.NUMEPOLI === selectedPolicy)
      .map(policy => policy.CODEINTE) || [];
  },

  getCurrentData: () => {
    const { selectedPolicy, selectedIntermediary, policyData } = get();
    
    if (!selectedPolicy || !selectedIntermediary) {
      return {
        echeance: "29/04/2026",
        primeTotal: 750000,
        primePaye: 500000,
        sinistresRC: 19000456,
        sinistresRCCours: 2,
        sinistresDommages: 125000000,
        dossiersDommages: 15,
        arriere: 250000,
        joursImpayes: 45,
        parcEvolution: {
          incorpores: [120, 190, 130, 170, 156, 165],
          retires: [30, 45, 40, 35, 50, 42],
          portefeuille: [90, 145, 90, 135, 106, 123]
        },
        sinistresEvolution: {
          nouveaux: [120, 190, 130, 170, 156, 165],
          clotures: [30, 45, 40, 35, 50, 42],
          enCours: [90, 145, 90, 135, 106, 123]
        }
      };
    }
    
    return policyData[selectedPolicy]?.intermediaries?.[selectedIntermediary] || {};
  }
}));

export default useDashboardStore;