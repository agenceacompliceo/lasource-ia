import CertSeal from '@/components/CertSeal';
import DeclicBtn from '@/components/DeclicBtn';
import GoBtn from '@/components/GoBtn';
import FormationCard from '@/components/FormationCard';
import { FORMATIONS } from '@/data/formations';

const CheckLi = ({ children }: { children: React.ReactNode }) => (
  <li>
    <div className="spck"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
    {children}
  </li>
);

export default function FormationPage() {
  return (
    <div className="page active" id="p-formation">
      <div className="form-page">
        <div className="form-hero">
          <div className="form-hero-p1"></div><div className="form-hero-p2"></div>
          <div className="form-hero-in">
            <CertSeal suffix="A" className="certseal-lg formseal" />
            <div className="partner-badge"><div className="partner-logo">D</div>Partenaire officiel Déclic IA</div>
            <h1>La formation IA qui <em>certifie votre expertise</em> pour de vrai.</h1>
            <p className="form-hero-sub">Déclic IA est notre organisme de formation partenaire. Des parcours certifiants, reconnus par l&apos;État, pensés aussi bien pour les <strong>particuliers</strong> en montée en compétences que pour les <strong>entreprises</strong> qui forment leurs équipes à l&apos;IA.</p>
            <div className="hctas">
              <DeclicBtn className="bcta bcta-p">Découvrir les formations Déclic IA →</DeclicBtn>
              <GoBtn href="/contact" className="bcta bcta-s">Former mon équipe</GoBtn>
            </div>
            <div className="form-badges">
              <div className="fbadge state"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>Reconnu par l&apos;État · RNCP</div>
              <div className="fbadge cpf"><svg viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" /></svg>Éligible CPF</div>
              <div className="fbadge other">👤 Particuliers</div>
              <div className="fbadge other">🏢 Entreprises &amp; équipes</div>
              <div className="fbadge other">🏆 Jury d&apos;experts IA</div>
            </div>
          </div>
        </div>

        <div className="sec">
          <div className="shead rv"><div className="ey">Pourquoi Déclic IA</div><div className="st">La seule formation IA qui vous rend vraiment employable.</div><div className="ss">Pas un MOOC. Pas un certificat de 2 heures. Une vraie formation intensive, validée par un jury d&apos;experts.</div></div>
          <div className="form-why-grid">
            <div className="fwcard rv"><div className="fwico">🏛️</div><div className="fwt">Certification reconnue par l&apos;État</div><div className="fwx">La certification Déclic IA est enregistrée au RNCP. Elle a une valeur légale et est reconnue par tous les employeurs en France.</div></div>
            <div className="fwcard rv"><div className="fwico">💳</div><div className="fwt">Financement CPF possible</div><div className="fwx">Toutes nos formations sont éligibles au Compte Personnel de Formation. Financez tout ou partie avec vos droits CPF accumulés.</div></div>
            <div className="fwcard rv"><div className="fwico">👩‍💼</div><div className="fwt">Enseignants praticiens IA</div><div className="fwx">Nos formateurs ne sont pas des théoriciens. Ce sont des professionnels qui utilisent l&apos;IA au quotidien dans des contextes réels.</div></div>
            <div className="fwcard rv"><div className="fwico">🚀</div><div className="fwt">Accès La Source IA offert à vie</div><div className="fwx">Chaque diplômé Déclic IA obtient un profil certifié permanent sur La Source IA. Votre badge est visible par 320 entreprises partenaires.</div></div>
            <div className="fwcard rv"><div className="fwico">🤝</div><div className="fwt">Réseau de pairs actifs</div><div className="fwx">Vous intégrez une communauté de professionnels IA. Networking, veille, opportunités de collaboration — le réseau vaut la certification.</div></div>
            <div className="fwcard rv"><div className="fwico">📈</div><div className="fwt">+45% de salaire en moyenne</div><div className="fwx">Nos diplômés voient leur rémunération augmenter en moyenne de 45% dans les 6 mois suivant la certification.</div></div>
          </div>
        </div>

        <div className="sec">
          <div className="shead rv"><div className="ey">Pour qui ?</div><div className="st">Une formation pensée pour deux publics.</div></div>
          <div className="split">
            <div className="spcard lt rv"><div className="spdeco"></div><div className="spt">👤 Particuliers</div><div className="spd">Montez en compétences et faites-vous certifier.</div><ul className="splist"><CheckLi>Salariés en montée en compétences</CheckLi><CheckLi>Personnes en reconversion professionnelle</CheckLi><CheckLi>Indépendants &amp; freelances</CheckLi><CheckLi>Financement CPF &amp; France Travail</CheckLi></ul><DeclicBtn className="spbtn">Je me forme →</DeclicBtn></div>
            <div className="spcard dk rv"><div className="spdeco"></div><div className="spt">🏢 Entreprises</div><div className="spd">Formez vos équipes à l&apos;IA, sur-mesure.</div><ul className="splist"><CheckLi>Parcours adaptés à vos cas d&apos;usage</CheckLi><CheckLi>Sessions intra-entreprise (présentiel/distanciel)</CheckLi><CheckLi>Financement OPCO &amp; plan de compétences</CheckLi><CheckLi>Suivi et certification de vos collaborateurs</CheckLi></ul><GoBtn href="/contact" className="spbtn">Former mon équipe →</GoBtn></div>
          </div>
        </div>

        <div className="sec">
          <div className="shead rv"><div className="ey">Nos formations</div><div className="st">Choisissez votre spécialité IA.</div></div>
          <div className="form-cards-grid">
            {FORMATIONS.map((f) => <FormationCard key={f.titre} f={f} />)}
          </div>
        </div>

        <div className="sec">
          <div className="shead rv"><div className="ey">Éligibilités &amp; financement</div><div className="st">Une formation accessible à tous, financée à 100 %.</div><div className="ss">Que vous soyez salarié, en reconversion, indépendant ou une entreprise qui forme ses équipes — il existe un dispositif pour vous. Déclic IA vous accompagne dans toutes les démarches.</div></div>
          <div className="fin-wrap rv">
            <div className="fin-g"></div>
            <div className="fin-grid">
              <div className="fin-card"><div className="fin-ico">💳</div><div className="fin-name">CPF</div><div className="fin-desc">Financez tout ou partie avec vos droits CPF accumulés. Zéro avance de frais pour les particuliers.</div></div>
              <div className="fin-card"><div className="fin-ico">🏢</div><div className="fin-name">OPCO / Entreprise</div><div className="fin-desc">Votre employeur finance via son OPCO ou son plan de développement des compétences. On gère l&apos;administratif.</div></div>
              <div className="fin-card"><div className="fin-ico">🎯</div><div className="fin-name">France Travail</div><div className="fin-desc">En reconversion ? France Travail peut prendre en charge tout ou partie de votre parcours certifiant.</div></div>
              <div className="fin-card"><div className="fin-ico">👥</div><div className="fin-name">Plan de formation équipe</div><div className="fin-desc">Vous formez plusieurs collaborateurs ? Déclic IA construit un parcours sur-mesure pour vos équipes.</div></div>
            </div>
          </div>
        </div>

        <div className="sec" style={{ marginBottom: 80 }}>
          <div style={{ background: 'linear-gradient(135deg,var(--a),var(--a2))', borderRadius: 22, padding: 56, textAlign: 'center', position: 'relative', overflow: 'hidden' }} className="rv">
            <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse,rgba(255,255,255,.12),transparent 65%)', pointerEvents: 'none' }}></div>
            <h2 style={{ fontFamily: "'Outfit',sans-serif", fontSize: 'clamp(24px,3.5vw,40px)', fontWeight: 900, color: '#fff', letterSpacing: '-1.5px', marginBottom: 13, position: 'relative', zIndex: 1 }}>Prêt à décrocher votre certification IA ?</h2>
            <p style={{ fontSize: 15, color: 'rgba(255,255,255,.78)', maxWidth: 520, margin: '0 auto 32px', lineHeight: 1.75, position: 'relative', zIndex: 1 }}>Particulier ou entreprise, l&apos;inscription et le programme détaillé se passent directement sur le site de notre organisme partenaire Déclic IA.</p>
            <div className="hctas" style={{ position: 'relative', zIndex: 1 }}>
              <DeclicBtn className="bcta bcta-p" style={{ background: '#fff', color: 'var(--a)' }}>Accéder à Déclic IA →</DeclicBtn>
              <GoBtn href="/contact" className="bcta bcta-s">Former mon entreprise</GoBtn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
