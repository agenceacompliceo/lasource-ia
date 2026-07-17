import AnnonceForm from '@/components/AnnonceForm';

export const metadata = {
  title: 'Déposer une annonce — La Source IA',
  description: "Publiez votre offre IA en quelques minutes. Notre IA affine votre texte, nos experts diffusent auprès des bons profils.",
};

export default function AnnoncePage() {
  return (
    <div className="pt-[68px]">
      {/* Hero */}
      <div className="relative bg-jet overflow-hidden">
        <div className="absolute inset-0 bg-hero-radial opacity-40 pointer-events-none" />
        <div className="absolute inset-0 bg-hero-radial-2 opacity-30 pointer-events-none" />
        <div className="relative z-10 max-w-site mx-auto px-5 py-20 text-center">
          <p className="text-[11px] font-bold tracking-[.12em] uppercase text-moonstone/80 mb-4">
            Recruteur · La Source IA
          </p>
          <h1 className="font-display font-black text-white text-[clamp(32px,4vw,52px)] leading-[1.05] tracking-tight mb-5">
            Déposez votre{' '}
            <em className="not-italic bg-orange-text bg-clip-text text-transparent">annonce IA.</em>
          </h1>
          <p className="text-white/55 text-lg max-w-md mx-auto leading-relaxed">
            Notre IA affine votre texte, nos experts diffusent auprès des bons profils. Visible en quelques minutes.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-3xl mx-auto px-5 py-16">
        <AnnonceForm />
      </div>
    </div>
  );
}
