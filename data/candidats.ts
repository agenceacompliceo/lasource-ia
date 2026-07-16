// Données candidats — extraites verbatim de la référence index.html.
export type Badge = 'cert' | 'eval';
export type Statut = 'on' | 's' | 'l' | null;

// Cartes profils (home + dashboard recruteur)
export type ProfilCard = {
  nom: string; role: string; avatar: string; statut: Statut;
  badge: Badge; video: boolean;
  contrats: ('CDI' | 'CDD' | 'Freelance')[];
  tags: string[]; tagsDash?: string[];
  dispo: string; prix: string;
};

export const PROFILS: ProfilCard[] = [
  {
    nom: 'Sarah K.', role: 'Prompt Engineer', avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    statut: 'on', badge: 'cert', video: true, contrats: ['CDI', 'Freelance'],
    tags: ['ChatGPT', 'Claude', 'RAG'], tagsDash: ['ChatGPT', 'Claude'],
    dispo: 'maintenant', prix: '450 €/j',
  },
  {
    nom: 'Marc L.', role: 'AI Content Manager', avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    statut: 's', badge: 'cert', video: false, contrats: ['CDD', 'Freelance'],
    tags: ['Canva AI', 'Notion AI'], tagsDash: ['Canva AI'],
    dispo: '15 juil.', prix: '380 €/j',
  },
  {
    nom: 'Amélie B.', role: 'AI Automation', avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    statut: 'on', badge: 'eval', video: true, contrats: ['Freelance'],
    tags: ['Make', 'Zapier', 'n8n'], tagsDash: ['Make', 'n8n'],
    dispo: 'maintenant', prix: '520 €/j',
  },
  {
    nom: 'Thomas R.', role: 'Prompt Engineer', avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
    statut: 'l', badge: 'cert', video: false, contrats: ['CDI', 'CDD'],
    tags: ['GPT-4', 'RAG', 'LangChain'],
    dispo: '1 août', prix: '490 €/j',
  },
];

// Lignes résultats (page recherche talents)
export type TalentRowData = {
  nom: string; avatar: string; online: boolean;
  badge: Badge; video: boolean; featured?: boolean;
  role: string; loc: string; locSuffix?: string; loc2?: string; loc2Prefix?: string;
  tags: string[]; prix: string; dispo: string;
};

export const TALENTS: TalentRowData[] = [
  {
    nom: 'Sarah K.', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', online: true,
    badge: 'cert', video: true, featured: true,
    role: 'Prompt Engineer Senior', loc: 'Paris', locSuffix: ' (Remote OK)',
    tags: ['ChatGPT', 'Claude', 'RAG', 'LangChain', 'Midjourney'], prix: '450 €/j', dispo: 'Dispo maintenant',
  },
  {
    nom: 'Thomas R.', avatar: 'https://randomuser.me/api/portraits/men/75.jpg', online: true,
    badge: 'cert', video: false,
    role: 'Prompt Engineer', loc: 'Lyon', locSuffix: ' ou Remote',
    tags: ['GPT-4', 'RAG', 'LangChain', 'Python'], prix: '490 €/j', dispo: 'Dispo 1 août',
  },
  {
    nom: 'Kevin S.', avatar: 'https://randomuser.me/api/portraits/men/22.jpg', online: false,
    badge: 'eval', video: true,
    role: 'Prompt Engineer', loc: 'Bordeaux', locSuffix: ' (Remote)',
    tags: ['Claude', 'OpenAI API', 'Embeddings'], prix: '420 €/j', dispo: 'Dispo maintenant',
  },
  {
    nom: 'Camille F.', avatar: 'https://randomuser.me/api/portraits/women/29.jpg', online: true,
    badge: 'cert', video: false,
    role: 'Prompt Engineer Junior', loc: 'Paris', locSuffix: ' · CDI',
    tags: ['ChatGPT', 'Notion AI', 'Copywriting IA'], prix: '38 000 €/an', dispo: 'Dispo maintenant',
  },
  {
    nom: 'Alexis M.', avatar: 'https://randomuser.me/api/portraits/men/55.jpg', online: false,
    badge: 'eval', video: false,
    role: 'Prompt Engineer / RAG Specialist', loc: '100% Remote',
    tags: ['GPT-4', 'Pinecone', 'RAG', 'LangChain'], prix: '520 €/j', dispo: 'Dispo 15 juil.',
  },
  {
    nom: 'Inès D.', avatar: 'https://randomuser.me/api/portraits/women/65.jpg', online: true,
    badge: 'cert', video: true,
    role: 'AI Content Manager', loc: 'Marseille', locSuffix: ' (Hybride)',
    tags: ['Midjourney', 'Canva AI', 'Runway'], prix: '390 €/j', dispo: 'Dispo maintenant',
  },
  {
    nom: 'Yanis B.', avatar: 'https://randomuser.me/api/portraits/men/41.jpg', online: false,
    badge: 'eval', video: false,
    role: 'AI Automation Specialist', loc: 'Toulouse',
    tags: ['Make', 'n8n', 'Zapier', 'API'], prix: '470 €/j', dispo: 'Dispo 1 sept.',
  },
  {
    nom: 'Léa V.', avatar: 'https://randomuser.me/api/portraits/women/12.jpg', online: true,
    badge: 'cert', video: false,
    role: 'Data Analyst IA', loc: 'Nantes', locSuffix: ' (Remote OK)',
    tags: ['Python', 'LLM', 'Embeddings'], prix: '44 000 €/an', dispo: 'Dispo maintenant',
  },
  {
    nom: 'Hugo P.', avatar: 'https://randomuser.me/api/portraits/men/18.jpg', online: false,
    badge: 'cert', video: true,
    role: 'Prompt Engineer', loc: 'Lille', loc2Prefix: ' ou ', loc2: 'Remote',
    tags: ['Claude', 'RAG', 'LangChain'], prix: '430 €/j', dispo: 'Dispo maintenant',
  },
  {
    nom: 'Manon T.', avatar: 'https://randomuser.me/api/portraits/women/90.jpg', online: true,
    badge: 'eval', video: false,
    role: 'AI Content Manager', loc: 'Strasbourg',
    tags: ['ChatGPT', 'Notion AI', 'ElevenLabs'], prix: '36 000 €/an', dispo: 'Dispo 1 oct.',
  },
];

// Profils recommandés (dashboard recruteur — vue d'ensemble)
export type DashReco = {
  nom: string; avatar: string; badges: ('cert' | 'vid')[];
  role: string; tags: string[]; dispo: string;
};

export const DASH_RECOS: DashReco[] = [
  { nom: 'Sarah K.', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', badges: ['cert', 'vid'], role: 'Prompt Engineer · 450 €/j', tags: ['RAG', 'Claude'], dispo: 'Disponible immédiatement' },
  { nom: 'Marc L.', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', badges: ['cert'], role: 'AI Content · 380 €/j', tags: ['Canva AI'], dispo: 'Dispo 15 juillet' },
  { nom: 'Amélie B.', avatar: 'https://randomuser.me/api/portraits/women/68.jpg', badges: ['vid'], role: 'AI Automation · 520 €/j', tags: ['Make', 'n8n'], dispo: 'Disponible immédiatement' },
];
