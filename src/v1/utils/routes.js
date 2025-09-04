const grantRoutes = [
  {
    name: "home",
    label: "Accueil",
    icon: "bi bi-house",
    link: "/flexease/grant",
    exact: true
  },
  {
    name: "Organisation",
    label: "Organisation",
    icon: "bi bi-diagram-3", // Plus représentatif pour une structure organisationnelle
    link: "/flexease/grant/structures"
  },
  {
    name: "materials",
    label: "Matériels",
    icon: "bi bi-pc-display", // Ou "bi bi-laptop" pour du matériel informatique
    link: "/flexease/grant/materials"
  },
  {
    name: "affectations",
    label: "Affectations",
    icon: "bi bi-arrow-left-right", // Représente l'échange/affectation
    link: "/flexease/grant/affectations"
  },
  {
    name: "expiredGrants",
    label: "Octrois expirés",
    icon: "bi bi-clock-history", // Représente le temps écoulé
    link: "/flexease/grant/expired-grants"
  },
  {
    name: "downgraded",
    label: "Déclassements",
    icon: "bi bi-arrow-down-circle", // Plus explicite pour le déclassement
    link: "/flexease/grant/downgraded"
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

export { grantRoutes, adminRoutes };