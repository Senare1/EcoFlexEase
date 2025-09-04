const admin = [
  {
    name:"adminDashobard",
    label:"Dashboard",
    icon:"fas fa-tachometer-alt",
    link:'/admins/dash',
  },
  
  {
    name: 'countriesManagement',
    label: 'Pays',
    icon: 'fas fa-th',
    children: [
      { label: 'Tous', link: '/admin/countries/all', icon: 'fas fa-th' },
    ],
  },

    {
      name: 'usersManagement',
      label: 'utilisateurs',
      icon: 'fas fa-users',
      children: [
        { label: 'Tous', link: '/admins/users/all', icon: 'fas fa-th' },
      ],
    },
    {
      name: 'profilsManagement',
      label: 'Profils',
      icon: 'fas fa-id-badge',
      children: [
        { label: 'Tous', link: '/admins/profils/all', icon: 'fas fa-th' },
      ],
    },
    {
      name: 'analytics',
      label: 'Analytics',
      icon: 'fas fa-chart-line',
      link:"/admin/test_chart"
      // children: [
      //   { label: 'View Analytics', link: '/analytics', icon: 'fas fa-chart-pie' },
      // ],
    },
    {
      name: 'reports',
      label: 'Reports',
      icon: 'fas fa-file',
    },
  ];

  const grant = [
    {
      name:"grantDashobard",
      label:"Dashboard",
      icon:"fas fa-tachometer-alt",
      link:"/grant/dash"
    },
    {
      name: 'GestionDeorganisation',
      label: "Organisation",
      icon: 'fas fa-building',
      children: [
        { label: 'Filiales', link: '/grant/affiliates/all', icon: 'fas fa-city' },
        { label: 'Villes', link: '/grant/towns/all', icon: 'fas fa-sitemap' },
        { label: 'Agences', link: '/grant/agencies/all', icon: 'fas fa-sitemap' },
        { label: 'Départements', link: '/grant/departments/all', icon: 'fas fa-sitemap' },
        { label: 'Partitions', link: '/grant/partitions/all', icon: 'fas fa-sitemap' },
        { label: 'Bureaux', link: '/grant/offices/all', icon: 'fas fa-sitemap' },
        { label: 'Occupations', link: '/grant/occupations/all', icon: 'fas fa-th' },

      ],
    },
    {
      name: 'gestionDumateriel',
      label: 'Gestion de matériel',
      icon: 'fas fa-th',
      children: [
        { label: 'Catégories', link: '/grant/categories/all', icon: 'fas fas fa-th' },
        { label: 'Sous-catégories', link: '/grant/sub_categories/all', icon: 'fas fas fa-th' },
        { label: 'Modèles', link: '/grant/material_models/all', icon: 'fas fas fa-th' },
        { label: 'Matériels', link: '/grant/materials/all', icon: 'fas fas fa-th' },
      ],
    },

    {
        name: 'gestionDesOctrois',
        label: "Gestion d'octroi",
        icon: 'fas fa-th',
        children: [
          { label: 'Octrois', link: '/grant/grantings/all', icon: 'fas fas fa-th' },
          { label: 'Motifs', link: '/grant/granting_motives/all', icon: 'fas fas fa-th' },
          // { label: 'Documents', link: '/grant/motives_documents/all', icon: 'fas fas fa-th' },
        ],
      },

    {
      name: 'analytics',
      label: 'Statistiques',
      icon: 'fas fa-chart-line',
      link:"/grant/test_chart"
    },
    {
      name: 'reports',
      label: 'Reports',
      icon: 'fas fa-file',
    },
  ];

  const chief = [
    {
      name:"chiefDashobard",
      label:"Dashboard",
      icon:"fas fa-tachometer-alt",
      link:'/chief/dash'

    },
    {
      name: 'gestionDeSession',
      label: "Sessions d'inventaires",
      icon: 'fas fa-th',
      link: '/chief/sessions/all'
    },
    {
      name: 'gestionDesInventaires',
      label: 'Inventaires',
      icon: 'fas fa-th',
      link: '/chief/inventories/all',
    },

    {
      name: 'analytics',
      label: 'Analytics',
      icon: 'fas fa-chart-line',
      link:"/chief/analytics/all"
    },
    {
      name: 'reports',
      label: 'Reports',
      icon: 'fas fa-file',
      link:"/chief/reports/all"
    },
  ];

  const inventor = [
    {
      name:"chiefDashobard",
      label:"Dashboard",
      icon:"fas fa-tachometer-alt",
      link:'/inventor/dash'

    },

    {
      name: 'gestionDeSessionInventor',
      label: 'Sessions participées',
      icon: 'fas fa-th',
      link:'/inventor/sessions/all'
    },

    {
      name: 'gestionDesInventairesInventor',
      label: 'Mes inventaires',
      icon: 'fas fa-th',
      link:'/inventor/inventories/all'
    },

    {
      name: 'analytics',
      label: 'Analytics',
      icon: 'fas fa-chart-line',
      link:'/inventor/analytics/all'
    },
  ];

  const employee = [
    {
      name:"employeeDashobard",
      label:"Dashboard",
      icon:"fas fa-tachometer-alt",
      link:'/employee/dash'

    },

    {
      name: 'gestionMaterielEmploye',
      label: "Matériels",
      icon: 'fas fa-th',
      children: [
        { label: 'Tous', link: '/employee/all_materials', icon: 'fas fa-th' },
      ],
    },
    {
      name: 'gestionOctroiEmploye',
      label: "Mes octrois",
      icon: 'fas fa-th',
      children: [
        { label: 'Tous', link: '/employee/all_grantings', icon: 'fas fa-th' },
      ],
    },
    {
      name: 'gestionDesInventairesEmploye',
      label: 'Mes inventaires',
      icon: 'fas fa-th',
      children: [
        { label: 'Tous', link: '/employee/all_inventories', icon: 'fas fas fa-th' },
      ],
    },

    {
      name: 'analytics',
      label: 'Analytics',
      icon: 'fas fa-chart-line',
      children: [
        { label: 'View Analytics', link: '/analytics', icon: 'fas fa-chart-pie' },
      ],
    },
    {
      name: 'reports',
      label: 'Reports',
      icon: 'fas fa-file',
    },
  ];


  const languages = [
    {"english": "Anglais"},
    {"french": "Français"},
    {"chinese": "Mandarais"},
    {"spanish": "Espagnol"},
    {"german": "Allemand"},
    {"italian": "Italien"},
    {"japanese": "Japonais"},
    {"russian": "Russe"},
    {"arabic": "Arabe"},
    {"portuguese": "Portugais"},
    {"dutch": "Néerlandais"},
    {"korean": "Coréen"},
    {"turkish": "Turc"},
    {"swedish": "Suédois"},
    {"greek": "Grec"},
    {"hindi": "Hindi"},
    {"hebrew": "Hébreu"},
    {"thai": "Thaï"},
    {"vietnamese": "Vietnamien"},
    {"urdu": "Ourdou"},
    {"persian": "Persan"},
    {"romanian": "Roumain"},
    {"hungarian": "Hongrois"},
    {"polish": "Polonais"},
    {"czech": "Tchèque"},
    {"slovak": "Slovaque"},
    {"finnish": "Finnois"},
    {"norwegian": "Norvégien"},
    {"danish": "Danois"},
    {"bulgarian": "Bulgare"},
    {"croatian": "Croate"},
    {"serbian": "Serbe"},
    {"bosnian": "Bosnien"},
    {"albanian": "Albanais"},
    {"armenian": "Arménien"},
    {"georgian": "Géorgien"},
    {"maltese": "Maltais"},
    {"slovenian": "Slovène"},
    {"icelandic": "Islandais"},
    {"welsh": "Gallois"},
    {"irish": "Irlandais"}
];

export {grant,admin,chief,inventor,employee,languages}