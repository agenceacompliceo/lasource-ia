'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutGrid, Users, Activity, FileText, Plus, Search, LogOut,
  ShieldCheck, Video, TrendingUp, CheckCircle2, X, Zap,
} from 'lucide-react';
import { TalentCard } from '@/components/blocks/talent-card';
import { PROFILS, DASH_RECOS } from '@/data/candidats';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type Tab = 'overview' | 'talents' | 'pipeline' | 'offres';

// Inline boost modal — no external dependency
function BoostModal({ job, onClose }: { job: string | null; onClose: () => void }) {
  if (!job) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center text-orange">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-display font-black text-jet text-lg">Booster l&apos;annonce</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-jet transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-sm text-gray-500 leading-relaxed mb-2">
          <span className="font-semibold text-jet">{job}</span>
        </p>
        <p className="text-sm text-gray-400 leading-relaxed mb-6">
          Boostez votre annonce pour apparaître en tête des résultats et recevoir 3× plus de candidatures qualifiées.
        </p>
        <div className="space-y-3 mb-6">
          {[
            { label: '7 jours', price: '49 €' },
            { label: '14 jours', price: '89 €', best: true },
            { label: '30 jours', price: '149 €' },
          ].map(({ label, price, best }) => (
            <div key={label} className={cn(
              'flex items-center justify-between px-4 py-3 rounded-xl border cursor-pointer transition-all',
              best ? 'border-orange bg-orange/5' : 'border-gray-200 hover:border-orange/40',
            )}>
              <span className="text-sm font-semibold text-jet">{label}</span>
              {best && <span className="text-[10px] font-bold text-orange bg-orange/10 px-2 py-0.5 rounded-full">Populaire</span>}
              <span className="font-display font-black text-jet">{price}</span>
            </div>
          ))}
        </div>
        <Button variant="primary" size="lg" className="w-full" onClick={onClose}>
          Booster maintenant
        </Button>
      </div>
    </div>
  );
}

const PIPELINE_COLS = [
  { label: 'Présélectionnés', count: 5, color: 'text-orange bg-orange/10',
    cards: [
      { name: 'Sarah K.', role: 'Prompt Engineer · 450 €/j', cert: true },
      { name: 'Marc L.', role: 'AI Content · 380 €/j', cert: true },
      { name: 'Léa M.', role: 'Data Analyst IA · 420 €/j', cert: false },
    ]},
  { label: 'Entretien RH', count: 3, color: 'text-gold bg-gold/10',
    cards: [
      { name: 'Amélie B.', role: 'AI Automation · 520 €/j', cert: false },
      { name: 'Nicolas T.', role: 'Prompt Eng. · 470 €/j', cert: true },
    ]},
  { label: 'Technique', count: 2, color: 'text-rose bg-rose/10',
    cards: [
      { name: 'Thomas R.', role: 'Prompt Eng. · 490 €/j', cert: true },
    ]},
  { label: 'Offre envoyée', count: 1, color: 'text-moonstone bg-moonstone/10',
    cards: [
      { name: 'Paul D.', role: 'AI Automation · 500 €/j', cert: false },
    ]},
];

export default function RecruteurPage() {
  const router = useRouter();
  const [view, setView] = useState<'login' | 'dash'>('login');
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  const [tab, setTab] = useState<Tab>('overview');
  const [boostJob, setBoostJob] = useState<string | null>(null);

  function doLogin() {
    if (!email) setEmail('demo@entreprise.fr');
    if (!pwd) setPwd('demo123');
    setTimeout(() => setView('dash'), 280);
  }

  if (view === 'login') {
    return (
      <div className="pt-[68px] min-h-screen bg-[#F6F3EF] flex items-center justify-center px-4">
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="flex items-center gap-2.5 mb-7">
            <div className="w-8 h-8 rounded-lg bg-orange flex items-center justify-center text-white font-display font-black text-sm">L</div>
            <span className="font-display font-black text-jet text-lg">La Source IA</span>
          </div>
          <h1 className="font-display font-black text-jet text-2xl mb-1">Espace recruteur</h1>
          <p className="text-sm text-gray-400 mb-6 leading-relaxed">
            Accédez à 850 talents IA validés. Vos concurrents recherchent encore — vous, vous choisissez.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-jet mb-1.5">Email professionnel</label>
              <input
                type="email"
                placeholder="jean@entreprise.fr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-jet placeholder-gray-400 focus:outline-none focus:border-orange focus:ring-2 focus:ring-orange/10 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-jet mb-1.5">Mot de passe</label>
              <input
                type="password"
                placeholder="••••••••"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-jet placeholder-gray-400 focus:outline-none focus:border-orange focus:ring-2 focus:ring-orange/10 transition-colors"
              />
              <div className="text-right mt-1.5">
                <button className="text-xs text-orange hover:text-orange-dark transition-colors">Mot de passe oublié ?</button>
              </div>
            </div>
          </div>

          <Button variant="primary" size="lg" className="w-full mt-5" onClick={doLogin}>
            Accéder à la plateforme
          </Button>

          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-400">ou</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          <button
            onClick={doLogin}
            className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-jet font-semibold hover:bg-gray-50 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continuer avec Google
          </button>

          <p className="text-xs text-center text-gray-400 mt-5">
            Pas encore de compte ?{' '}
            <button onClick={() => router.push('/annonce')} className="text-orange font-semibold hover:underline">
              Créer un compte recruteur
            </button>
          </p>
          <p className="text-[11px] text-center text-gray-300 mt-2">Démo : tout email / mot de passe fonctionne</p>
        </div>
      </div>
    );
  }

  const NavItem = ({ t, label, icon: Icon, badge }: { t: Tab; label: string; icon: React.ElementType; badge?: React.ReactNode }) => (
    <button
      onClick={() => setTab(t)}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all text-left',
        tab === t ? 'bg-orange/10 text-orange' : 'text-gray-500 hover:bg-gray-100 hover:text-jet',
      )}
    >
      <Icon className="w-4 h-4 shrink-0" />
      <span className="flex-1">{label}</span>
      {badge}
    </button>
  );

  const Badge = ({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'new' }) => (
    <span className={cn(
      'text-[10px] font-bold px-1.5 py-0.5 rounded-full',
      variant === 'new' ? 'bg-orange text-white' : 'bg-gray-100 text-gray-500',
    )}>
      {children}
    </span>
  );

  return (
    <div className="pt-[68px] min-h-screen bg-[#F6F3EF] flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-56 shrink-0 bg-white border-r border-gray-100 fixed left-0 top-[68px] bottom-0 z-20 p-4">
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-0.5">
            <div className="w-6 h-6 rounded-md bg-orange flex items-center justify-center text-white font-display font-black text-xs">L</div>
            <span className="font-display font-black text-jet text-sm">La Source IA</span>
          </div>
          <p className="text-[11px] text-gray-400 ml-8">Espace recruteur</p>
        </div>

        <nav className="flex-1 space-y-1">
          <p className="text-[10px] font-bold text-gray-300 uppercase tracking-wider px-3 mb-2">Navigation</p>
          <NavItem t="overview" label="Vue d'ensemble" icon={LayoutGrid} />
          <NavItem t="talents" label="Talents" icon={Users} badge={<Badge>850</Badge>} />
          <NavItem t="pipeline" label="Pipeline" icon={Activity} badge={<Badge variant="new">4</Badge>} />
          <NavItem t="offres" label="Mes offres" icon={FileText} badge={<Badge>3</Badge>} />
          <div className="pt-2 pb-1">
            <button onClick={() => router.push('/annonce')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-jet transition-all text-left">
              <Plus className="w-4 h-4 shrink-0" />Déposer une annonce
            </button>
            <button onClick={() => router.push('/talents')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-jet transition-all text-left">
              <Search className="w-4 h-4 shrink-0" />Rechercher des talents
            </button>
          </div>
          <div className="border-t border-gray-100 pt-2">
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-wider px-3 mb-2">Compte</p>
            <button onClick={() => setView('login')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-jet transition-all text-left">
              <LogOut className="w-4 h-4 shrink-0" />Se déconnecter
            </button>
          </div>
        </nav>

        <div className="flex items-center gap-2.5 pt-4 border-t border-gray-100 mt-auto">
          <div className="w-8 h-8 rounded-lg bg-orange flex items-center justify-center text-white text-xs font-bold shrink-0">JD</div>
          <div>
            <div className="text-xs font-semibold text-jet">Jean Dupont</div>
            <div className="text-[11px] text-gray-400">BNP Paribas</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 md:ml-56 p-6 min-w-0">
        {tab === 'overview' && (
          <div>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div>
                <h1 className="font-display font-black text-jet text-2xl">Bonjour, Jean</h1>
                <p className="text-sm text-gray-400 mt-0.5">Vos recrutements IA en cours.</p>
              </div>
              <Button variant="primary" size="md" onClick={() => router.push('/annonce')}>
                <Plus className="w-4 h-4" />Nouvelle annonce
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                { icon: Users, n: '12', label: 'Profils présélectionnés', trend: '↑ +3 cette semaine', color: 'text-orange bg-orange/10' },
                { icon: Activity, n: '4', label: "En cours d'entretien", trend: '↑ Actif', color: 'text-moonstone bg-moonstone/10' },
                { icon: FileText, n: '3', label: 'Offres actives', trend: '↑ 2 nouvelles cand.', color: 'text-gold bg-gold/10' },
                { icon: CheckCircle2, n: '2', label: 'Recrutements finalisés', trend: '↑ Ce mois', color: 'text-rose bg-rose/10' },
              ].map(({ icon: Icon, n, label, trend, color }) => (
                <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center mb-3', color)}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="font-display font-black text-jet text-2xl leading-none mb-1">{n}</div>
                  <div className="text-xs text-gray-500 leading-snug mb-1">{label}</div>
                  <div className="text-[11px] text-gray-400">{trend}</div>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recommended profiles */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h2 className="font-display font-black text-jet text-base mb-0.5">Profils recommandés</h2>
                <p className="text-xs text-gray-400 mb-4">Sélectionnés selon vos besoins actuels</p>
                <div className="space-y-4">
                  {DASH_RECOS.map((r) => (
                    <div key={r.nom} className="flex items-center gap-3">
                      <img src={r.avatar} alt={r.nom} className="w-10 h-10 rounded-xl object-cover bg-gray-100 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-semibold text-sm text-jet">{r.nom}</span>
                          {r.badges.includes('cert') && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-orange/10 text-orange text-[10px] font-bold">
                              <ShieldCheck className="w-3 h-3" />Certifié
                            </span>
                          )}
                          {r.badges.includes('vid') && (
                            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-moonstone/10 text-moonstone text-[10px] font-bold">
                              <Video className="w-3 h-3" />Vidéo
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-400 truncate">{r.role}</div>
                        <div className="flex gap-1 mt-1 flex-wrap">
                          {r.tags.map((t) => (
                            <span key={t} className="px-2 py-0.5 rounded-full bg-gray-100 text-[10px] text-gray-500">{t}</span>
                          ))}
                        </div>
                        <div className="text-[11px] text-gray-400 mt-0.5">{r.dispo}</div>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <Button variant="ghost" size="xs">Dossier</Button>
                        <Button variant="primary" size="xs">Contacter</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {/* Activity */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <h2 className="font-display font-black text-jet text-base mb-4">Activité récente</h2>
                  <div className="space-y-3">
                    {[
                      { icon: Users, text: 'Sarah K. a accepté votre demande', sub: 'Prompt Engineer · Déclic IA', time: '2h', color: 'text-moonstone bg-moonstone/10' },
                      { icon: FileText, text: 'Nouvelle candidature sur Prompt Engineer', sub: 'CDI · Île-de-France', time: '5h', color: 'text-orange bg-orange/10' },
                      { icon: CheckCircle2, text: 'Thomas R. a rejoint votre équipe', sub: 'Prompt Engineer · CDI', time: '3j', color: 'text-rose bg-rose/10' },
                    ].map(({ icon: Icon, text, sub, time, color }) => (
                      <div key={text} className="flex items-start gap-3">
                        <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5', color)}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-jet leading-snug">{text}</div>
                          <div className="text-xs text-gray-400">{sub}</div>
                        </div>
                        <span className="text-[11px] text-gray-400 shrink-0">{time}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Active offers */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <h2 className="font-display font-black text-jet text-base mb-4">Offres actives</h2>
                  <div className="space-y-3">
                    {[
                      { abbr: 'BNP', title: 'Prompt Engineer Senior H/F', sub: 'CDI · Île-de-France', vues: 284, cand: 12, status: 'Live', job: 'Prompt Engineer H/F' },
                      { abbr: 'SaaS', title: 'AI Content Manager H/F', sub: 'Freelance · Remote', vues: 156, cand: 7, status: 'Révision', job: 'AI Content H/F' },
                    ].map(({ abbr, title, sub, vues, cand, status, job }) => (
                      <div key={title} className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center text-orange font-display font-black text-xs shrink-0">{abbr}</div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-jet truncate">{title}</div>
                          <div className="text-xs text-gray-400">{sub}</div>
                          <div className="flex gap-3 text-[11px] text-gray-400 mt-0.5">
                            <span>Vues: <b className="text-jet">{vues}</b></span>
                            <span>Cand: <b className="text-jet">{cand}</b></span>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <span className={cn(
                            'text-[10px] font-bold px-2 py-0.5 rounded-full',
                            status === 'Live' ? 'bg-emerald-100 text-emerald-600' : 'bg-gold/10 text-gold',
                          )}>{status}</span>
                          <button onClick={() => setBoostJob(job)} className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange hover:text-orange-dark transition-colors">
                            <TrendingUp className="w-3 h-3" />Boost
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'talents' && (
          <div>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div>
                <h1 className="font-display font-black text-jet text-2xl">Talents disponibles</h1>
                <p className="text-sm text-gray-400 mt-0.5">850 profils évalués et validés</p>
              </div>
              <Button variant="ghost" size="md" onClick={() => router.push('/talents')}>
                Recherche avancée
              </Button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {PROFILS.slice(0, 3).map((p) => <TalentCard key={p.nom} profil={p} />)}
            </div>
          </div>
        )}

        {tab === 'pipeline' && (
          <div>
            <h1 className="font-display font-black text-jet text-2xl mb-1">Pipeline de recrutement</h1>
            <p className="text-sm text-gray-400 mb-6">Suivez vos candidats étape par étape</p>
            <div className="flex gap-4 overflow-x-auto pb-4">
              {PIPELINE_COLS.map(({ label, count, color, cards }) => (
                <div key={label} className="shrink-0 w-56 bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-jet">{label}</span>
                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', color)}>{count}</span>
                  </div>
                  <div className="space-y-2">
                    {cards.map(({ name, role, cert }) => (
                      <div key={name} className="bg-[#F6F3EF] rounded-xl p-3">
                        <div className="text-sm font-semibold text-jet">{name}</div>
                        <div className="text-xs text-gray-400 mt-0.5">{role}</div>
                        <span className={cn(
                          'inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold',
                          cert ? 'bg-orange/10 text-orange' : 'bg-moonstone/10 text-moonstone',
                        )}>
                          {cert ? 'Déclic IA' : 'Évalué'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'offres' && (
          <div>
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div>
                <h1 className="font-display font-black text-jet text-2xl">Mes offres actives</h1>
                <p className="text-sm text-gray-400 mt-0.5">3 offres publiées</p>
              </div>
              <Button variant="primary" size="md" onClick={() => router.push('/annonce')}>
                <Plus className="w-4 h-4" />Publier une offre
              </Button>
            </div>
            <div className="space-y-4">
              {[
                { abbr: 'BNP', org: 'BNP Paribas', title: 'Prompt Engineer Senior H/F', type: 'CDI', remun: '55 000 – 70 000 € / an', req: 'Profil évalué requis', vues: 284, cand: 12, status: 'Live', job: 'Prompt Engineer H/F' },
                { abbr: 'SaaS', org: 'Startup SaaS', title: 'AI Content Manager H/F', type: 'Freelance', remun: '350 – 450 € / jour', req: 'Profil évalué requis', vues: 156, cand: 7, status: 'Révision', job: 'AI Content H/F' },
              ].map(({ abbr, org, title, type, remun, req, vues, cand, status, job }) => (
                <div key={title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex gap-4 items-start">
                  <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center text-orange font-display font-black text-sm shrink-0">{abbr}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div>
                        <h3 className="font-display font-black text-jet text-base">{title}</h3>
                        <p className="text-sm text-gray-400">{org} · <span className="font-semibold text-jet">{req}</span></p>
                      </div>
                      <span className={cn(
                        'text-[11px] font-bold px-2.5 py-1 rounded-full shrink-0',
                        status === 'Live' ? 'bg-emerald-100 text-emerald-600' : 'bg-gold/10 text-gold',
                      )}>{status}</span>
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-gray-100 text-xs font-semibold text-gray-600">{type}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-orange/10 text-xs font-semibold text-orange">{remun}</span>
                    </div>
                    <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
                      <div className="flex gap-4 text-xs text-gray-400">
                        <span>Vues: <b className="text-jet">{vues}</b></span>
                        <span>Candidatures: <b className="text-jet">{cand}</b></span>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => setBoostJob(job)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange border border-orange/30 px-3 py-1.5 rounded-lg hover:bg-orange/5 transition-colors">
                          <TrendingUp className="w-3.5 h-3.5" />Booster
                        </button>
                        <Button variant="ghost" size="xs">Gérer</Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <BoostModal job={boostJob} onClose={() => setBoostJob(null)} />
    </div>
  );
}
