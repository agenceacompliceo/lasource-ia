import ContactForm from '@/components/ContactForm';
import { Phone } from 'lucide-react';

export const metadata = {
  title: 'Contact — La Source IA',
  description: 'Parlez à un conseiller spécialisé. Premiers profils IA sous 48h.',
};

const STATS = [
  { value: '48h', label: 'Délai avant les premiers profils' },
  { value: '850+', label: 'Talents IA validés disponibles' },
  { value: '94%', label: 'Taux de satisfaction recruteur' },
];

export default function ContactPage() {
  return (
    <div className="pt-[68px]">
      {/* Hero */}
      <div className="bg-jet">
        <div className="max-w-site mx-auto px-5 py-16">
          <p className="text-[11px] font-bold tracking-[.12em] uppercase text-moonstone/80 mb-4">
            Accès recruteur · La Source IA
          </p>
          <h1 className="font-display font-black text-white text-[clamp(36px,4.5vw,60px)] leading-[1.05] tracking-tight mb-4 max-w-2xl">
            Parlons de votre{' '}
            <em className="not-italic bg-orange-text bg-clip-text text-transparent">besoin IA.</em>
          </h1>
          <p className="text-white/55 text-base max-w-lg leading-relaxed">
            Un conseiller spécialisé vous rappelle sous 24h avec une sélection de profils
            correspondant exactement à ce que vous cherchez.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-site mx-auto px-5 py-16 grid md:grid-cols-[1fr_340px] gap-10 items-start">
        {/* Form */}
        <div className="bg-white border border-gray-100 rounded-xl p-8 shadow-sm">
          <ContactForm />
        </div>

        {/* Aside */}
        <aside className="border border-gray-100 rounded-xl overflow-hidden divide-y divide-gray-100">
          {/* Phone */}
          <div className="p-6 bg-white">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-4">Préférez nous appeler ?</p>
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
          <div className="p-6 bg-white">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">En quelques chiffres</p>
            {STATS.map(({ value, label }) => (
              <div key={value} className="flex items-baseline gap-3 py-3 border-b border-gray-50 last:border-0">
                <span className="font-mono font-bold text-orange text-2xl leading-none shrink-0">{value}</span>
                <span className="text-xs text-gray-500 leading-snug">{label}</span>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="p-6 bg-[#F6F3EF]">
            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-3">Ce qu&apos;ils disent</p>
            <blockquote className="text-sm text-gray-600 leading-relaxed italic mb-3">
              &ldquo;En 48h j&apos;avais 4 Prompt Engineers de très haut niveau. Nos RH auraient mis 3 semaines.
              La différence est flagrante.&rdquo;
            </blockquote>
            <div className="text-sm font-semibold text-jet">Antoine M.</div>
            <div className="text-xs text-gray-400">DRH · Startup SaaS</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
