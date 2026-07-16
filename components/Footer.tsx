'use client';
import { useRouter } from 'next/navigation';
import Logo from '@/components/Logo';

export default function Footer() {
  const router = useRouter();
  const go = (href: string) => router.push(href);

  return (
    <footer>
      <div className="fgd">
        <div>
          <div className="flog">
            <Logo gradId="ldF" style={{ width: 24, height: 28 }} />
            <span>La Source<span style={{ color: 'var(--a)' }}> IA</span></span>
          </div>
          <div className="fdesc">La référence française du recrutement IA. Chaque talent validé par un expert avant mise en relation. Spécialistes IA, pas généralistes.</div>
        </div>
        <div>
          <div className="fct">Talents</div>
          <ul className="flinks">
            <li><a onClick={() => go('/candidat')}>Espace candidat</a></li>
            <li><a onClick={() => go('/talents')}>Voir les offres</a></li>
            <li><a onClick={() => go('/formation')}>Formation Déclic IA</a></li>
          </ul>
        </div>
        <div>
          <div className="fct">Entreprises</div>
          <ul className="flinks">
            <li><a onClick={() => go('/recruteur')}>Espace recruteur</a></li>
            <li><a onClick={() => go('/annonce')}>Déposer une annonce</a></li>
            <li><a onClick={() => go('/contact')}>Parler à un conseiller</a></li>
          </ul>
        </div>
        <div>
          <div className="fct">Déclic IA</div>
          <ul className="flinks">
            <li><a onClick={() => go('/formation')}>Nos formations</a></li>
            <li><a onClick={() => go('/formation')}>Prompt Engineering</a></li>
            <li><a onClick={() => go('/formation')}>AI Content</a></li>
            <li><a onClick={() => go('/formation')}>AI Automation</a></li>
          </ul>
        </div>
      </div>
      <div className="fbot">
        <div className="fcopy">© 2025 La Source IA · Partenaire officiel Déclic IA</div>
        <div className="fleg"><a>Mentions légales</a><a>CGU</a><a>Confidentialité</a></div>
      </div>
    </footer>
  );
}
