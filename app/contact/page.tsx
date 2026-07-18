import ContactForm from '@/components/ContactForm';
import { Zap, Users, Star, Phone } from 'lucide-react';

export const metadata = {
  title: 'Contact — La Source IA',
  description: 'Parlez à un conseiller spécialisé. Premiers profils IA sous 48h.',
};

const STATS = [
  { icon: Zap, value: '48h', label: 'Délai avant les premiers profils' },
  { icon: Users, value: '850+', label: 'Talents IA validés disponibles' },
  { icon: Star, value: '94%', label: 'Taux de satisfaction recruteur' },
];

export default function ContactPage() {
  return (
    <div className="pt-[68px]">
      {/* Hero */}
      <div className="relative bg-jet overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-hero-radial-2 opacity-30 pointer-events-none" />
        <div className="relative z-10 max-w-site mx-auto px-5 py-20 text-center">
          <p className="text-[11px] font-bold tracking-[.12em] uppercase text-moonstone/80 mb-4">
            Accès recruteur · La Source IA
          </p>
          <h1 className="font-display font-black text-white text-[clamp(32px,4vw,52px)] leading-[1.05] tracking-tight mb-5">
            Parlons de votre{' '}
            <em className="not-italic bg-orange-text bg-clip-text text-transparent">besoin IA.</em>
          </h1>
          <p className="text-white/55 text-lg max-w-md mx-auto leading-relaxed">
            Un conseiller spécialisé vous rappelle sous 24h avec une sélection de profils
            correspondant exactement à ce que vous cherchez.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-site mx-auto px-5 py-16 grid md:grid-cols-[1fr_360px] gap-10 items-start">
        {/* Form card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <ContactForm />
        </div>

        {/* Aside */}
        <div className="space-y-4">
          {/* Phone */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <p className="font-semibold text-sm text-jet mb-4">Préférez nous appeler ?</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange/10 flex items-center justify-center text-orange shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-gray-400">Disponible lun-ven 9h-18h</div>
                <div className="font-display font-black text-jet text-lg">+33 1 XX XX XX XX</div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <p className="font-semibold text-sm text-jet mb-4">En quelques chiffres</p>
            <div className="space-y-4">
              {STATS.map(({ icon: Icon, value, label }) => (
                <div key={value} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-orange/8 flex items-center justify-center text-orange shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="font-display font-black text-orange text-xl leading-none">{value}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <p className="font-semibold text-sm text-jet mb-3">Ce qu&apos;ils disent</p>
            <blockquote className="text-sm text-gray-500 leading-relaxed italic mb-3">
              &ldquo;En 48h j&apos;avais 4 Prompt Engineers de très haut niveau. Nos RH auraient mis 3 semaines.
              La différence est flagrante.&rdquo;
            </blockquote>
            <div className="text-sm font-semibold text-jet">Antoine M.</div>
            <div className="text-xs text-gray-400">DRH · Startup SaaS</div>
          </div>
        </div>
      </div>
    </div>
  );
}
