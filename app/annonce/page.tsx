import AnnonceForm from '@/components/AnnonceForm';

export const metadata = {
  title: 'Déposer une annonce — La Source IA',
  description: "Publiez votre offre IA en quelques minutes. Notre IA affine votre texte, nos experts diffusent auprès des bons profils.",
};

export default function AnnoncePage() {
  return (
    <div className="pt-[68px]">
      {/* Hero */}
      <div className="bg-jet">
        <div className="max-w-site mx-auto px-5 py-16">
          <p className="text-[11px] font-bold tracking-[.12em] uppercase text-moonstone/80 mb-4">
            Recruteur · La Source IA
          </p>
          <h1 className="font-display font-black text-white text-[clamp(36px,4.5vw,60px)] leading-[1.05] tracking-tight mb-4 max-w-2xl">
            Déposez votre{' '}
            <em className="not-italic bg-orange-text bg-clip-text text-transparent">annonce IA.</em>
          </h1>
          <p className="text-white/55 text-base max-w-lg leading-relaxed">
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
