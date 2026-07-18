'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard, User, FileText, MessageSquare, LogOut,
  Eye, MessageCircle, Video, ShieldCheck, CheckCircle2, PlusCircle,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type Tab = 'overview' | 'profil' | 'offres' | 'messages';

function CChip({ children, defaultOn = false }: { children: React.ReactNode; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <button
      onClick={() => setOn(o => !o)}
      className={cn(
        'px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200',
        on
          ? 'bg-orange text-white border-orange'
          : 'bg-white text-gray-500 border-gray-200 hover:border-orange/40 hover:text-orange',
      )}
    >
      {children}
    </button>
  );
}

function ToggleRow({ title, desc, id, defaultChecked = false }: { title: string; desc: string; id: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-jet">{title}</p>
        <p className="text-xs text-gray-400 mt-0.5 leading-snug">{desc}</p>
      </div>
      <label className="relative shrink-0 inline-flex items-center cursor-pointer">
        <input type="checkbox" id={id} defaultChecked={defaultChecked} className="sr-only peer" />
        <div className="w-9 h-5 bg-gray-200 rounded-full peer peer-checked:bg-orange transition-colors duration-200 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
      </label>
    </div>
  );
}

function StepDone({ label, status }: { label: string; status: string }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
      <span className="text-sm text-jet flex-1">{label}</span>
      <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">{status}</span>
    </div>
  );
}

function StepTodo({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <PlusCircle className="w-4 h-4 text-gray-300 shrink-0" />
      <span className="text-sm text-gray-400 flex-1">{label}</span>
      <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">À compléter</span>
    </div>
  );
}

const MATCH_OFFERS = [
  {
    abbr: 'BNP',
    title: 'Prompt Engineer Senior H/F',
    meta: 'BNP Paribas · CDI · Île-de-France · 55 000 – 70 000 €/an',
    tags: ['CDI', 'Prompt Engineering', 'RAG'],
    score: 96,
  },
  {
    abbr: 'SaaS',
    title: 'AI Content Manager H/F',
    meta: 'Startup SaaS · Freelance · 100% Remote · 350 – 450 €/j',
    tags: ['Freelance', 'Remote', '3 mois'],
    score: 88,
  },
  {
    abbr: 'CAP',
    title: 'Expert Prompt Engineering',
    meta: 'Capgemini · CDI · Paris · 60 000 – 75 000 €/an',
    tags: ['CDI', 'Grande entreprise'],
    score: 82,
  },
];

function MatchCard({ abbr, title, meta, tags, score, showVoir = true }: {
  abbr: string; title: string; meta: string; tags: string[]; score: number; showVoir?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-white hover:shadow-sm transition-shadow">
      <div className="w-12 h-12 rounded-xl bg-orange/10 text-orange font-display font-black text-sm flex items-center justify-center shrink-0">
        {abbr}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-display font-black text-jet text-sm leading-tight">{title}</p>
        <p className="text-xs text-gray-400 mt-0.5 mb-2">{meta}</p>
        <div className="flex flex-wrap gap-1">
          {tags.map(t => (
            <span key={t} className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[10px] font-medium">{t}</span>
          ))}
        </div>
      </div>
      <div className="shrink-0 text-right flex flex-col items-end gap-2">
        <div>
          <div className="font-display font-black text-orange text-lg leading-none">{score}%</div>
          <div className="text-[10px] text-gray-400">matching</div>
        </div>
        <div className="flex gap-1.5">
          {showVoir && (
            <button className="text-[11px] px-2.5 py-1 rounded-lg border border-gray-200 text-gray-600 hover:border-orange/40 hover:text-orange transition-colors">
              Voir
            </button>
          )}
          <button className="text-[11px] px-2.5 py-1 rounded-lg bg-orange text-white hover:bg-orange-dark transition-colors">
            Postuler
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CandidatPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('overview');

  const NavItem = ({ t, label, icon: Icon, badge }: { t: Tab; label: string; icon: React.ElementType; badge?: React.ReactNode }) => (
    <button
      onClick={() => setTab(t)}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
        tab === t
          ? 'bg-orange/10 text-orange'
          : 'text-gray-500 hover:bg-gray-100 hover:text-jet',
      )}
    >
      <Icon className="w-4 h-4 shrink-0" />
      <span className="flex-1 text-left">{label}</span>
      {badge}
    </button>
  );

  return (
    <div className="pt-[68px] min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col w-56 fixed left-0 top-[68px] bottom-0 bg-white border-r border-gray-100 z-20">
          {/* Brand */}
          <div className="px-4 py-5 border-b border-gray-50">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-orange flex items-center justify-center text-white font-display font-black text-sm">L</div>
              <span className="font-display font-black text-jet text-sm">La Source IA</span>
            </div>
            <p className="text-[11px] text-gray-400 mt-1 ml-9">Espace candidat</p>
          </div>

          {/* Nav */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-3 mb-2">Mon espace</p>
            <NavItem t="overview" label="Tableau de bord" icon={LayoutDashboard} />
            <NavItem t="profil" label="Mon profil" icon={User} />
            <NavItem
              t="offres"
              label="Offres matchées"
              icon={FileText}
              badge={<span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-orange text-white">8</span>}
            />
            <NavItem
              t="messages"
              label="Messages"
              icon={MessageSquare}
              badge={<span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-gray-200 text-gray-600">3</span>}
            />

            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-3 pt-4 mb-2">Compte</p>
            <button
              onClick={() => router.push('/')}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-jet transition-all duration-200"
            >
              <LogOut className="w-4 h-4 shrink-0" />
              Se déconnecter
            </button>
          </nav>

          {/* Footer */}
          <div className="px-4 py-4 border-t border-gray-50 flex items-center gap-3">
            <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" className="w-8 h-8 rounded-lg object-cover shrink-0" />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-jet truncate">Sarah K.</p>
              <p className="text-[11px] text-gray-400 truncate">Prompt Engineer</p>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 md:ml-56 p-5 md:p-8 min-w-0">

          {/* ── OVERVIEW ── */}
          {tab === 'overview' && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                  <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="" className="w-16 h-16 rounded-xl object-cover shrink-0" />
                  <div>
                    <h1 className="font-display font-black text-jet text-xl leading-tight">Sarah K.</h1>
                    <p className="text-sm text-gray-400 mt-0.5">Prompt Engineer · Paris (Remote OK)</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-orange/10 text-orange text-[10px] font-bold">
                        <ShieldCheck className="w-3 h-3" />
                        Certifiée Déclic IA 2025
                      </span>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-moonstone/10 text-moonstone text-[10px] font-bold">
                        <Video className="w-3 h-3" />
                        Vidéo en ligne
                      </span>
                    </div>
                  </div>
                </div>
                <Button variant="primary" size="sm" onClick={() => setTab('profil')}>
                  Modifier mon profil
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { icon: Eye, color: 'orange', n: '284', label: 'Vues de votre profil', trend: '↑ +48 cette semaine' },
                  { icon: MessageCircle, color: 'moonstone', n: '3', label: 'Entreprises intéressées', trend: '↑ +1 aujourd\'hui' },
                  { icon: FileText, color: 'gold', n: '8', label: 'Offres qui vous matchent', trend: '↑ Nouvelles offres' },
                  { icon: Video, color: 'rose', n: '', label: 'Vidéo de présentation', trend: 'Visible aux recruteurs', text: 'En ligne' },
                ].map(({ icon: Icon, color, n, label, trend, text }) => (
                  <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <div className={cn(
                      'w-9 h-9 rounded-xl flex items-center justify-center mb-3',
                      color === 'orange' && 'bg-orange/10 text-orange',
                      color === 'moonstone' && 'bg-moonstone/10 text-moonstone',
                      color === 'gold' && 'bg-[#E0992B]/10 text-[#E0992B]',
                      color === 'rose' && 'bg-rose/10 text-rose',
                    )}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="font-display font-black text-jet text-2xl leading-none">{text ?? n}</div>
                    <div className="text-xs text-gray-400 mt-1">{label}</div>
                    <div className="text-[11px] text-gray-400 mt-1">{trend}</div>
                  </div>
                ))}
              </div>

              {/* 2-col */}
              <div className="grid lg:grid-cols-2 gap-6 items-start">
                {/* Paramètres */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <h2 className="font-display font-black text-jet text-base mb-0.5">Mes paramètres de recherche</h2>
                  <p className="text-xs text-gray-400 mb-4">Contrôlez ce que voient les recruteurs et votre statut.</p>
                  <ToggleRow id="togDispo" defaultChecked title="Je suis disponible" desc="Votre profil apparaît dans les recherches des recruteurs" />
                  <ToggleRow id="togVid" defaultChecked title="Vidéo de présentation visible" desc="Les recruteurs peuvent visionner votre vidéo 90 secondes" />
                  <ToggleRow id="togPass" title='Mode "passif"' desc="Visible en recherche mais non activement en recherche d'emploi" />
                  <ToggleRow id="togAlerts" defaultChecked title="Alertes email offres matchées" desc="Recevez les nouvelles offres correspondant à votre profil" />
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-jet mb-2">Type de poste recherché</p>
                    <div className="flex flex-wrap gap-2">
                      <CChip defaultOn>CDI</CChip>
                      <CChip>CDD</CChip>
                      <CChip defaultOn>Freelance</CChip>
                      <CChip>Alternance</CChip>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-jet mb-2">Disponibilité</p>
                    <select className="w-full text-xs border border-gray-200 rounded-lg px-3 py-2 text-gray-600 outline-none focus:border-orange bg-white" defaultValue="Disponible immédiatement">
                      <option>Disponible immédiatement</option>
                      <option>Dans 2 semaines</option>
                      <option>Dans 1 mois</option>
                      <option>Dans 2+ mois</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-5">
                  {/* Profile completion */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <h2 className="font-display font-black text-jet text-base mb-0.5">Complétude du profil</h2>
                    <p className="text-xs text-gray-400 mb-4">Un profil complet est 3x plus visible par les recruteurs</p>
                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-gray-400">Score global</span>
                        <span className="font-bold text-orange">78%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-orange rounded-full" style={{ width: '78%' }} />
                      </div>
                    </div>
                    <div className="divide-y divide-gray-50">
                      <StepDone label="Informations personnelles" status="Complété" />
                      <StepDone label="Évaluation technique IA" status="92/100" />
                      <StepDone label="Certification Déclic IA" status="Validée" />
                      <StepDone label="Vidéo de présentation" status="En ligne" />
                      <StepTodo label="Portfolio / GitHub" />
                      <StepTodo label="Lettre de motivation type" />
                    </div>
                  </div>

                  {/* Activity */}
                  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                    <h2 className="font-display font-black text-jet text-base mb-4">Activité récente</h2>
                    <div className="space-y-3">
                      {[
                        { icon: Eye, color: 'orange', title: 'BNP Paribas a consulté votre profil', sub: 'Prompt Engineer Senior', time: '2h' },
                        { icon: MessageCircle, color: 'moonstone', title: 'Nouveau message de Capgemini', sub: 'Proposition de mission freelance', time: 'hier' },
                        { icon: Video, color: 'rose', title: 'Votre vidéo a été regardée 14 fois', sub: 'Cette semaine', time: '3j' },
                      ].map(({ icon: Icon, color, title, sub, time }) => (
                        <div key={title} className="flex items-start gap-3">
                          <div className={cn(
                            'w-8 h-8 rounded-lg flex items-center justify-center shrink-0',
                            color === 'orange' && 'bg-orange/10 text-orange',
                            color === 'moonstone' && 'bg-moonstone/10 text-moonstone',
                            color === 'rose' && 'bg-rose/10 text-rose',
                          )}>
                            <Icon className="w-3.5 h-3.5" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-jet leading-tight">{title}</p>
                            <p className="text-xs text-gray-400">{sub}</p>
                          </div>
                          <span className="text-[11px] text-gray-400 shrink-0">{time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Match offers */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h2 className="font-display font-black text-jet text-base mb-0.5">Offres qui vous correspondent</h2>
                <p className="text-xs text-gray-400 mb-4">Sélectionnées par nos experts en fonction de votre profil et vos préférences</p>
                <div className="space-y-3">
                  {MATCH_OFFERS.map(o => <MatchCard key={o.abbr} {...o} />)}
                </div>
              </div>
            </div>
          )}

          {/* ── PROFIL ── */}
          {tab === 'profil' && (
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="font-display font-black text-jet text-xl">Mon profil</h1>
                  <p className="text-sm text-gray-400 mt-0.5">Informations visibles par les recruteurs</p>
                </div>
                <Button variant="primary" size="sm">Sauvegarder</Button>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h2 className="font-display font-black text-jet text-base mb-4">Informations personnelles</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Prénom', value: 'Sarah', col: false },
                    { label: 'Nom', value: 'K.', col: false },
                    { label: 'Titre du profil', value: 'Prompt Engineer Senior', col: false },
                    { label: 'Localisation', value: 'Paris (Remote OK)', col: false },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <label className="block text-xs font-semibold text-gray-500 mb-1.5">{label}</label>
                      <input
                        type="text"
                        defaultValue={value}
                        className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 text-jet placeholder-gray-400 outline-none focus:border-orange focus:ring-2 focus:ring-orange/10 transition-all"
                      />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5">Présentation visible sur votre profil</label>
                    <textarea
                      defaultValue="Expert en Prompt Engineering avec 4 ans d'expérience sur des projets IA enterprise. Spécialisée en architecture RAG, fine-tuning et intégration de LLMs dans des systèmes complexes."
                      rows={4}
                      className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 text-jet placeholder-gray-400 outline-none focus:border-orange focus:ring-2 focus:ring-orange/10 transition-all resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h2 className="font-display font-black text-jet text-base mb-4">Compétences IA</h2>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5">Outils et technologies maîtrisés</label>
                <input
                  type="text"
                  defaultValue="ChatGPT, Claude, Midjourney, LangChain, RAG, Pinecone, Python"
                  className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 text-jet outline-none focus:border-orange focus:ring-2 focus:ring-orange/10 transition-all"
                />
              </div>

              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                <h2 className="font-display font-black text-jet text-base mb-4">Vidéo de présentation</h2>
                <div className="bg-gray-50 rounded-xl p-6 text-center">
                  <div className="w-12 h-12 rounded-xl bg-moonstone/10 flex items-center justify-center text-moonstone mx-auto mb-3">
                    <Video className="w-6 h-6" />
                  </div>
                  <p className="font-display font-black text-jet text-sm mb-1">Votre vidéo est en ligne</p>
                  <p className="text-xs text-gray-400 mb-4">Durée : 1 min 24 sec · Vue 47 fois cette semaine</p>
                  <div className="flex gap-2 justify-center">
                    <button className="text-sm px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:border-orange/40 hover:text-orange transition-colors">
                      Remplacer
                    </button>
                    <button className="text-sm px-4 py-2 rounded-xl bg-rose text-white hover:opacity-90 transition-opacity">
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── OFFRES ── */}
          {tab === 'offres' && (
            <div className="space-y-4">
              <div>
                <h1 className="font-display font-black text-jet text-xl">Offres matchées</h1>
                <p className="text-sm text-gray-400 mt-0.5">8 offres correspondent à votre profil</p>
              </div>
              <div className="space-y-3">
                {MATCH_OFFERS.map(o => <MatchCard key={o.abbr} {...o} showVoir={false} />)}
              </div>
            </div>
          )}

          {/* ── MESSAGES ── */}
          {tab === 'messages' && (
            <div className="space-y-4">
              <div>
                <h1 className="font-display font-black text-jet text-xl">Messages</h1>
                <p className="text-sm text-gray-400 mt-0.5">3 conversations actives</p>
              </div>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm divide-y divide-gray-50">
                {[
                  { abbr: 'BNP', name: 'BNP Paribas — RH', preview: '"Bonjour Sarah, nous avons bien consulté votre profil et…"', time: 'il y a 2h', unread: true },
                  { abbr: 'CAP', name: 'Capgemini — Recrutement', preview: '"Merci pour votre intérêt. Nous aimerions vous proposer…"', time: 'hier', unread: true },
                  { abbr: 'LSI', name: 'Équipe La Source IA', preview: '"Votre profil est complet à 78%. Ajoutez votre portfolio pour augmenter…"', time: '3j', unread: false },
                ].map(({ abbr, name, preview, time, unread }) => (
                  <div key={abbr} className="flex items-start gap-4 p-4 hover:bg-gray-50 cursor-pointer transition-colors">
                    <div className="w-10 h-10 rounded-xl bg-orange/10 text-orange font-display font-black text-xs flex items-center justify-center shrink-0">
                      {abbr}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-jet">{name}</p>
                      <p className="text-xs text-gray-400 mt-0.5 italic truncate">{preview}</p>
                    </div>
                    <div className="shrink-0 flex flex-col items-end gap-2">
                      <span className="text-[11px] text-gray-400">{time}</span>
                      {unread && <span className="w-2 h-2 rounded-full bg-orange" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
