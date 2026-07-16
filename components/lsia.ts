// ════ PONT CRM : le site écrit ses leads dans le même stockage que le CRM ════
// Les 2 apps partagent la clé localStorage 'lsia_crm_v2'. Ouvertes sur le même
// domaine, tout lead déposé ici apparaît dans le CRM (onglet Prospection, badge « Nouveau »).
const LSIA_KEY = 'lsia_crm_v2';

type Lead = {
  nom?: string; contact?: string; email?: string; tel?: string;
  priorite?: string; source?: string; notes?: string; note0?: string;
};

type Db = {
  candidats: unknown[]; entreprises: unknown[]; prospection: Record<string, unknown>[];
  newsletters: unknown[]; messages_types: unknown[];
};

function lsiaLoad(): Db | null {
  try { const s = localStorage.getItem(LSIA_KEY); return s ? JSON.parse(s) : null; } catch { return null; }
}
function lsiaSave(db: Db) {
  try { localStorage.setItem(LSIA_KEY, JSON.stringify(db)); } catch { /* noop */ }
}
function lsiaSkeleton(): Db {
  return { candidats: [], entreprises: [], prospection: [], newsletters: [], messages_types: [] };
}

export function lsiaPushLead(lead: Lead): number {
  const db = lsiaLoad() || lsiaSkeleton();
  (['candidats', 'entreprises', 'prospection', 'newsletters', 'messages_types'] as const).forEach((k) => {
    if (!Array.isArray(db[k])) (db as unknown as Record<string, unknown[]>)[k] = [];
  });
  const ids = db.prospection.map((p) => (p.id as number) || 0);
  const id = (ids.length ? Math.max(...ids) : 0) + 1;
  const today = new Date().toISOString().split('T')[0];
  db.prospection.unshift({
    id, nom: lead.nom || 'Lead site', contact: lead.contact || '', email: lead.email || '', tel: lead.tel || '',
    statut: 'à contacter', priorite: lead.priorite || 'haute', source: lead.source || 'Site web',
    notes: lead.notes || '', historique: [{ date: today, type: 'site', note: lead.note0 || 'Lead entrant depuis le site' }],
    prochaine_relance: today, nouveau: true, created: today,
  });
  lsiaSave(db);
  return id;
}
