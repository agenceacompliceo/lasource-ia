import type { Formation } from '@/data/formations';
import DeclicBtn from '@/components/DeclicBtn';

// Carte formation .fmcard — les 3 gradients (ia1/ia2/ia3) viennent du CSS de référence.
export default function FormationCard({ f }: { f: Formation }) {
  return (
    <div className="fmcard rv">
      <div className={`fmcard-top ${f.topClass}`}>
        <div className="fmcard-dur">{f.duree}</div>
        <div className="fmcard-tag">{f.tag}</div>
      </div>
      <div className="fmcard-body">
        <div className="fmcard-title">{f.titre}</div>
        <div className="fmcard-desc">{f.desc}</div>
        <div className="fmcard-feats">
          {f.feats.map((feat) => <div key={feat} className="fmcard-feat">{feat}</div>)}
        </div>
        <div className="fmcard-foot2">
          <div className="fmcard-who"><span className="who-chip">👤 Particuliers</span><span className="who-chip">🏢 Entreprises</span></div>
          <div className="fmcard-cpf">Éligible CPF · OPCO · France Travail</div>
          <DeclicBtn className="fmcard-cta">Découvrir ce parcours →</DeclicBtn>
        </div>
      </div>
    </div>
  );
}
