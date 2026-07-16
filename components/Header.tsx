'use client';
import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Logo from '@/components/Logo';

// Header fixe — dropdown « Accès recruteur » + barre de recherche au scroll (home uniquement).
export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [ddOpen, setDdOpen] = useState(false);
  const [ssShow, setSsShow] = useState(false);

  // Ferme le dropdown au clic extérieur (identique à la référence).
  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!(e.target as Element).closest('.nav-item')) setDdOpen(false);
    };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  // Scroll search : visible quand la barre du hero (#mainsb) est passée (home uniquement).
  useEffect(() => {
    if (pathname !== '/') { setSsShow(false); return; }
    const update = () => {
      const mainsb = document.getElementById('mainsb');
      if (!mainsb) return;
      const rect = mainsb.getBoundingClientRect();
      setSsShow(rect.bottom < 90);
    };
    update();
    window.addEventListener('scroll', update);
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  const go = (href: string) => { setDdOpen(false); router.push(href); };

  return (
    <header className="hdr" id="hdr">
      <div className="hdr-bar">
        <div className="logo" onClick={() => go('/')}>
          <Logo gradId="ldH" />
          <span>La Source<span className="ac"> IA</span></span>
        </div>
        <nav className="nav">
          <div className="nav-item">
            <button className="nav-link" onClick={() => go('/talents')}>Trouver un talent</button>
          </div>
          <div className={`nav-item${ddOpen ? ' open' : ''}`} id="nav-rec-item">
            <button className="nav-link" onClick={(e) => { e.stopPropagation(); setDdOpen(o => !o); }}>
              Accès recruteur
              <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9" /></svg>
            </button>
            <div className="dd">
              <div className="dd-item" onClick={() => go('/annonce')}>
                <div className="dd-ico" style={{ background: 'rgba(238,108,41,.1)', color: 'var(--a)' }}>
                  <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>
                </div>
                <div>
                  <div className="dd-main">Diffuser ma première offre</div>
                  <div className="dd-sub">Créer un compte et publier votre annonce</div>
                </div>
              </div>
              <div className="dd-item" onClick={() => go('/recruteur')}>
                <div className="dd-ico" style={{ background: 'rgba(122,166,179,.1)', color: '#5E8893' }}>
                  <svg viewBox="0 0 24 24"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /><polyline points="10 17 15 12 10 7" /><line x1="15" y1="12" x2="3" y2="12" /></svg>
                </div>
                <div>
                  <div className="dd-main">Déjà client</div>
                  <div className="dd-sub">Accéder à mon espace recruteur</div>
                </div>
              </div>
            </div>
          </div>
          <div className="nav-item">
            <button className="nav-link" onClick={() => go('/candidat')}>Espace candidat</button>
          </div>
          <div className="nav-item">
            <button className="nav-link" onClick={() => go('/formation')}>Formation Déclic IA</button>
          </div>
          <div className="nav-item">
            <button className="nav-link" onClick={() => go('/')}>Emploi</button>
          </div>
        </nav>
        {/* Scroll search — shown after hero scrolls away */}
        <div className={`hdr-ss${ssShow ? ' show' : ''}`} id="hdrSS">
          <div className="hss">
            <input id="ssInp" type="text" placeholder="Métier, compétence IA…" />
            <div className="hss-sep"></div>
            <input className="hss-loc" type="text" placeholder="Lieu" />
            <button className="hss-btn" onClick={() => go('/talents')}>
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>
            </button>
          </div>
        </div>
        <div className="hdr-btns">
          <button className="btn btn-ghost" onClick={() => go('/candidat')}>Mon espace</button>
          <button className="btn btn-dark" onClick={() => go('/recruteur')}>
            <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            Espace recruteur
          </button>
        </div>
      </div>
    </header>
  );
}
