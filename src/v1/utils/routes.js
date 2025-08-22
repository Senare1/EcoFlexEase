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
        name:"adminDashboard",
        label:'Dashboard',
        icon:'nav-icon fas fa-home',
        link:'/admins/dash'
    },

    {name:"ressources",
    label:'Ressources',
    icon:'nav-icon fa fa-id-card',
    link:'/admins/resources'
  },
    {name:"users",
    label:'Utilisateurs',
    icon:'nav-icon fas fa-users',
    link:'/admins/users'
    },
    {name:"logs",
    label:'Logs',
    icon:'nav-icon fas fa-cog',
    link:'/admins/logs'
    }
]

export {assuresRoutes,adminRoutes};