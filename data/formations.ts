// Données formations Déclic IA — extraites verbatim de la référence index.html.
export type Formation = {
  topClass: 'ia1' | 'ia2' | 'ia3'; // les 3 gradients des cartes formation (CSS de référence)
  duree: string; tag: string; titre: string; desc: string; feats: string[];
};

export const FORMATIONS: Formation[] = [
  {
    topClass: 'ia1', duree: '6 semaines · 120h', tag: 'Prompt Engineering',
    titre: 'Expert Prompt Engineering',
    desc: 'Maîtrisez les LLMs, les architectures RAG et les techniques avancées pour des cas d’usage enterprise.',
    feats: ['GPT-4, Claude, Gemini, Llama', 'LangChain, LlamaIndex, RAG', 'Fine-tuning et embeddings', 'Projet réel en entreprise'],
  },
  {
    topClass: 'ia2', duree: '4 semaines · 80h', tag: 'AI Content',
    titre: 'AI Content Manager',
    desc: 'Créez, orchestrez et industrialisez la production de contenu IA pour des marques exigeantes.',
    feats: ['ChatGPT, Claude, Midjourney', 'Canva AI, Runway, ElevenLabs', 'Workflows de production IA', 'Stratégie éditoriale IA'],
  },
  {
    topClass: 'ia3', duree: '5 semaines · 100h', tag: 'AI Automation',
    titre: 'AI Automation Specialist',
    desc: 'Automatisez les processus métier avec l’IA — sans code ou avec peu de code — et créez une vraie valeur opérationnelle.',
    feats: ['Make, Zapier, n8n', 'APIs IA et intégrations', 'Automatisation RH, marketing, ops', 'ROI et suivi de performance'],
  },
];
