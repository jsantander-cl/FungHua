export const RESTAURANT_CONFIG = {
  brand: {
    name: 'Fung Hua',
    fullName: 'Restaurant Fung Hua',
    chineseTitle: '丰华酒楼',
    city: 'Antofagasta',
    tagline: 'Tradición gastronómica china en el corazón de Antofagasta',
  },
  contact: {
    address: "Av. Bernardo O'Higgins 1308, Antofagasta",
    cornerReference: 'Esquina Avelino Contardo 901',
    phoneDisplay: '+56 9 4754 4800',
    landlineDisplay: '55 237 4196',
    whatsappNumber: '56947544800',
    instagramHandle: '@funghua_antofagasta',
    instagramUrl: 'https://www.instagram.com/funghua_antofagasta/',
    mapsEmbedUrl:
      'https://www.google.com/maps?q=Av.+Bernardo+O%27Higgins+1308,+Antofagasta,+Chile&output=embed',
    mapsDirectUrl:
      'https://www.google.com/maps/search/?api=1&query=Av.+Bernardo+O%27Higgins+1308,+Antofagasta,+Chile',
  },
  schedule: [
    { id: 'mon-fri', days: 'Lunes a Viernes', hours: '12:30 – 16:00 · 19:00 – 23:00' },
    { id: 'sat', days: 'Sábado', hours: '12:30 – 23:00 (Horario continuado)' },
    { id: 'sun', days: 'Domingo', hours: '12:30 – 17:00' },
  ],
  defaultSiteContent: {
    heroEyebrow: 'Antofagasta · Desde nuestra cocina tradicional',
    heroTitle: 'Sabores auténticos de la cocina china, preparados al momento',
    heroSubtitle:
      'Recetas clásicas, porciones generosas para compartir en familia y atención en salón o retiro en Av. Bernardo O’Higgins 1308.',
    aboutTitle: 'Nuestra Casa y Tradición',
    aboutDescription:
      'En Restaurant Fung Hua honramos las recetas tradicionales de la cocina cantonesa y china-chilena, combinando ingredientes frescos, técnica al wok y el calor de un salón pensado para reunirse.',
    promoBannerActive: true,
    promoBannerBadge: 'Especial Black Friday',
    promoBannerTitle: 'Menús Familiares y Especialidades de la Casa',
    promoBannerText:
      'Consulta por nuestras combinaciones para 2, 3, 4, 6, 8 y 10 personas disponibles para salón y pedidos directos.',
  },
  storageKeys: {
    menuItems: 'funghua_menu_items_v1',
    categories: 'funghua_categories_v1',
    siteContent: 'funghua_site_content_v1',
    adminSession: 'funghua_admin_session_v1',
  },
  adminAccess: {
    passcode: import.meta.env.VITE_ADMIN_PASSCODE?.trim() || 'funghua2026',
  },
};