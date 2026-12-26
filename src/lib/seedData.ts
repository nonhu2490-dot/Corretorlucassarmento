import { Property, Development, LandingPage, SiteSettings } from '../types';

export const LUCAS_INSTAGRAM_URL =
  'https://www.instagram.com/lucassarmento_corretor?knvt=MWZ6bTFjdW55Y24xeA==';

export const LUCAS_BIO_LINK = 'https://bit.ly/Lucassarmentocorretor';

export const LUCAS_LOGO_URL = '/lucas-logo.svg';

/**
 * Stable, unhashed public asset paths copied verbatim to dist/ on every Vite/Vercel build.
 * Guarantees 100% consistent image URLs across AI Studio, Vercel deploys, Firestore, and localStorage.
 */
const lucasAvatarCircle = '/images/lucas/lucas_avatar_circle.png';
const lucasPortraitClean = '/images/lucas/lucas_portrait_clean.jpg';
const lucasHouseWoodGarage = '/images/lucas/lucas_house_wood_garage.jpg';
const lucasHousePergola = '/images/lucas/lucas_house_pergola.jpg';
const lucasLivingModern = '/images/lucas/lucas_living_modern.jpg';
const lucasAptSofa = '/images/lucas/lucas_apt_sofa.jpg';
const lucasAptTresPoderes = '/images/lucas/lucas_apt_tres_poderes.jpg';
const lucasEcopark3Ext = '/images/lucas/lucas_ecopark3_ext.jpg';
const lucasEcopark3Patio = '/images/lucas/lucas_ecopark3_patio.jpg';
const lucasParqueMansoes = '/images/lucas/lucas_parque_mansoes.jpg';
const lucasTresPoderesView = '/images/lucas/lucas_tres_poderes_view.jpg';
const lucasHouseWideInterior = '/images/lucas/lucas_house_wide_interior.jpg';

export const LUCAS_ASSETS = {
  logo: LUCAS_LOGO_URL,
  avatarCircle: lucasAvatarCircle,
  portraitClean: lucasPortraitClean,
  houseWoodGarage: lucasHouseWoodGarage,
  housePergola: lucasHousePergola,
  livingModern: lucasLivingModern,
  aptSofa: lucasAptSofa,
  aptTresPoderes: lucasAptTresPoderes,
  ecopark3Ext: lucasEcopark3Ext,
  ecopark3Patio: lucasEcopark3Patio,
  parqueMansoes: lucasParqueMansoes,
  tresPoderesView: lucasTresPoderesView,
  houseWideInterior: lucasHouseWideInterior,
};

const KNOWN_LUCAS_FILES: Record<string, string> = {
  lucas_avatar_circle: lucasAvatarCircle,
  lucas_portrait_clean: lucasPortraitClean,
  lucas_house_wood_garage: lucasHouseWoodGarage,
  lucas_house_pergola: lucasHousePergola,
  lucas_living_modern: lucasLivingModern,
  lucas_apt_sofa: lucasAptSofa,
  lucas_apt_tres_poderes: lucasAptTresPoderes,
  lucas_ecopark3_ext: lucasEcopark3Ext,
  lucas_ecopark3_patio: lucasEcopark3Patio,
  lucas_parque_mansoes: lucasParqueMansoes,
  lucas_tres_poderes_view: lucasTresPoderesView,
  lucas_house_wide_interior: lucasHouseWideInterior,
};

/**
 * Normalizes stale Vite-hashed local URLs (e.g. /assets/lucas_house_pergola-Ab12Cd34.jpg)
 * or broken legacy local asset paths to permanent /images/lucas/* URLs.
 * Never alters external HTTPS URLs (such as Vercel Blob uploads) or data URIs.
 */
export function normalizeLucasAssetUrl(url: string | undefined | null, fallback: string = lucasHousePergola): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return fallback;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
    return trimmed;
  }
  if (trimmed.startsWith('/images/lucas/') || trimmed === LUCAS_LOGO_URL) {
    return trimmed;
  }
  if (trimmed.includes('dan-logo') || trimmed.includes('goldville_logo')) {
    return LUCAS_LOGO_URL;
  }
  for (const [key, permanentPath] of Object.entries(KNOWN_LUCAS_FILES)) {
    if (trimmed.includes(key)) {
      return permanentPath;
    }
  }
  if (
    trimmed.startsWith('/assets/') ||
    trimmed.includes('/src/assets/') ||
    trimmed.includes('dan_') ||
    trimmed.includes('broker_edson') ||
    trimmed.includes('hero_industrial') ||
    trimmed.includes('hero_logistics') ||
    trimmed.includes('property_corporate') ||
    trimmed.includes('property_industrial')
  ) {
    return fallback;
  }
  return trimmed;
}

/** Prefix used strictly for initial showcase properties that vanish automatically when the user adds their first real property. */
export const DEMO_PROPERTY_PREFIX = 'demo-lucas-';

export function isDemoShowcaseProperty(p: Pick<Property, 'id'>): boolean {
  if (!p?.id) return false;
  return (
    p.id.startsWith(DEMO_PROPERTY_PREFIX) ||
    p.id.startsWith('prop-dan-') ||
    p.id.startsWith('prop-goldville-') ||
    p.id.startsWith('prop-savio-')
  );
}

export const initialSiteSettings: SiteSettings = {
  id: 'global',
  brokerName: 'Lucas Sarmento',
  commercialName: 'Lucas Sarmento',
  creci: 'CRECI-MA 8.354',
  phone: '(99) 98200-0708',
  whatsapp: '5599982000708',
  email: '',
  address: 'Imperatriz - MA · EcoPark 3, Três Poderes, Parque das Mansões e Jardim Tropical',
  instagramUrl: LUCAS_INSTAGRAM_URL,
  facebookUrl: '',
  linkedinUrl: '',
  youtubeUrl: '',
  bio: 'Lucas Sarmento (CRECI-MA 8.354) é Corretor de Imóveis em Imperatriz - MA. Atuação completa em Aluguel, Venda, Compra e Administração de imóveis — conectando famílias às melhores casas em condomínio fechado e apartamentos selecionados da cidade.',
  aboutExperience:
    'Especialista no mercado imobiliário de Imperatriz - MA, atendendo com transparência, agilidade e acompanhamento em todas as etapas: Aluguel, Venda, Compra e Administração. Foco em condomínios fechados (como EcoPark 3), apartamentos mobiliados no Três Poderes e residências amplas no Parque das Mansões e Jardim Tropical. Fala com o seu "Corretor" pelo WhatsApp (99) 98200-0708.',
  heroTitle: 'Aluguel, Venda, Compra e Administração em Imperatriz',
  heroSubtitle:
    'Casas espaçosas em condomínio fechado, apartamentos mobiliados e oportunidades reais selecionadas por Lucas Sarmento (CRECI-MA 8.354).',
  heroBadge: 'CRECI-MA 8.354 · Imperatriz - MA',
  primaryColor: '#C9A227',
  avatarUrl: lucasPortraitClean,
  logoUrl: LUCAS_LOGO_URL,
  confirmationNotice: 'Lucas Sarmento · @lucassarmento_corretor · Imperatriz - MA',
  updatedAt: new Date().toISOString(),
};

/**
 * 3 Complete Showcase Properties (Real Imperatriz - MA listings visible on @lucassarmento_corretor).
 * Automatically removed from the catalog the moment the broker registers their first real property.
 */
export const initialProperties: Property[] = [
  {
    id: 'demo-lucas-ecopark3',
    title: 'Casa Espaçosa no Condomínio EcoPark 3 — 4 Quartos (2 Suítes)',
    slug: 'casa-condominio-ecopark-3-imperatriz',
    code: 'LS-101',
    price: 680000,
    condoFee: 0,
    iptu: 0,
    negotiationType: 'venda',
    propertyType: 'casa',
    neighborhood: 'EcoPark 3',
    city: 'Imperatriz',
    state: 'MA',
    address: 'Condomínio Fechado EcoPark 3, Imperatriz - MA',
    area: 250,
    builtArea: 185,
    bedrooms: 4,
    suites: 2,
    bathrooms: 4,
    parkingSpots: 2,
    description:
      'Excelente casa em condomínio fechado no EcoPark 3, em Imperatriz - MA, unindo amplo espaço interno e segurança 24 horas para toda a família.\n\nO imóvel conta com 4 quartos bem distribuídos (sendo 2 suítes confortáveis), sala de estar e jantar integradas com ótimo pé-direito, acabamento contemporâneo com detalhes em madeira, garagem coberta e área externa generosa para lazer e convivência.\n\nIdeal para famílias que buscam tranquilidade, privacidade e valorização em um dos condomínios mais procurados da cidade. Atendimento direto com Lucas Sarmento (CRECI-MA 8.354).',
    features: [
      'Condomínio fechado com segurança 24h',
      '4 quartos sendo 2 suítes',
      'Garagem coberta com forro amadeirado',
      'Área externa ampla com pergolado',
      'Living integrado com ótima ventilação',
      'Excelente padrão construtivo',
    ],
    featured: true,
    published: true,
    mainImage: lucasHousePergola,
    gallery: [lucasHousePergola, lucasHouseWoodGarage, lucasLivingModern, lucasHouseWideInterior],
    videoUrl: '',
    attachments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: 'demo-lucas-tres-poderes',
    title: 'Apartamento Mobiliado no Três Poderes — Porteira Fechada',
    slug: 'apartamento-mobiliado-tres-poderes-imperatriz',
    code: 'LS-102',
    price: 450000,
    condoFee: 0,
    iptu: 0,
    negotiationType: 'venda',
    propertyType: 'apartamento',
    neighborhood: 'Três Poderes',
    city: 'Imperatriz',
    state: 'MA',
    address: 'Ed. Exclusive — Bairro Três Poderes, Imperatriz - MA',
    area: 72,
    builtArea: 72,
    bedrooms: 2,
    suites: 1,
    bathrooms: 2,
    parkingSpots: 1,
    description:
      'Apartamento pronto para morar no desejado bairro Três Poderes, em Imperatriz - MA, comercializado no conceito porteira fechada (totalmente mobiliado).\n\nConta com 2 quartos confortáveis, sala de estar e jantar decoradas com sofá retrátil, painel planejado, varanda gourmet com vista panorâmica da cidade e cozinha funcional equipada. Excelente opção tanto para quem deseja começar a vida a dois ou em família quanto para investidores que buscam liquidez imediata em locação.\n\nAgende sua visita diretamente com Lucas Sarmento (CRECI-MA 8.354).',
    features: [
      'Apartamento porteira fechada (mobiliado)',
      'Localização privilegiada no Três Poderes',
      'Varanda com vista panorâmica de Imperatriz',
      '2 quartos bem iluminados',
      'Pronto para morar ou rentabilizar',
      'Ótima liquidez para venda e locação',
    ],
    featured: true,
    published: true,
    mainImage: lucasAptTresPoderes,
    gallery: [lucasAptTresPoderes, lucasAptSofa, lucasLivingModern, lucasTresPoderesView],
    videoUrl: '',
    attachments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
  {
    id: 'demo-lucas-parque-mansoes',
    title: 'Casa Ampla no Parque das Mansões — Aceita Carro e Lote',
    slug: 'casa-ampla-parque-das-mansoes-imperatriz',
    code: 'LS-103',
    price: 900000,
    condoFee: 0,
    iptu: 0,
    negotiationType: 'venda',
    propertyType: 'casa',
    neighborhood: 'Parque das Mansões',
    city: 'Imperatriz',
    state: 'MA',
    address: 'Bairro Parque das Mansões, Imperatriz - MA',
    area: 360,
    builtArea: 240,
    bedrooms: 4,
    suites: 3,
    bathrooms: 4,
    parkingSpots: 4,
    description:
      'Residência imponente e espaçosa no Parque das Mansões, em Imperatriz - MA, ideal para famílias grandes que priorizam conforto, quintal amplo e ótima localização.\n\nCom projeto versátil e ambientes generosos, oferece garagem coberta em forro de madeira ripado, fachada contemporânea, sala ampla para dois ambientes, cozinha integrada e excelente área livre.\n\nCondição diferenciada de negociação: proprietário analisa permuta com carro e lote como parte do pagamento. Fale com o seu corretor Lucas Sarmento (CRECI-MA 8.354) para saber mais detalhes.',
    features: [
      'Aceita carro e lote na negociação',
      'Terreno amplo no Parque das Mansões',
      'Ideal para famílias grandes',
      'Garagem coberta para até 4 veículos',
      'Ambientes internos amplos e arejados',
      'Assessoria completa de compra e documentação',
    ],
    featured: true,
    published: true,
    mainImage: lucasHouseWoodGarage,
    gallery: [lucasHouseWoodGarage, lucasLivingModern, lucasHousePergola, lucasParqueMansoes],
    videoUrl: '',
    attachments: [],
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
];

export const initialDevelopments: Development[] = [
  {
    id: 'demo-dev-lucas-ecopark3',
    name: 'Condomínio Fechado EcoPark 3',
    slug: 'condominio-fechado-ecopark-3-imperatriz',
    developer: 'Seleção Exclusiva Lucas Sarmento',
    status: 'pronto',
    minPrice: 680000,
    maxPrice: 950000,
    typologies: 'Casas espaçosas de 4 quartos sendo 2 suítes',
    city: 'Imperatriz',
    state: 'MA',
    neighborhood: 'EcoPark 3',
    description:
      'Condomínio fechado em Imperatriz - MA com segurança 24 horas, tranquilidade para a família e casas amplas prontas para morar.',
    deliveryDate: 'Pronto para morar',
    images: [lucasHousePergola, lucasHouseWoodGarage, lucasLivingModern],
    features: [
      'Segurança 24 horas',
      'Casas amplas de 4 quartos (2 suítes)',
      'Ambiente familiar reservado',
      'Atendimento direto com Lucas Sarmento',
    ],
    featured: true,
    published: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const initialLandingPages: LandingPage[] = [
  {
    id: 'demo-lp-lucas-tres-poderes',
    title: 'Apartamento Mobiliado no Três Poderes — Porteira Fechada',
    slug: 'apartamento-mobiliado-tres-poderes',
    headline: 'Pronto para morar no Bairro Três Poderes',
    subheadline:
      'Apartamento mobiliado (porteira fechada), 2 quartos e vista panorâmica em Imperatriz - MA. Atendimento direto com Lucas Sarmento (CRECI-MA 8.354).',
    targetType: 'property',
    targetId: 'demo-lucas-tres-poderes',
    bannerImage: lucasAptTresPoderes,
    gallery: [lucasAptTresPoderes, lucasAptSofa, lucasLivingModern, lucasTresPoderesView],
    highlights: [
      'Porteira fechada — totalmente mobiliado',
      'Localização valorizada no Três Poderes',
      'Vista panorâmica da cidade',
      'Fale direto com Lucas Sarmento (99) 98200-0708',
    ],
    published: true,
    viewsCount: 0,
    leadsCount: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];
