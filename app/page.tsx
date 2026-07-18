import Link from 'next/link';
import {
  CheckCircle2, XCircle, ArrowRight, MapPin, Briefcase, Check,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PROFILS } from '@/data/candidats';
import { cn } from '@/lib/utils';

// ── Static data ────────────────────────────────────────────────────────────

const CLIENTS = ['BNP Paribas', 'Engie', 'SNCF', 'Decathlon', 'Publicis', 'Sopra Steria'];

const STEPS = [
  {
    n: '01',
    title: 'Brief en 20 minutes',
    desc: 'On comprend votre besoin. Pas un formulaire — un échange humain avec un expert IA dédié.',
  },
  {
    n: '02',
    title: '3 à 5 profils validés',
    desc: 'Test technique noté, entretien visio réalisé, références contrôlées. Vous ne voyez que les meilleurs.',
  },
  {
    n: '03',
    title: 'Premier entretien sous 48h',
    desc: 'Pendant que vos concurrents trient des CV, vous rencontrez déjà votre futur expert.',
  },
];

const DIFF_L = [
  { label: 'Plateformes généralistes', text: "Des milliers de CV non vérifiés — vos RH évaluent des compétences IA qu'ils ne maîtrisent pas." },
  { label: 'Plateformes généralistes', text: "Des semaines de tri, des douzaines d'entretiens pour rien, un candidat qui part à 3 mois." },
];

const DIFF_R = [
  { label: 'La Source IA', text: '3 à 5 profils : testés, rencontrés, vérifiés. Vos experts IA ont déjà fait le travail.' },
  { label: 'La Source IA', text: 'Un conseiller dédié, 48h entre brief et premier entretien, garantie remplacement incluse.' },
];

const JOBS = [
  {
    initials: 'BNP',
    title: 'Prompt Engineer Senior H/F',
    company: 'BNP Paribas',
    loc: 'Île-de-France',
    contrat: 'CDI',
    salary: '55 000 – 70 000 € / an',
    daysAgo: 2,
  },
  {
    initials: 'SAA',
    title: 'AI Content Manager H/F',
    company: 'Startup SaaS',
    loc: '100 % Remote',
    contrat: 'Freelance',
    salary: '350 – 450 € / jour',
    daysAgo: 1,
  },
  {
    initials: 'CAP',
    title: 'AI Automation Specialist H/F',
    company: 'Cabinet conseil',
    loc: 'Lyon · 69',
    contrat: 'CDD 6 mois',
    salary: '42 000 – 52 000 € / an',
    daysAgo: 4,
  },
];

const INITIALS_COLORS: Record<string, string> = {
  'S': 'bg-orange/15 text-orange',
  'M': 'bg-moonstone/15 text-moonstone',
  'A': 'bg-gold/15 text-gold',
  'T': 'bg-jet-700 text-white/80',
};

function getInitialStyle(nom: string) {
  const first = nom[0];
  return INITIALS_COLORS[first] ?? 'bg-gray-100 text-gray-500';
}

// ── Page ──────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main>

      {/* ── HERO ── */}
      <section className="bg-jet min-h-[680px] flex items-center pt-[68px]">
        <div className="max-w-site mx-auto px-6 py-24 md:py-32 w-full grid grid-cols-1 md:grid-cols-[55fr_45fr] gap-12 md:gap-8 items-center">

          {/* Left col */}
          <div>
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-orange/80 mb-6">
              La référence française du recrutement IA
            </p>
            <h1 className="font-display font-black text-[clamp(48px,7vw,80px)] leading-[1.02] tracking-[-0.04em] text-white mb-6">
              Votre prochain<br />
              expert IA attend.<br />
              <span className="text-orange">Validé.</span>
            </h1>
            <p className="text-white/50 text-[17px] leading-[1.65] mb-10 max-w-[480px]">
              Nos spécialistes testent, rencontrent et certifient chaque candidat avant vous.
              Vous rencontrez les meilleurs — c'est tout.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button variant="primary" size="lg" asChild>
                <Link href="/contact">Parler à un conseiller</Link>
              </Button>
              <Link
                href="/candidat"
                className="text-white/60 text-sm font-medium hover:text-white transition-colors underline underline-offset-4"
              >
                Je suis candidat
              </Link>
            </div>
          </div>

          {/* Right col — mono stat */}
          <div className="flex flex-col items-start md:items-end gap-2">
            <span className="font-mono font-bold text-[clamp(80px,12vw,140px)] leading-none text-orange/20 select-none tracking-tighter">
              48h
            </span>
            <p className="font-mono text-xs text-white/30 tracking-[0.08em] uppercase text-right">
              du brief au premier entretien
            </p>
          </div>

        </div>
      </section>

      {/* ── PROOF BAR ── */}
      <div className="bg-[#F6F3EF] border-y border-gray-200">
        <div className="max-w-site mx-auto px-6 py-5 flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="text-xs font-mono tracking-[0.1em] uppercase text-gray-400">Ils nous font confiance</span>
          {CLIENTS.map((c) => (
            <span key={c} className="text-sm font-semibold text-gray-400">{c}</span>
          ))}
        </div>
      </div>

      {/* ── PROCESS ── */}
      <section className="max-w-site mx-auto px-6 py-24">
        <p className="font-mono text-xs tracking-[0.14em] uppercase text-orange mb-3">Notre process</p>
        <h2 className="font-display font-black text-[clamp(28px,4vw,42px)] tracking-[-0.03em] text-jet mb-16 max-w-lg leading-tight">
          Simple. Rapide. Fiable.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          {STEPS.map((s) => (
            <div key={s.n} className="py-8 md:py-0 md:px-10 first:md:pl-0 last:md:pr-0 flex flex-col gap-4">
              <span className="font-mono font-bold text-[42px] text-orange leading-none">{s.n}</span>
              <div>
                <h3 className="font-display font-bold text-[18px] tracking-tight text-jet mb-2">{s.title}</h3>
                <p className="text-[15px] text-gray-500 leading-[1.65]">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SPLIT: ENTREPRISES / CANDIDATS ── */}
      <section className="grid grid-cols-1 md:grid-cols-2">

        {/* Entreprises — jet */}
        <div className="bg-jet px-8 md:px-14 py-20">
          <p className="font-mono text-xs tracking-[0.14em] uppercase text-orange mb-4">Pour les entreprises</p>
          <h3 className="font-display font-black text-[clamp(26px,3vw,36px)] tracking-[-0.03em] text-white leading-tight mb-8">
            Arrêtez de chercher.<br />Commencez à choisir.
          </h3>
          <ul className="flex flex-col gap-4 mb-10">
            {[
              "L'IA, c'est notre métier. Pas celui de vos RH.",
              'CDI, CDD, Freelance — le bon profil au bon moment',
              'Chaque candidat testé et entretenu avant vous',
              'Réduisez votre temps de recrutement de 80 %',
              'Un conseiller dédié vous répond sous 24h',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] text-white/60 leading-snug">
                <Check className="w-4 h-4 shrink-0 mt-0.5 text-orange" />
                {item}
              </li>
            ))}
          </ul>
          <Button variant="primary" size="md" asChild>
            <Link href="/contact">Parler à un conseiller</Link>
          </Button>
        </div>

        {/* Candidats — cream */}
        <div className="bg-[#F6F3EF] px-8 md:px-14 py-20">
          <p className="font-mono text-xs tracking-[0.14em] uppercase text-moonstone mb-4">Pour les candidats</p>
          <h3 className="font-display font-black text-[clamp(26px,3vw,36px)] tracking-[-0.03em] text-jet leading-tight mb-8">
            Vos compétences méritent<br />d'être vues.
          </h3>
          <ul className="flex flex-col gap-4 mb-10">
            {[
              "Visibilité auprès d'entreprises qui comprennent l'IA",
              "Une évaluation qui prouve vos vraies compétences",
              'Certification Déclic IA pour vous démarquer',
              'Vidéo de présentation — optionnelle, souvent décisive',
              'La référence IA en France — soyez-en',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] text-jet/60 leading-snug">
                <Check className="w-4 h-4 shrink-0 mt-0.5 text-moonstone" />
                {item}
              </li>
            ))}
          </ul>
          <Button variant="moonstone" size="md" asChild>
            <Link href="/candidat">Mon espace candidat</Link>
          </Button>
        </div>

      </section>

      {/* ── DIFFÉRENCE ── */}
      <section className="bg-jet">
        <div className="max-w-site mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">

            {/* Left — copy */}
            <div>
              <p className="font-mono text-xs tracking-[0.14em] uppercase text-moonstone mb-4">Notre différence</p>
              <h2 className="font-display font-black text-[clamp(28px,4vw,44px)] tracking-[-0.03em] text-white leading-tight mb-6">
                Les autres vous noient.<br />Nous, on filtre.
              </h2>
              <p className="text-[15px] text-white/40 leading-[1.65] max-w-sm">
                Vos RH ne peuvent pas devenir experts IA du jour au lendemain.
                Nous, c'est ce qu'on fait depuis le premier jour.
              </p>
            </div>

            {/* Right — table */}
            <div className="flex flex-col divide-y divide-white/10">
              {[...DIFF_L.map(d => ({ ...d, good: false })), ...DIFF_R.map(d => ({ ...d, good: true }))].map((row, i) => (
                <div key={i} className="flex items-start gap-4 py-5 first:pt-0">
                  {row.good
                    ? <CheckCircle2 className="w-4 h-4 text-orange shrink-0 mt-0.5" />
                    : <XCircle className="w-4 h-4 text-rose shrink-0 mt-0.5" />
                  }
                  <div>
                    <div className={cn('font-mono text-[10px] tracking-[0.12em] uppercase mb-1', row.good ? 'text-orange' : 'text-gray-500')}>
                      {row.label}
                    </div>
                    <p className="text-[14px] text-white/60 leading-relaxed">{row.text}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── PROFILS ── */}
      <section className="max-w-site mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-orange mb-3">Talents disponibles</p>
            <h2 className="font-display font-black text-[clamp(24px,3vw,36px)] tracking-[-0.03em] text-jet leading-tight">
              Profils évalués et certifiés
            </h2>
          </div>
          <Link
            href="/talents"
            className="text-sm font-semibold text-orange hover:text-orange-dark transition-colors inline-flex items-center gap-1 shrink-0"
          >
            Voir tous les profils
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex flex-col divide-y divide-gray-100">
          {PROFILS.map((p) => {
            const initials = p.nom.split(' ').map(w => w[0]).join('');
            return (
              <div
                key={p.nom}
                className="flex items-center gap-5 py-5 px-3 -mx-3 hover:bg-[#F6F3EF] transition-colors rounded"
              >
                {/* Avatar */}
                <div className={cn(
                  'w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-base shrink-0',
                  getInitialStyle(p.nom),
                )}>
                  {initials}
                </div>

                {/* Name + role */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-[15px] text-jet">{p.nom}</span>
                    {p.badge === 'cert' && (
                      <span className="text-[10px] font-mono tracking-[0.1em] uppercase text-orange border border-orange/30 px-2 py-0.5 rounded-full">
                        Certifié
                      </span>
                    )}
                  </div>
                  <div className="text-[13px] text-gray-500 mt-0.5">{p.role}</div>
                </div>

                {/* Tags — desktop */}
                <div className="hidden md:flex items-center gap-1.5 flex-wrap max-w-[200px]">
                  {p.tags.slice(0, 2).map((t) => (
                    <span key={t} className="text-[11px] font-mono text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Dispo */}
                <div className="hidden lg:block text-[13px] text-gray-400 shrink-0 min-w-[90px] text-right">
                  {p.dispo}
                </div>

                {/* Price */}
                <div className="font-mono font-bold text-[15px] text-jet shrink-0 min-w-[80px] text-right">
                  {p.prix}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── OFFRES ── */}
      <section className="bg-[#F6F3EF]">
        <div className="max-w-site mx-auto px-6 py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-mono text-xs tracking-[0.14em] uppercase text-orange mb-3">Offres publiées</p>
              <h2 className="font-display font-black text-[clamp(24px,3vw,36px)] tracking-[-0.03em] text-jet leading-tight">
                CDI, CDD et Freelance IA
              </h2>
            </div>
            <Link
              href="/talents"
              className="text-sm font-semibold text-orange hover:text-orange-dark transition-colors inline-flex items-center gap-1 shrink-0"
            >
              Toutes les offres
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex flex-col divide-y divide-gray-200">
            {JOBS.map((job) => (
              <div
                key={job.title}
                className="flex items-center gap-5 py-6 first:pt-0 last:pb-0"
              >
                {/* Initials */}
                <div className="w-12 h-12 rounded-full bg-jet text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">
                  {job.initials}
                </div>

                {/* Title */}
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-[15px] text-jet mb-0.5">{job.title}</div>
                  <div className="text-[13px] text-gray-500">{job.company}</div>
                </div>

                {/* Meta — desktop */}
                <div className="hidden md:flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-gray-500">
                    <MapPin className="w-3 h-3" />{job.loc}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-gray-500">
                    <Briefcase className="w-3 h-3" />{job.contrat}
                  </span>
                </div>

                {/* Salary */}
                <div className="font-mono font-bold text-[14px] text-jet shrink-0 hidden lg:block">
                  {job.salary}
                </div>

                {/* Days ago */}
                <div className="text-[12px] text-gray-400 shrink-0">
                  {job.daysAgo}j
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORMATION ── */}
      <section className="bg-jet">
        <div className="max-w-site mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-orange mb-4">Formation</p>
            <h2 className="font-display font-black text-[clamp(28px,4vw,44px)] tracking-[-0.03em] text-white leading-tight mb-4">
              Formez-vous avec<br />Déclic IA
            </h2>
            <p className="text-[15px] text-white/40 leading-[1.65]">
              Certification reconnue par l'État · Éligible CPF · Prochaine session à Paris
            </p>
          </div>
          <div className="flex md:justify-end">
            <Button variant="primary" size="lg" asChild>
              <Link href="/formation">
                Voir les formations
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="bg-[#F6F3EF]">
        <div className="max-w-site mx-auto px-6 py-24 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <h2 className="font-display font-black text-[clamp(24px,3.5vw,40px)] tracking-[-0.03em] text-jet leading-tight max-w-lg">
            Votre prochain recrutement IA commence maintenant.
          </h2>
          <Button variant="primary" size="lg" asChild className="shrink-0">
            <Link href="/contact">Démarrer</Link>
          </Button>
        </div>
      </section>

    </main>
  );
}
