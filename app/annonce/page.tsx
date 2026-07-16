import AnnonceForm from '@/components/AnnonceForm';

export default function AnnoncePage() {
  return (
    <div className="page active" id="p-annonce">
      <div className="annonce-page">
        <div className="annonce-hero"><div className="annonce-hero-g"></div><div className="annonce-hero-o"></div>
          <div className="annonce-hero-in">
            <h1>Déposez votre <em>annonce IA.</em></h1>
            <p>Notre IA affine votre texte, nos experts diffusent auprès des bons profils. Visible en quelques minutes.</p>
          </div>
        </div>
        <div className="annonce-body">
          <AnnonceForm />
        </div>
      </div>
    </div>
  );
}
