'use client';
import Link from 'next/link';

const LINKS = {
  Talents: [
    { label: 'Espace candidat', href: '/candidat' },
    { label: 'Voir les offres', href: '/talents' },
    { label: 'Formation Déclic IA', href: '/formation' },
  ],
  Entreprises: [
    { label: 'Espace recruteur', href: '/recruteur' },
    { label: 'Déposer une annonce', href: '/annonce' },
    { label: 'Parler à un conseiller', href: '/contact' },
  ],
  'Déclic IA': [
    { label: 'Nos formations', href: '/formation' },
    { label: 'Prompt Engineering', href: '/formation' },
    { label: 'AI Content', href: '/formation' },
    { label: 'AI Automation', href: '/formation' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-jet text-white">
      <div className="max-w-site mx-auto px-5 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 rounded-lg bg-orange flex items-center justify-center text-white font-display font-black text-sm">
              L
            </div>
            <span className="font-display font-black text-white text-[17px] leading-none">
              La Source<span className="text-orange"> IA</span>
            </span>
          </div>
          <p className="text-sm text-white/45 leading-relaxed">
            La référence française du recrutement IA. Chaque talent validé par un expert avant mise en relation. Spécialistes IA, pas généralistes.
          </p>
        </div>

        {/* Link columns */}
        {Object.entries(LINKS).map(([title, links]) => (
          <div key={title}>
            <p className="text-[11px] font-bold uppercase tracking-widest text-white/40 mb-4">{title}</p>
            <ul className="space-y-2.5">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-white/55 hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-site mx-auto px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">© 2025 La Source IA · Partenaire officiel Déclic IA</p>
          <div className="flex items-center gap-5">
            {['Mentions légales', 'CGU', 'Confidentialité'].map(label => (
              <a key={label} href="#" className="text-xs text-white/30 hover:text-white/60 transition-colors duration-200">
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
