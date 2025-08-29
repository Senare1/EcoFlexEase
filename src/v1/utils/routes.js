const assuresRoutes = [
  {
    name: "home",
    label: "Accueil",
    icon: "bi bi-house",
    link: "/gesflo/home",
    exact: true
  },
  {
    name: "wallet-analyse",
    label: "Analyse du portefeuille",
    icon: "bi bi-pie-chart",
    link: "/gesflo/wallet-analyse"
  },
  {
    name: "situation-financiere",
    label: "Situation financière",
    icon: "bi bi-cash-coin",
    link: "/gesflo/situation-financiere"
  },
  {
    name: "correspondances",
    label: "Correspondances",
    icon: "bi bi-envelope",
    link: "/gesflo/correspondance"
  },
  {
    name: "statistics",
    label: "Statistiques",
    icon: "bi bi-bar-chart",
    link: "/gesflo/statistics"
  }
];

const adminRoutes = [
  {
    name: "adminDashboard",
    label: 'Accueil',
    icon: 'bi bi-house',
    link: '/admins/home'
  },
  {
    name: "users",
    label: 'Utilisateurs',
    icon: 'bi bi-people-fill',
    link: '/admins/users'
  },
  {
    name: "ressources",
    label: 'Ressources',
    icon: 'bi bi-collection-fill',
    link: '/admins/resources'
  },
  {
    name: "logs",
    label: 'Logs',
    icon: 'bi bi-clipboard-data-fill',
    link: '/admins/logs'
  }
]

export { assuresRoutes, adminRoutes };