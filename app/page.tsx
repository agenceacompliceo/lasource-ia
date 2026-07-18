import Link from 'next/link';
import {
  CheckCircle2, Users, ShieldCheck, BadgeCheck, Video, Clock,
  Layers, Star, Target, Search as SearchIcon, Brain, Lightbulb,
  Check, XCircle, HeartHandshake, ArrowRight, MapPin, Briefcase,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Section } from '@/components/blocks/section';
import { TalentCard } from '@/components/blocks/talent-card';
import { StatsGrid } from '@/components/blocks/stats-grid';
import { HeroSearch } from '@/components/blocks/hero-search';
import { PROFILS } from '@/data/candidats';
import { cn } from '@/lib/utils';

// ── Static data ────────────────────────────────────────────────────────────

const TICKER = [
  'Prompt Engineer Senior · Paris',
  'AI Content Manager · Remote',
  'AI Automation Specialist · Lyon',
  'Data Analyst IA · Bordeaux',
  'Chaque candidat validé par un expert IA',
];

type Accent = 'orange' | 'moonstone' | 'gold' | 'rose';

const WHY_ITEMS: {
  icon: React.ComponentType<{ className?: string }>;
  accent: Accent;
  title: string;
  desc: string;
}[] = [
  { icon: CheckCircle2, accent: 'orange',    title: 'Tests techniques IA réels',           desc: 'Pas une case à cocher. Un vrai test noté par des experts IA.' },
  { icon: Users,        accent: 'moonstone', title: 'Entretien humain obligatoire',         desc: 'Compétences, personnalité, motivation vérifiées en visio avant mise en relation.' },
  { icon: ShieldCheck,  accent: 'gold',      title: 'Zéro CV gonflé',                       desc: "Certifications et expériences contrôlées. Ce que vous lisez, c'est la réalité." },
  { icon: BadgeCheck,   accent: 'orange',    title: 'Certification Déclic IA',              desc: "Le seul label IA reconnu en France. Une formation intensive, un jury d'experts." },
  { icon: Video,        accent: 'rose',      title: 'Vidéo de présentation',                desc: 'Certains candidats proposent une vidéo 90s. Optionnelle mais souvent décisive.' },
  { icon: Clock,        accent: 'moonstone', title: 'Du besoin au premier entretien en 48h', desc: 'Le temps que vous triez, vos concurrents signaient déjà. Avec nous, vous signez.' },
  { icon: Layers,       accent: 'orange',    title: "100% dédié à l'IA",                   desc: "Ce n'est pas une catégorie de plus. C'est tout ce qu'on fait, depuis le premier jour." },
  { icon: Star,         accent: 'gold',      title: "La qualité qui s'impose",              desc: "850 talents d'exception valent infiniment mieux que 50 000 profils au hasard." },
];

const ENTREPRISE_ITEMS = [
  "L'IA, c'est notre métier. Pas celui de vos RH.",
  'CDI, CDD, Freelance — le bon profil au bon moment',
  'Chaque candidat testé et entretenu avant vous',
  'Réduisez votre temps de recrutement de 80 %',
  'Un conseiller dédié vous répond sous 24h',
];

const CANDIDAT_ITEMS = [
  "Visibilité auprès d'entreprises qui comprennent l'IA",
  "Une évaluation qui prouve vos vraies compétences",
  'Certification Déclic IA pour vous démarquer',
  'Vidéo de présentation — optionnelle, souvent décisive',
  'La référence IA en France — soyez-en',
];

const DIFF_ROWS = [
  { good: false, label: 'Plateformes généralistes', text: 'Des milliers de CV non vérifiés à trier pendant des semaines' },
  { good: false, label: 'Plateformes généralistes', text: "Vos RH évaluent des compétences IA qu'ils ne maîtrisent pas" },
  { good: true,  label: 'La Source IA',             text: '3 à 5 profils validés par nos experts IA, prêts à rencontrer' },
  { good: true,  label: 'La Source IA',             text: 'Spécialistes IA. Références vérifiées. Entretien visio réalisé.' },
];

const VALUES_ITEMS: { icon: React.ComponentType<{ className?: string }>; title: string; desc: string }[] = [
  { icon: Target,          title: 'Sélection rigoureuse',    desc: 'Seuls les meilleurs profils' },
  { icon: SearchIcon,      title: 'Transparence totale',     desc: 'Profils vérifiés, processus clairs' },
  { icon: Star,            title: 'Qualité avant tout',      desc: '850 talents valent 50 000 CV' },
  { icon: HeartHandshake,  title: 'Confiance durable',       desc: 'Relations long terme talents/entreprises' },
  { icon: Brain,           title: 'Expertise IA réelle',     desc: "L'IA de l'intérieur, pas en théorie" },
  { icon: Lightbulb,       title: 'Recrutement intelligent', desc: 'Moins de temps perdu, plus de valeur' },
];

const JOBS = [
  { logo: 'BNP',  color: 'bg-orange/10 text-orange',       title: 'Prompt Engineer Senior H/F', company: 'BNP Paribas',    loc: 'Île-de-France', contrat: 'CDI',       salary: '55 000 – 70 000 € / an', daysAgo: 2 },
  { logo: 'SAAS', color: 'bg-moonstone/10 text-moonstone', title: 'AI Content Manager H/F',     company: 'Startup SaaS',   loc: '100 % Remote',   contrat: 'Freelance', salary: '350 – 450 € / jour',     daysAgo: 1 },
  { logo: 'CAP',  color: 'bg-jet/10 text-jet',             title: 'AI Automation Specialist H/F', company: 'Cabinet conseil', loc: 'Lyon - 69',    contrat: 'CDD 6 mois', salary: '42 000 – 52 000 € / an', daysAgo: 4 },
];

// ── Accent helpers ────────────────────────────────────────────────────────

const accentText: Record<Accent, string> = {
  orange:    'text-orange',
  moonstone: 'text-moonstone',
  gold:      'text-gold',
  rose:      'text-rose',
};

const accentBg: Record<Accent, string> = {
  orange:    'bg-orange/10',
  moonstone: 'bg-moonstone/10',
  gold:      'bg-gold/10',
  rose:      'bg-rose/10',
};

// ── Page ──────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main>

      {/* ── HERO ── */}
      <section className="relative min-h-[620px] md:min-h-[700px] overflow-hidden bg-surface">
        <div className="absolute inset-0 bg-hero-svg bg-cover bg-center opacity-60" />
        <div className="absolute inset-0 bg-hero-radial" />
        <div className="absolute inset-0 bg-hero-radial-2" />

        {/* Floating stat cards — desktop only */}
        <div className="hidden lg:flex absolute left-[3%] top-[32%] flex-col gap-1 bg-white/90 backdrop-blur-sm border border-white/60 rounded-2xl px-5 py-4 shadow-orange min-w-[172px]">
          <div className="text-xs font-semibold text-gray-400">Talents disponibles</div>
          <div className="font-display font-black text-3xl text-orange">850+</div>
        </div>
        <div className="hidden lg:flex absolute right-[3%] top-[22%] items-center gap-3 bg-white/90 backdrop-blur-sm border border-white/60 rounded-2xl px-4 py-3 shadow-orange">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="w-9 h-9 rounded-full object-cover" src="https://randomuser.me/api/portraits/women/44.jpg" alt="Sarah K." />
          <div>
            <div className="text-sm font-semibold text-jet">Sarah K.</div>
            <div className="text-xs text-gray-400">Prompt Engineer · validé</div>
          </div>
        </div>
        <div className="hidden lg:flex absolute left-[5%] bottom-[24%] flex-col gap-1 bg-white/90 backdrop-blur-sm border border-white/60 rounded-2xl px-5 py-4 shadow-moonstone min-w-[172px]">
          <div className="text-xs font-semibold text-gray-400">Missions publiées</div>
          <div className="font-display font-black text-3xl text-moonstone">1 247</div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-site mx-auto px-6 pt-28 md:pt-36 pb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-orange/8 border border-orange/20 rounded-full px-4 py-2 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-orange shrink-0" />
              <span className="text-xs font-bold text-orange tracking-[0.08em] uppercase">
                La référence IA du recrutement en France
              </span>
            </div>
            <h1 className="font-display font-black text-4xl md:text-[56px] leading-[1.05] tracking-tight text-jet mb-5">
              Votre prochain expert IA<br />vous attend.<br />
              <em className="not-italic bg-orange-text bg-clip-text text-transparent">Validé. Testé. Prêt.</em>
            </h1>
            <p className="text-base md:text-lg text-gray-500 leading-relaxed mb-8 max-w-xl">
              Pendant que vos concurrents trient des centaines de CV, vous rencontrez directement les meilleurs. Nos experts IA ont déjà fait le travail.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" size="lg" asChild>
                <Link href="/contact">Parler à un conseiller</Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/candidat">Je suis candidat</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        <div className="relative z-10 max-w-site mx-auto px-6 pb-16 md:pb-20">
          <HeroSearch />
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="overflow-hidden bg-white border-y border-gray-100 py-4">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="inline-flex items-center gap-3 mr-10 text-sm font-medium text-gray-400">
              <span className="w-1.5 h-1.5 rounded-full bg-orange shrink-0 opacity-60" />
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ── KEY DIFF QUOTE ── */}
      <section className="max-w-3xl mx-auto px-6 mt-24 text-center">
        <p className="text-xl md:text-2xl font-semibold text-jet leading-relaxed">
          Vos RH sont brillants. Évaluer un expert IA, c&apos;est un autre métier.{' '}
          <em className="not-italic text-orange">Le nôtre.</em>
          <br />
          On filtre, on teste, on valide — vous rencontrez les meilleurs.
        </p>
        <p className="mt-4 text-sm text-gray-400 max-w-lg mx-auto">
          Zéro CV à trier. Zéro perte de temps. Uniquement des talents qui valent votre attention.
        </p>
      </section>

      {/* ── STATS ── */}
      <Section size="md" className="mt-16">
        <StatsGrid />
      </Section>

      {/* ── POURQUOI LA SOURCE IA ── */}
      <Section
        eyebrow="Pourquoi La Source IA"
        title="Moins de candidatures. Bien meilleurs candidats."
        subtitle="On ne veut pas être le plus grand. On veut être le plus fiable. Chaque talent passe par nos mains avant les vôtres."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WHY_ITEMS.map(({ icon: Icon, accent, title, desc }) => (
            <div
              key={title}
              className="bg-white border border-gray-100 rounded-2xl p-5 flex flex-col gap-3 hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', accentBg[accent])}>
                <Icon className={cn('w-5 h-5', accentText[accent])} />
              </div>
              <div>
                <div className="font-semibold text-sm text-jet mb-1 leading-snug">{title}</div>
                <div className="text-xs text-gray-400 leading-relaxed">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── SPLIT: ENTREPRISES / CANDIDATS ── */}
      <Section size="md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Entreprises - dark */}
          <div className="relative bg-jet rounded-3xl p-8 md:p-10 overflow-hidden">
            <div className="absolute inset-0 bg-hero-radial opacity-30" />
            <div className="relative z-10">
              <div className="text-xs font-bold text-orange tracking-[0.12em] uppercase mb-3">Pour les entreprises</div>
              <h3 className="font-display font-black text-2xl text-white leading-tight mb-2">
                Arrêtez de chercher.<br />Commencez à choisir.
              </h3>
              <ul className="flex flex-col gap-2.5 mt-5 mb-8">
                {ENTREPRISE_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/70">
                    <Check className="w-4 h-4 shrink-0 mt-0.5 text-orange" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="primary" size="md" asChild>
                <Link href="/contact">Parler à un conseiller</Link>
              </Button>
            </div>
          </div>

          {/* Candidats - light */}
          <div className="relative bg-white border border-gray-100 rounded-3xl p-8 md:p-10 overflow-hidden">
            <div className="absolute inset-0 bg-hero-radial-2 opacity-40" />
            <div className="relative z-10">
              <div className="text-xs font-bold text-moonstone tracking-[0.12em] uppercase mb-3">Pour les candidats</div>
              <h3 className="font-display font-black text-2xl text-jet leading-tight mb-2">
                Vos compétences méritent<br />d&apos;être vues.
              </h3>
              <ul className="flex flex-col gap-2.5 mt-5 mb-8">
                {CANDIDAT_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-500">
                    <Check className="w-4 h-4 shrink-0 mt-0.5 text-moonstone" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button variant="moonstone" size="md" asChild>
                <Link href="/candidat">Mon espace candidat</Link>
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* ── NOTRE DIFFÉRENCE ── */}
      <Section size="md">
        <div className="relative bg-jet rounded-3xl overflow-hidden p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="absolute inset-0 bg-hero-radial opacity-20" />

          <div className="relative z-10">
            <div className="text-xs font-bold text-moonstone tracking-[0.12em] uppercase mb-3">Notre différence</div>
            <h2 className="font-display font-black text-3xl md:text-4xl text-white leading-tight mb-4">
              Les autres vous noient.<br />Nous, on filtre.
            </h2>
            <p className="text-sm text-white/50 leading-relaxed">
              Vos RH ne peuvent pas devenir experts IA du jour au lendemain. Nous, c&apos;est ce qu&apos;on fait depuis le premier jour. Et on est devenus incontournables pour ça.
            </p>
          </div>

          <div className="relative z-10 flex flex-col gap-3">
            {DIFF_ROWS.map(({ good, label, text }) => (
              <div
                key={text}
                className={cn(
                  'flex items-start gap-3 rounded-xl p-4 border',
                  good ? 'bg-orange/10 border-orange/20' : 'bg-white/5 border-white/10'
                )}
              >
                {good
                  ? <CheckCircle2 className="w-4 h-4 text-orange shrink-0 mt-0.5" />
                  : <XCircle className="w-4 h-4 text-rose shrink-0 mt-0.5" />
                }
                <div>
                  <div className={cn('text-xs font-bold mb-0.5', good ? 'text-orange' : 'text-gray-400')}>{label}</div>
                  <div className="text-xs text-white/70 leading-relaxed">{text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── NOS VALEURS ── */}
      <Section eyebrow="Nos valeurs" title="Ce en quoi nous croyons.">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {VALUES_ITEMS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white border border-gray-100 rounded-2xl p-5 text-center hover:-translate-y-1 hover:shadow-md transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-xl bg-orange/8 flex items-center justify-center mx-auto mb-3">
                <Icon className="w-5 h-5 text-orange" />
              </div>
              <div className="font-semibold text-sm text-jet mb-1">{title}</div>
              <div className="text-xs text-gray-400">{desc}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── TALENTS ── */}
      <Section size="md">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-bold text-orange tracking-[0.12em] uppercase mb-1">Talents disponibles</div>
            <h2 className="font-display font-black text-2xl text-jet">Profils évalués et certifiés</h2>
            <p className="text-sm text-gray-400 mt-1">Testés, rencontrés et validés avant toute mise en relation</p>
          </div>
          <Link
            href="/talents"
            className="text-sm font-semibold text-orange hover:text-orange-dark transition-colors inline-flex items-center gap-1 shrink-0"
          >
            Voir tous les profils
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROFILS.map((p) => (
            <TalentCard key={p.nom} profil={p} />
          ))}
        </div>
      </Section>

      {/* ── OFFRES ── */}
      <Section size="md">
        <div className="flex items-end justify-between mb-8">
          <div>
            <div className="text-xs font-bold text-orange tracking-[0.12em] uppercase mb-1">Offres publiées</div>
            <h2 className="font-display font-black text-2xl text-jet">CDI, CDD et Freelance IA</h2>
          </div>
          <span className="text-sm font-semibold text-orange inline-flex items-center gap-1 cursor-pointer shrink-0 hover:text-orange-dark transition-colors">
            Toutes les offres
            <ArrowRight className="w-4 h-4" />
          </span>
        </div>
        <div className="flex flex-col gap-3">
          {JOBS.map((job) => (
            <div
              key={job.title}
              className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
            >
              <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center font-display font-black text-sm shrink-0', job.color)}>
                {job.logo}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-jet text-sm mb-1">{job.title}</div>
                <div className="text-xs text-gray-400 mb-2">
                  {job.company} · <span className="font-semibold text-orange">Profil évalué requis</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-50 border border-gray-100 rounded-full px-2.5 py-0.5">
                    <MapPin className="w-2.5 h-2.5" />{job.loc}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-gray-500 bg-gray-50 border border-gray-100 rounded-full px-2.5 py-0.5">
                    <Briefcase className="w-2.5 h-2.5" />{job.contrat}
                  </span>
                  <span className="text-xs font-semibold text-orange bg-orange/5 border border-orange/15 rounded-full px-2.5 py-0.5">
                    {job.salary}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 shrink-0">
                <span className="text-xs text-gray-400">
                  il y a {job.daysAgo} jour{job.daysAgo > 1 ? 's' : ''}
                </span>
                <Button variant="secondary" size="sm" asChild>
                  <Link href="/recruteur">Voir l&apos;offre</Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── FORMATION CTA ── */}
      <section className="max-w-site mx-auto px-6 mt-24 mb-16">
        <div className="relative bg-jet rounded-3xl overflow-hidden px-8 md:px-14 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute inset-0 bg-hero-radial opacity-30" />
          <div className="relative z-10">
            <h2 className="font-display font-black text-3xl text-white mb-2">Formez-vous avec Déclic IA</h2>
            <p className="text-white/50 text-sm">
              Certification reconnue par l&apos;État · Éligible CPF · Prochaine session à Paris
            </p>
          </div>
          <Button variant="primary" size="lg" asChild className="relative z-10 shrink-0">
            <Link href="/formation">
              Voir les formations
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </Button>
        </div>
      </section>

    </main>
  );
}
