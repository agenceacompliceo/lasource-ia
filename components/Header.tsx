'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ChevronDown, PlusCircle, LogIn, Search, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [ddOpen, setDdOpen] = useState(false);
  const [ssShow, setSsShow] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);
  const isHome = pathname === '/';

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ddRef.current?.contains(e.target as Node)) setDdOpen(false);
    };
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  useEffect(() => {
    if (!isHome) { setSsShow(false); setScrolled(false); return; }
    const update = () => {
      setScrolled(window.scrollY > 60);
      const el = document.getElementById('mainsb');
      if (!el) return;
      setSsShow(el.getBoundingClientRect().bottom < 90);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname, isHome]);

  const go = (href: string) => { setDdOpen(false); router.push(href); };

  const dark = isHome && !scrolled;

  return (
    <header id="hdr" className={cn(
      'fixed top-0 left-0 right-0 z-[200] transition-all duration-300',
      dark
        ? 'bg-transparent border-b border-transparent'
        : 'bg-white border-b border-gray-100 shadow-sm',
    )}>
      <div className="max-w-site mx-auto px-5 h-[68px] flex items-center gap-2">
        {/* Logo */}
        <button
          onClick={() => go('/')}
          className="flex items-center gap-2 mr-6 shrink-0"
        >
          <div className="w-7 h-7 rounded-lg bg-orange flex items-center justify-center text-white font-display font-black text-sm shadow-orange">
            L
          </div>
          <span className={cn('font-display font-black text-[17px] leading-none', dark ? 'text-white' : 'text-jet')}>
            La Source<span className="text-orange"> IA</span>
          </span>
        </button>

        {/* Nav */}
        <nav className="hidden md:flex items-center flex-1 gap-0.5">
          <button
            onClick={() => go('/talents')}
            className={cn('px-3 py-2 rounded-lg text-sm font-medium transition-colors', dark ? 'text-white/80 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-jet')}
          >
            Trouver un talent
          </button>

          {/* Dropdown */}
          <div ref={ddRef} className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); setDdOpen(o => !o); }}
              className={cn('flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors', dark ? 'text-white/80 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-jet')}
            >
              Accès recruteur
              <ChevronDown className={cn('w-3 h-3 transition-transform duration-200', ddOpen && 'rotate-180')} />
            </button>
            {ddOpen && (
              <div className="absolute top-[calc(100%+6px)] left-0 bg-white border border-gray-100 rounded-xl shadow-lg min-w-[260px] p-2 z-[300] animate-fade-up">
                <button
                  onClick={() => go('/annonce')}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="w-9 h-9 rounded-xl bg-orange/10 text-orange flex items-center justify-center shrink-0">
                    <PlusCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-jet">Diffuser ma première offre</div>
                    <div className="text-xs text-gray-400 mt-0.5">Créer un compte et publier votre annonce</div>
                  </div>
                </button>
                <button
                  onClick={() => go('/recruteur')}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg hover:bg-gray-50 transition-colors text-left"
                >
                  <div className="w-9 h-9 rounded-xl bg-moonstone/10 text-moonstone flex items-center justify-center shrink-0">
                    <LogIn className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-jet">Déjà client</div>
                    <div className="text-xs text-gray-400 mt-0.5">Accéder à mon espace recruteur</div>
                  </div>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => go('/candidat')}
            className={cn('px-3 py-2 rounded-lg text-sm font-medium transition-colors', dark ? 'text-white/80 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-jet')}
          >
            Espace candidat
          </button>
          <button
            onClick={() => go('/formation')}
            className={cn('px-3 py-2 rounded-lg text-sm font-medium transition-colors', dark ? 'text-white/80 hover:bg-white/10 hover:text-white' : 'text-gray-600 hover:bg-gray-50 hover:text-jet')}
          >
            Formation Déclic IA
          </button>
        </nav>

        {/* Scroll search — home only */}
        <div className={cn(
          'flex-1 max-w-[460px] mx-2 transition-all duration-300',
          ssShow ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none w-0 max-w-0 mx-0',
        )}>
          <div className="flex items-center bg-gray-50 border border-gray-200 rounded-full h-10 overflow-hidden focus-within:border-orange focus-within:ring-2 focus-within:ring-orange/10 transition-all">
            <input
              type="text"
              placeholder="Métier, compétence IA…"
              className="flex-1 border-none outline-none bg-transparent text-sm text-jet placeholder-gray-400 px-4"
            />
            <div className="w-px h-5 bg-gray-200 shrink-0" />
            <input
              type="text"
              placeholder="Lieu"
              className="w-24 border-none outline-none bg-transparent text-xs text-jet placeholder-gray-400 px-3"
            />
            <button
              onClick={() => go('/talents')}
              className="w-8 h-8 rounded-full bg-jet flex items-center justify-center mr-1 shrink-0 hover:bg-orange transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </div>

        {/* Right buttons */}
        <div className="flex items-center gap-2 ml-auto shrink-0">
          <Button
            variant={dark ? 'ghost-light' : 'ghost'}
            size="sm"
            onClick={() => go('/candidat')}
            className="hidden sm:inline-flex"
          >
            Mon espace
          </Button>
          <Button variant="primary" size="sm" onClick={() => go('/recruteur')}>
            Espace recruteur
          </Button>
        </div>
      </div>
    </header>
  );
}
