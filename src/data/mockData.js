// Mock data for Imobilly - Prepared for Supabase integration

export const properties = [
  {
    id: '1',
    title: 'Apartamento de Alto Padrão com Vista para o Mar',
    slug: 'apartamento-alto-padrao-vista-mar',
    type: 'apartamento',
    purpose: 'venda',
    price: 1850000,
    condoFee: 1200,
    iptu: 450,
    area: 185,
    bedrooms: 4,
    suites: 2,
    bathrooms: 3,
    parkingSpots: 3,
    description: `<p>Luxuoso apartamento com acabamento de altíssimo padrão, localizado em uma das regiões mais nobres da cidade. Com vista panorâmica para o mar, este imóvel oferece o máximo em conforto e sofisticação.</p>
    <p>O apartamento conta com sala de estar e jantar integradas, cozinha gourmet totalmente equipada, varanda ampla com churrasqueira, e quartos espaçosos com armários planejados.</p>
    <h3>Diferenciais:</h3>
    <ul>
      <li>Piso em porcelanato de primeira linha</li>
      <li>Ar condicionado central</li>
      <li>Sistema de automação residencial</li>
      <li>Fechadura digital</li>
    </ul>`,
    address: {
      street: 'Av. Atlântica',
      number: '2500',
      complement: 'Apt 1801',
      neighborhood: 'Copacabana',
      city: 'Rio de Janeiro',
      state: 'RJ',
      zipCode: '22041-001',
      latitude: -22.9714,
      longitude: -43.1823
    },
    amenities: ['piscina', 'academia', 'salao-festas', 'churrasqueira', 'playground', 'portaria-24h', 'elevador', 'gerador'],
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop'
    ],
    featured: true,
    status: 'ativo',
    realtorId: '1',
    views: 1250,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T15:30:00Z'
  },
  {
    id: '2',
    title: 'Casa em Condomínio Fechado com Piscina',
    slug: 'casa-condominio-fechado-piscina',
    type: 'casa',
    purpose: 'venda',
    price: 2500000,
    condoFee: 800,
    iptu: 650,
    area: 350,
    bedrooms: 5,
    suites: 3,
    bathrooms: 5,
    parkingSpots: 4,
    description: `<p>Espetacular casa em condomínio fechado de alto padrão, com segurança 24 horas e infraestrutura completa de lazer.</p>
    <p>A residência possui arquitetura moderna com amplos espaços integrados, jardim tropical, piscina com deck em madeira e área gourmet completa.</p>`,
    address: {
      street: 'Rua das Palmeiras',
      number: '150',
      complement: 'Casa 12',
      neighborhood: 'Alphaville',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '06454-000',
      latitude: -23.4733,
      longitude: -46.8494
    },
    amenities: ['piscina', 'churrasqueira', 'jardim', 'portaria-24h', 'quadra-tenis', 'academia'],
    images: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&h=600&fit=crop'
    ],
    featured: true,
    status: 'ativo',
    realtorId: '2',
    views: 890,
    createdAt: '2024-01-10T08:00:00Z',
    updatedAt: '2024-01-18T12:00:00Z'
  },
  {
    id: '3',
    title: 'Studio Moderno Próximo ao Metrô',
    slug: 'studio-moderno-proximo-metro',
    type: 'apartamento',
    purpose: 'aluguel',
    price: 2800,
    condoFee: 400,
    iptu: 80,
    area: 38,
    bedrooms: 1,
    suites: 0,
    bathrooms: 1,
    parkingSpots: 1,
    description: `<p>Studio compacto e funcional, ideal para quem busca praticidade e localização privilegiada. A apenas 200 metros da estação de metrô.</p>
    <p>Ambientes integrados com decoração contemporânea, cozinha americana equipada e área de serviço.</p>`,
    address: {
      street: 'Rua Augusta',
      number: '1500',
      complement: 'Apt 405',
      neighborhood: 'Consolação',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01304-001',
      latitude: -23.5558,
      longitude: -46.6586
    },
    amenities: ['academia', 'lavanderia', 'bicicletario', 'portaria-24h', 'elevador'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800&h=600&fit=crop'
    ],
    featured: false,
    status: 'ativo',
    realtorId: '1',
    views: 2100,
    createdAt: '2024-01-12T14:00:00Z',
    updatedAt: '2024-01-19T09:00:00Z'
  },
  {
    id: '4',
    title: 'Cobertura Duplex com Terraço Panorâmico',
    slug: 'cobertura-duplex-terraco-panoramico',
    type: 'cobertura',
    purpose: 'venda',
    price: 4200000,
    condoFee: 2500,
    iptu: 1200,
    area: 420,
    bedrooms: 4,
    suites: 4,
    bathrooms: 6,
    parkingSpots: 4,
    description: `<p>Cobertura duplex espetacular com vista 360° da cidade. Terraço com piscina privativa, spa e área gourmet completa.</p>
    <p>Andar inferior com living amplo, home theater, cozinha gourmet e suíte de hóspedes. Andar superior com suíte master com closet e banheiro com hidromassagem.</p>`,
    address: {
      street: 'Av. Brigadeiro Faria Lima',
      number: '3800',
      complement: 'Cobertura',
      neighborhood: 'Itaim Bibi',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '04538-132',
      latitude: -23.5831,
      longitude: -46.6769
    },
    amenities: ['piscina', 'spa', 'academia', 'salao-festas', 'home-theater', 'portaria-24h', 'heliponto'],
    images: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=800&h=600&fit=crop'
    ],
    featured: true,
    status: 'ativo',
    realtorId: '2',
    views: 650,
    createdAt: '2024-01-08T11:00:00Z',
    updatedAt: '2024-01-17T16:00:00Z'
  },
  {
    id: '5',
    title: 'Sala Comercial em Edifício Corporativo',
    slug: 'sala-comercial-edificio-corporativo',
    type: 'comercial',
    purpose: 'aluguel',
    price: 8500,
    condoFee: 1500,
    iptu: 350,
    area: 120,
    bedrooms: 0,
    suites: 0,
    bathrooms: 2,
    parkingSpots: 2,
    description: `<p>Sala comercial em edifício corporativo Triple A, com infraestrutura completa para empresas de qualquer porte.</p>
    <p>Piso elevado, ar condicionado central, sistema de incêndio, controle de acesso e estacionamento rotativo.</p>`,
    address: {
      street: 'Av. Paulista',
      number: '1374',
      complement: 'Sala 1505',
      neighborhood: 'Bela Vista',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01310-100',
      latitude: -23.5629,
      longitude: -46.6544
    },
    amenities: ['ar-condicionado', 'elevador', 'portaria-24h', 'estacionamento', 'auditorio', 'cafeteria'],
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1497215842964-222b430dc094?w=800&h=600&fit=crop'
    ],
    featured: false,
    status: 'ativo',
    realtorId: '3',
    views: 430,
    createdAt: '2024-01-05T09:00:00Z',
    updatedAt: '2024-01-16T10:00:00Z'
  },
  {
    id: '6',
    title: 'Apartamento Garden com Área Verde Privativa',
    slug: 'apartamento-garden-area-verde',
    type: 'apartamento',
    purpose: 'venda',
    price: 980000,
    condoFee: 650,
    iptu: 280,
    area: 140,
    bedrooms: 3,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 2,
    description: `<p>Encantador apartamento garden com jardim privativo de 80m². Perfeito para quem ama natureza sem abrir mão da praticidade urbana.</p>
    <p>Acabamento de primeira qualidade, varanda gourmet integrada ao jardim e projeto paisagístico exclusivo.</p>`,
    address: {
      street: 'Rua Oscar Freire',
      number: '890',
      complement: 'Garden',
      neighborhood: 'Jardins',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '01426-001',
      latitude: -23.5665,
      longitude: -46.6714
    },
    amenities: ['jardim', 'churrasqueira', 'academia', 'piscina', 'salao-festas', 'pet-place'],
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566753151-384129cf4e3e?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600573472591-ee6c8e695481?w=800&h=600&fit=crop'
    ],
    featured: false,
    status: 'ativo',
    realtorId: '1',
    views: 780,
    createdAt: '2024-01-03T13:00:00Z',
    updatedAt: '2024-01-15T11:00:00Z'
  },
  {
    id: '7',
    title: 'Terreno em Condomínio para Construção',
    slug: 'terreno-condominio-construcao',
    type: 'terreno',
    purpose: 'venda',
    price: 750000,
    condoFee: 400,
    iptu: 150,
    area: 500,
    bedrooms: 0,
    suites: 0,
    bathrooms: 0,
    parkingSpots: 0,
    description: `<p>Excelente terreno em condomínio fechado, pronto para construção. Topografia plana e documentação regularizada.</p>
    <p>Condomínio com segurança 24h, portaria blindada e área de lazer completa já construída.</p>`,
    address: {
      street: 'Alameda dos Ipês',
      number: 'Lote 25',
      complement: '',
      neighborhood: 'Granja Viana',
      city: 'Cotia',
      state: 'SP',
      zipCode: '06709-015',
      latitude: -23.5867,
      longitude: -46.8569
    },
    amenities: ['portaria-24h', 'quadra-tenis', 'quadra-poliesportiva', 'lago'],
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?w=800&h=600&fit=crop'
    ],
    featured: false,
    status: 'ativo',
    realtorId: '2',
    views: 320,
    createdAt: '2024-01-02T10:00:00Z',
    updatedAt: '2024-01-14T14:00:00Z'
  },
  {
    id: '8',
    title: 'Loft Industrial Reformado',
    slug: 'loft-industrial-reformado',
    type: 'apartamento',
    purpose: 'aluguel',
    price: 4500,
    condoFee: 600,
    iptu: 180,
    area: 85,
    bedrooms: 1,
    suites: 1,
    bathrooms: 1,
    parkingSpots: 1,
    description: `<p>Loft com design industrial em prédio histórico totalmente reformado. Pé direito duplo, tijolos aparentes e janelas amplas.</p>
    <p>Mezanino com quarto, banheiro com box de vidro e cozinha americana com bancada em granito.</p>`,
    address: {
      street: 'Rua dos Pinheiros',
      number: '1200',
      complement: 'Loft 8',
      neighborhood: 'Pinheiros',
      city: 'São Paulo',
      state: 'SP',
      zipCode: '05422-001',
      latitude: -23.5667,
      longitude: -46.6900
    },
    amenities: ['rooftop', 'bicicletario', 'pet-friendly', 'coworking'],
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600566752229-250ed79470f8?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&h=600&fit=crop'
    ],
    featured: true,
    status: 'ativo',
    realtorId: '3',
    views: 1450,
    createdAt: '2024-01-01T08:00:00Z',
    updatedAt: '2024-01-13T17:00:00Z'
  }
]

export const realtors = [
  {
    id: '1',
    name: 'Marina Santos',
    email: 'marina@imobilly.com',
    phone: '(11) 99999-1234',
    whatsapp: '5511999991234',
    creci: 'CRECI-SP 123456',
    bio: 'Especialista em imóveis de alto padrão com mais de 15 anos de experiência no mercado imobiliário. Formada em Arquitetura, oferece consultoria completa para encontrar o imóvel dos seus sonhos.',
    specialties: ['Alto Padrão', 'Apartamentos', 'Coberturas'],
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face',
    active: true,
    propertiesCount: 24,
    salesCount: 156,
    rating: 4.9
  },
  {
    id: '2',
    name: 'Ricardo Oliveira',
    email: 'ricardo@imobilly.com',
    phone: '(11) 99999-5678',
    whatsapp: '5511999995678',
    creci: 'CRECI-SP 789012',
    bio: 'Corretor dedicado com foco em casas e terrenos em condomínios fechados. Conhecimento profundo das melhores regiões para investimento.',
    specialties: ['Casas', 'Terrenos', 'Condomínios'],
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&crop=face',
    active: true,
    propertiesCount: 18,
    salesCount: 98,
    rating: 4.8
  },
  {
    id: '3',
    name: 'Carla Mendes',
    email: 'carla@imobilly.com',
    phone: '(11) 99999-9012',
    whatsapp: '5511999999012',
    creci: 'CRECI-SP 345678',
    bio: 'Especialista em imóveis comerciais e investimentos. MBA em Gestão Imobiliária e certificação internacional em Real Estate.',
    specialties: ['Comercial', 'Investimentos', 'Locação'],
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&crop=face',
    active: true,
    propertiesCount: 32,
    salesCount: 120,
    rating: 4.9
  }
]

export const blogPosts = [
  {
    id: '1',
    title: 'Como escolher o imóvel ideal para sua família',
    slug: 'como-escolher-imovel-ideal-familia',
    excerpt: 'Descubra os principais fatores a considerar na hora de comprar um imóvel para sua família, desde localização até infraestrutura do condomínio.',
    content: `<p>Escolher o imóvel ideal para sua família é uma das decisões mais importantes que você vai tomar na vida. Por isso, é fundamental considerar diversos fatores antes de fechar negócio.</p>
    <h2>1. Localização é fundamental</h2>
    <p>Avalie a proximidade com escolas, hospitais, supermercados e transporte público. Considere também o tempo de deslocamento para o trabalho de todos os membros da família.</p>
    <h2>2. Tamanho adequado</h2>
    <p>Pense no futuro: se você planeja aumentar a família, considere um imóvel com espaço para crescer.</p>
    <h2>3. Infraestrutura do condomínio</h2>
    <p>Áreas de lazer, segurança e manutenção são fundamentais para a qualidade de vida.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=400&fit=crop',
    author: 'Marina Santos',
    category: 'Dicas',
    tags: ['compra', 'família', 'dicas'],
    published: true,
    views: 1520,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    title: 'Mercado imobiliário em 2024: tendências e oportunidades',
    slug: 'mercado-imobiliario-2024-tendencias',
    excerpt: 'Análise completa das tendências do mercado imobiliário para 2024, com insights sobre os melhores investimentos e regiões em crescimento.',
    content: `<p>O mercado imobiliário em 2024 apresenta oportunidades únicas para investidores e compradores. Veja as principais tendências.</p>
    <h2>Crescimento sustentável</h2>
    <p>Imóveis sustentáveis e com certificações verdes estão cada vez mais valorizados.</p>
    <h2>Novas regiões em destaque</h2>
    <p>Bairros em desenvolvimento oferecem excelente custo-benefício e potencial de valorização.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=400&fit=crop',
    author: 'Ricardo Oliveira',
    category: 'Mercado',
    tags: ['mercado', 'investimento', '2024'],
    published: true,
    views: 2340,
    createdAt: '2024-01-10T14:00:00Z',
    updatedAt: '2024-01-10T14:00:00Z'
  },
  {
    id: '3',
    title: 'Guia completo para financiamento imobiliário',
    slug: 'guia-completo-financiamento-imobiliario',
    excerpt: 'Tudo o que você precisa saber sobre financiamento imobiliário: documentação, taxas, simulações e dicas para aprovação.',
    content: `<p>O financiamento imobiliário é a forma mais comum de aquisição de imóveis no Brasil. Entenda como funciona.</p>
    <h2>Documentação necessária</h2>
    <p>RG, CPF, comprovante de renda, declaração de IR e comprovante de residência são os documentos básicos.</p>
    <h2>Taxas de juros</h2>
    <p>Compare as taxas entre diferentes bancos e fique atento às condições especiais.</p>`,
    coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop',
    author: 'Carla Mendes',
    category: 'Financiamento',
    tags: ['financiamento', 'banco', 'crédito'],
    published: true,
    views: 3100,
    createdAt: '2024-01-05T09:00:00Z',
    updatedAt: '2024-01-05T09:00:00Z'
  }
]

export const leads = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao.silva@email.com',
    phone: '(11) 98765-4321',
    propertyId: '1',
    propertyTitle: 'Apartamento de Alto Padrão com Vista para o Mar',
    type: 'visita',
    message: 'Gostaria de agendar uma visita para este sábado pela manhã.',
    status: 'novo',
    createdAt: '2024-01-20T14:30:00Z'
  },
  {
    id: '2',
    name: 'Maria Fernandes',
    email: 'maria.f@email.com',
    phone: '(11) 91234-5678',
    propertyId: '2',
    propertyTitle: 'Casa em Condomínio Fechado com Piscina',
    type: 'informacao',
    message: 'Qual a metragem exata da área externa e da piscina?',
    status: 'em-andamento',
    createdAt: '2024-01-19T10:15:00Z'
  },
  {
    id: '3',
    name: 'Carlos Pereira',
    email: 'carlos.p@empresa.com',
    phone: '(11) 99876-5432',
    propertyId: '5',
    propertyTitle: 'Sala Comercial em Edifício Corporativo',
    type: 'proposta',
    message: 'Tenho interesse em alugar. Posso negociar o valor do aluguel?',
    status: 'respondido',
    createdAt: '2024-01-18T16:45:00Z'
  },
  {
    id: '4',
    name: 'Ana Beatriz Costa',
    email: 'ana.costa@email.com',
    phone: '(11) 97654-3210',
    propertyId: '3',
    propertyTitle: 'Studio Moderno Próximo ao Metrô',
    type: 'visita',
    message: 'Disponível para visita durante a semana, período da tarde.',
    status: 'novo',
    createdAt: '2024-01-20T09:00:00Z'
  }
]

export const banners = [
  {
    id: '1',
    title: 'Realize o sonho da casa própria',
    subtitle: 'Condições especiais de financiamento',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=600&fit=crop',
    link: '/imoveis?purpose=venda',
    active: true,
    order: 1
  },
  {
    id: '2',
    title: 'Apartamentos para alugar',
    subtitle: 'As melhores localizações da cidade',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1920&h=600&fit=crop',
    link: '/imoveis?purpose=aluguel',
    active: true,
    order: 2
  }
]

export const amenitiesList = [
  { id: 'piscina', label: 'Piscina', icon: 'waves' },
  { id: 'academia', label: 'Academia', icon: 'dumbbell' },
  { id: 'churrasqueira', label: 'Churrasqueira', icon: 'flame' },
  { id: 'salao-festas', label: 'Salão de Festas', icon: 'party-popper' },
  { id: 'playground', label: 'Playground', icon: 'baby' },
  { id: 'portaria-24h', label: 'Portaria 24h', icon: 'shield-check' },
  { id: 'elevador', label: 'Elevador', icon: 'arrow-up-down' },
  { id: 'gerador', label: 'Gerador', icon: 'zap' },
  { id: 'jardim', label: 'Jardim', icon: 'flower-2' },
  { id: 'quadra-tenis', label: 'Quadra de Tênis', icon: 'circle-dot' },
  { id: 'quadra-poliesportiva', label: 'Quadra Poliesportiva', icon: 'dribbble' },
  { id: 'spa', label: 'Spa', icon: 'sparkles' },
  { id: 'home-theater', label: 'Home Theater', icon: 'tv' },
  { id: 'heliponto', label: 'Heliponto', icon: 'plane' },
  { id: 'lavanderia', label: 'Lavanderia', icon: 'shirt' },
  { id: 'bicicletario', label: 'Bicicletário', icon: 'bike' },
  { id: 'pet-place', label: 'Pet Place', icon: 'paw-print' },
  { id: 'pet-friendly', label: 'Pet Friendly', icon: 'heart' },
  { id: 'rooftop', label: 'Rooftop', icon: 'sun' },
  { id: 'coworking', label: 'Coworking', icon: 'laptop' },
  { id: 'ar-condicionado', label: 'Ar Condicionado', icon: 'wind' },
  { id: 'estacionamento', label: 'Estacionamento', icon: 'car' },
  { id: 'auditorio', label: 'Auditório', icon: 'presentation' },
  { id: 'cafeteria', label: 'Cafeteria', icon: 'coffee' },
  { id: 'lago', label: 'Lago', icon: 'droplets' }
]

export const propertyTypes = [
  { id: 'apartamento', label: 'Apartamento' },
  { id: 'casa', label: 'Casa' },
  { id: 'cobertura', label: 'Cobertura' },
  { id: 'terreno', label: 'Terreno' },
  { id: 'comercial', label: 'Comercial' },
  { id: 'rural', label: 'Rural' }
]

export const propertyPurposes = [
  { id: 'venda', label: 'Venda' },
  { id: 'aluguel', label: 'Aluguel' }
]

export const propertyStatuses = [
  { id: 'ativo', label: 'Ativo', color: 'green' },
  { id: 'vendido', label: 'Vendido', color: 'blue' },
  { id: 'alugado', label: 'Alugado', color: 'purple' },
  { id: 'inativo', label: 'Inativo', color: 'gray' }
]

export const dashboardStats = {
  totalProperties: 156,
  activeProperties: 142,
  totalLeads: 89,
  newLeads: 12,
  totalViews: 24560,
  monthlyViews: 3420,
  totalRealtors: 8,
  activeRealtors: 6,
  propertiesByType: [
    { type: 'Apartamento', count: 68 },
    { type: 'Casa', count: 45 },
    { type: 'Cobertura', count: 12 },
    { type: 'Comercial', count: 18 },
    { type: 'Terreno', count: 13 }
  ],
  leadsByMonth: [
    { month: 'Set', count: 45 },
    { month: 'Out', count: 52 },
    { month: 'Nov', count: 68 },
    { month: 'Dez', count: 74 },
    { month: 'Jan', count: 89 }
  ],
  recentActivities: [
    { id: 1, type: 'lead', message: 'Novo lead recebido para Apartamento Alto Padrão', time: '5 min atrás' },
    { id: 2, type: 'property', message: 'Imóvel "Casa em Condomínio" foi atualizado', time: '15 min atrás' },
    { id: 3, type: 'visit', message: 'Visita agendada para Studio Moderno', time: '1 hora atrás' },
    { id: 4, type: 'sale', message: 'Cobertura Duplex marcada como vendida', time: '2 horas atrás' }
  ]
}
