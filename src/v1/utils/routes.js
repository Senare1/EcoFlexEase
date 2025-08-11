const assuresRoutes = [
    {
        name:"assuresDashboard",
        label:'Accueil',
        icon:'nav-icon fas fa-home',
        link: '/assures/dash'
    },
    {
      name:"productionSection",
      label:'Production',
      icon:'nav-icon fas fa-car-side',
      link:"/assures/production",
    },
    {
      name: 'sinistresSection',
      label: "Sinistres",
      icon: 'fas fa-exclamation-triangle',
      link:"/assures/sinistres",
    },
        {
      name:"financesSection",
      label:'Situation financière',
      icon:'nav-icon fa fa-dollar-sign',
      link:"/assures/finances",
    },
    {
        name:"assuresStatistiques",
        label:'Statistiques',
        icon:'nav-icon fas fa-chart-bar',
        link:'/assures/statistiques',
    },

]
// const assuresRoutes = [
//     {
//         name:"assuresDashboard",
//         label:'Accueil',
//         icon:'nav-icon fas fa-home',
//         link: '/assures/dash'
//     },
//     {
//       name:"productionSection",
//       label:'Production',
//       icon:'nav-icon fas fa-car-side',
//       children: [
//       { label: 'Véhicules assurés', link: '/assures/vehicules/vehicules-assures', icon: 'fas fa-check-circle text-success' },
//       { label: 'Nouveaux véhicules', link: '/assures/vehicules/vehicule-new', icon: 'fas fa-plus text-primary' },
//       { label: 'Véhicules non Assurés', link: '/assures/vehicules/vehicules-non-assures', icon: 'fas fa-times-circle text-danger' },
//       { label: 'Véhicules non renouvelés', link: '/assures/vehicules/vehicules-non-renouveles', icon: 'fas fa-stop-circle text-warning' },
//       { label: 'Demandes en cours', link: '/assures/avenants/demandes-en-cours', icon: 'fas fa-spinner text-warning' },
//       ],
//     },
//     {
//       name: 'sinistresSection',
//       label: "Sinistres",
//       icon: 'fas fa-exclamation-triangle',
//       children: [
//         { label: 'En cours', link: '/assures/sinistres/sinistres-en-cours', icon: 'fas fa-spinner text-warning' },
//         { label: 'Par véhicule', link: '/assures/sinistres/sinistres-par-vehicule', icon: 'fas fa-truck-pickup' },
//         { label: 'Par conducteur', link: '/assures/sinistres/sinistres-par-conducteur', icon: 'fas fa-user-tie' },
//         { label: 'Tansmission de courriers', link: '/assures/sinistres/sinistres-transmissions-de-courriers', icon: 'fas fa-file-export' },
//         { label: 'Déclarations', link: '/assures/sinistres/sinistres-declarations', icon: 'fas fa-file-import' },
//       ],
//     },
//         {
//       name:"financesSection",
//       label:'Finances',
//       icon:'nav-icon fas fa-car-side',
//       children: [
//       { label: "Situation financière",icon: 'fas fa-dollar-sign',link: '/assures/finances/situation-financieres'},
//       { label: 'Avenants impayés', link: '/assures/finances/avenants-impayes', icon: 'fas fa-money-bill-wave text-danger' },
//       ],
//     },
//     {
//         name:"assuresStatistiques",
//         label:'Statistiques',
//         icon:'nav-icon fas fa-chart-bar',
//         link:'/assures/statistiques',
//     },

// ]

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