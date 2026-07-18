import Link from 'next/link';
import {
  ShieldCheck, CreditCard, GraduationCap, Layers, Users, TrendingUp,
  Building2, Target, Check, ArrowRight, Banknote, BookOpen, Briefcase, Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FormationCard } from '@/components/blocks/formation-card';
import { FORMATIONS } from '@/data/formations';

export const metadata = {
  title: 'Formations IA certifiantes — La Source IA · Déclic IA',
  description: 'Devenez un expert IA reconnu. Formations certifiantes Déclic IA : Prompt Engineering, AI Content, AI Automation. Financement CPF possible.',
};

type TopClass = 'ia1' | 'ia2' | 'ia3';
const GRADIENT_MAP: Record<TopClass, 'orange' | 'teal' | 'gold'> = {
  ia1: 'orange', ia2: 'teal', ia3: 'gold',
};

const WHY_CARDS = [
  {
    icon: ShieldCheck,
    title: 'Certification reconnue',
    desc: 'Les titres Déclic IA sont enregistrés au RNCP et reconnus par les entreprises partenaires de La Source IA.',
  },
  {
    icon: CreditCard,
    title: 'Financement CPF',
    desc: 'Utilisez votre Compte Personnel de Formation pour financer tout ou partie de votre parcours, sans avance de frais.',
  },
  {
    icon: GraduationCap,
    title: 'Formateurs praticiens',
    desc: 'Chaque intervenant est un professionnel IA en activité — pas un théoricien. Vous apprenez ce qui est déployé en production.',
  },
  {
    icon: Layers,
    title: 'Accès La Source IA à vie',
    desc: 'Tous les diplômés intègrent notre réseau de talents et accèdent à vie aux offres exclusives de nos recruteurs partenaires.',
  },
  {
    icon: Users,
    title: 'Réseau de pairs actifs',
    desc: 'Rejoignez une communauté de 2 000+ professionnels IA : entraide, projets communs, recommandations et veille hebdo.',
  },
  {
    icon: TrendingUp,
    title: '+45 % de salaire en moyenne',
    desc: 'Nos diplômés observent en médiane une revalorisation de 45 % de leur rémunération dans les 6 mois suivant la formation.',
  },
];

const POUR_QUI_PART = [
  "Reconversion professionnelle vers l'IA",
  "Marketeurs et créatifs voulant adopter l'IA",
  'Développeurs cherchant à se spécialiser LLM',
  'Freelances souhaitant proposer des services IA',
];

const POUR_QUI_ENT = [
  'Former un pôle IA interne rapidement',
  'Upskiller vos équipes marketing ou ops',
  'Réduire la dépendance aux prestataires externes',
  'Obtenir une certification reconnue en entreprise',
];

const FIN_CARDS = [
  {
    icon: Banknote,
    title: 'CPF',
    desc: 'Utilisez votre solde CPF via Mon Compte Formation. Eligible sans conditions pour tous les salariés.',
  },
  {
    icon: Briefcase,
    title: 'OPCO & Plan de dev.',
    desc: 'Votre employeur peut financer via son OPCO ou son plan de développement des compétences.',
  },
  {
    icon: BookOpen,
    title: 'France Travail',
    desc: "Demandeurs d'emploi : aide à la formation disponible. Renseignez-vous auprès de votre conseiller.",
  },
  {
    icon: Clock,
    title: 'Paiement échelonné',
    desc: 'Financement personnel possible en 3 ou 6 fois sans frais. Contactez-nous pour un devis personnalisé.',
  },
];

export default function FormationPage() {
  return (
    <div className="pt-[68px]">
      {/* Hero */}
      <div className="relative bg-jet overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-hero-radial-2 opacity-30 pointer-events-none" />
        <div className="relative z-10 max-w-site mx-auto px-5 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-moonstone/30 bg-moonstone/10 text-moonstone text-xs font-semibold mb-6">
            <ShieldCheck className="w-3.5 h-3.5" />
            En partenariat avec Déclic IA · Certification RNCP
          </div>
          <h1 className="font-display font-black text-white text-[clamp(32px,4vw,56px)] leading-[1.05] tracking-tight mb-5">
            Devenez expert IA{' '}
            <em className="not-italic bg-orange-text bg-clip-text text-transparent">certifié.</em>
          </h1>
          <p className="text-white/55 text-lg max-w-lg mx-auto leading-relaxed mb-8">
            Trois parcours intensifs pour maîtriser l&apos;IA en 4 à 6 semaines. Financement CPF possible. Accès immédiat au réseau La Source IA.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="primary" size="lg" asChild>
              <a href="#formations">Voir les formations</a>
            </Button>
            <Button variant="ghost-light" size="lg" asChild>
              <Link href="/contact">Parler à un conseiller</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Pourquoi */}
      <div className="max-w-site mx-auto px-5 py-20">
        <div className="text-center mb-12">
          <p className="text-[11px] font-bold tracking-[.12em] uppercase text-orange mb-3">Pourquoi nous choisir</p>
          <h2 className="font-display font-black text-jet text-[clamp(26px,3vw,40px)] leading-tight tracking-tight">
            La formation IA qui fait la différence
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_CARDS.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center text-orange mb-4">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display font-black text-jet text-base mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pour qui */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-site mx-auto px-5">
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold tracking-[.12em] uppercase text-orange mb-3">Pour qui</p>
            <h2 className="font-display font-black text-jet text-[clamp(26px,3vw,40px)] leading-tight tracking-tight">
              Particuliers et entreprises
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center text-orange">
                  <Target className="w-5 h-5" />
                </div>
                <h3 className="font-display font-black text-jet text-xl">Particuliers</h3>
              </div>
              <ul className="space-y-3">
                {POUR_QUI_PART.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-orange mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button variant="primary" size="md" asChild>
                  <a href="#formations">Choisir ma formation</a>
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-moonstone/10 flex items-center justify-center text-moonstone">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="font-display font-black text-jet text-xl">Entreprises</h3>
              </div>
              <ul className="space-y-3">
                {POUR_QUI_ENT.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-600">
                    <Check className="w-4 h-4 text-moonstone mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Button variant="secondary" size="md" asChild>
                  <Link href="/contact">Demander un devis groupe</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Formations grid */}
      <div id="formations" className="max-w-site mx-auto px-5 py-20">
        <div className="text-center mb-12">
          <p className="text-[11px] font-bold tracking-[.12em] uppercase text-orange mb-3">Nos parcours</p>
          <h2 className="font-display font-black text-jet text-[clamp(26px,3vw,40px)] leading-tight tracking-tight">
            Trois spécialisations IA
          </h2>
          <p className="text-gray-400 text-base mt-3 max-w-lg mx-auto leading-relaxed">
            Des programmes intensifs construits avec des praticiens, calibrés sur les besoins réels du marché.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FORMATIONS.map((f) => (
            <FormationCard
              key={f.topClass}
              tag={f.tag}
              title={f.titre}
              description={f.desc}
              features={f.feats}
              duration={f.duree}
              price="Sur devis"
              cpf
              gradient={GRADIENT_MAP[f.topClass]}
            />
          ))}
        </div>
      </div>

      {/* Financement */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-site mx-auto px-5">
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold tracking-[.12em] uppercase text-orange mb-3">Financement</p>
            <h2 className="font-display font-black text-jet text-[clamp(26px,3vw,40px)] leading-tight tracking-tight">
              Plusieurs options disponibles
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FIN_CARDS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm text-center">
                <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center text-orange mx-auto mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-black text-jet text-base mb-2">{title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">
            Éligibilité CPF vérifiée au cas par cas selon votre profil.{' '}
            <Link href="/contact" className="text-orange underline underline-offset-2 hover:text-orange-dark transition-colors">
              Contactez-nous pour un bilan personnalisé.
            </Link>
          </p>
        </div>
      </div>

      {/* CTA banner */}
      <div className="max-w-site mx-auto px-5 py-16">
        <div className="relative bg-jet rounded-3xl overflow-hidden px-8 py-14 text-center">
          <div className="absolute inset-0 bg-hero-radial opacity-30 pointer-events-none" />
          <div className="absolute inset-0 bg-hero-radial-2 opacity-20 pointer-events-none" />
          <div className="relative z-10">
            <p className="text-[11px] font-bold tracking-[.12em] uppercase text-moonstone/80 mb-4">
              Prêt à vous lancer ?
            </p>
            <h2 className="font-display font-black text-white text-[clamp(24px,3vw,40px)] leading-tight tracking-tight mb-4">
              Votre carrière IA commence{' '}
              <em className="not-italic bg-orange-text bg-clip-text text-transparent">maintenant.</em>
            </h2>
            <p className="text-white/55 text-base max-w-md mx-auto leading-relaxed mb-8">
              Un conseiller pédagogique vous guide vers le bon parcours et vérifie votre éligibilité au financement.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button variant="primary" size="lg" asChild>
                <Link href="/contact">
                  Parler à un conseiller
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="ghost-light" size="lg" asChild>
                <a href="#formations">Voir les formations</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
