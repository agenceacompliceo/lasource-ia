import GoBtn from '@/components/GoBtn';
import HeroCanvas from '@/components/HeroCanvas';
import HomeSearch from '@/components/HomeSearch';
import StatsBand from '@/components/StatsBand';
import TalentCard from '@/components/TalentCard';
import CertSeal from '@/components/CertSeal';
import { PROFILS } from '@/data/candidats';

const CheckLi = ({ children }: { children: React.ReactNode }) => (
  <li>
    <div className="spck"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
    {children}
  </li>
);

export default function Home() {
  return (
    <div className="page active" id="p-home">
      <div className="hero" id="heroEl">
        <div className="fc fc1" style={{ left: '3%', top: '28%' }}><div className="fci"><div className="fcl">Talents disponibles</div><div className="fcv g">850+</div></div></div>
        <div className="fc fc2" style={{ right: '3%', top: '20%' }}><div className="fci"><div className="fcrow">{/* eslint-disable-next-line @next/next/no-img-element */}<img className="fcav" src="https://randomuser.me/api/portraits/women/44.jpg" alt="" /><div><div style={{ fontSize: 13, fontWeight: 500 }}>Sarah K.</div><div style={{ fontSize: 11, color: 'rgba(255,255,255,.5)' }}>Prompt Engineer · validé</div></div></div></div></div>
        <div className="fc fc3" style={{ left: '5%', top: '68%' }}><div className="fci"><div className="fcl">Missions publiées</div><div className="fcv b">1 247</div></div></div>
        <div className="hero-bg">
          <HeroCanvas />
          <div className="orb o1"></div><div className="orb o2"></div><div className="orb o3"></div><div className="hgrid"></div>
          <div className="hcontent">
            <div className="htag"><span className="hdot"></span> La référence IA du recrutement en France</div>
            <h1>Votre prochain expert IA<br />vous attend.<br /><em>Validé. Testé. Prêt.</em></h1>
            <p className="hsub">Pendant que vos concurrents trient des centaines de CV, vous rencontrez directement les meilleurs. Nos experts IA ont déjà fait le travail.</p>
            <div className="hctas">
              <GoBtn href="/contact" className="bcta bcta-p">Parler à un conseiller</GoBtn>
              <GoBtn href="/candidat" className="bcta bcta-s">Je suis candidat</GoBtn>
            </div>
          </div>
        </div>
        <HomeSearch />
      </div>

      <div className="tkwrap"><div className="tk">
        <span className="tki"><span className="tksep"></span>Prompt Engineer Senior · Paris</span>
        <span className="tki"><span className="tksep"></span>AI Content Manager · Remote</span>
        <span className="tki"><span className="tksep"></span>AI Automation Specialist · Lyon</span>
        <span className="tki"><span className="tksep"></span>Data Analyst IA · Bordeaux</span>
        <span className="tki"><span className="tksep"></span>Chaque candidat validé par un expert IA</span>
        <span className="tki"><span className="tksep"></span>Prompt Engineer Senior · Paris</span>
        <span className="tki"><span className="tksep"></span>AI Content Manager · Remote</span>
        <span className="tki"><span className="tksep"></span>AI Automation Specialist · Lyon</span>
        <span className="tki"><span className="tksep"></span>Data Analyst IA · Bordeaux</span>
        <span className="tki"><span className="tksep"></span>Chaque candidat validé par un expert IA</span>
      </div></div>

      <div className="kd"><div className="kdg"></div>
        <p>Vos RH sont brillants. Évaluer un expert IA, c&apos;est un autre métier. <em>Le nôtre.</em><br />On filtre, on teste, on valide — vous rencontrez les meilleurs.</p>
        <div className="kd-sub">Zéro CV à trier. Zéro perte de temps. Uniquement des talents qui valent votre attention.</div>
      </div>

      <div className="sec rv"><StatsBand /></div>

      <div className="sec">
        <div className="shead rv"><div className="ey">Pourquoi La Source IA</div><div className="st">Moins de candidatures. Bien meilleurs candidats.</div><div className="ss">On ne veut pas être le plus grand. On veut être le plus fiable. Chaque talent passe par nos mains avant les vôtres.</div></div>
        <div className="wgrid">
          <div className="wcard rv"><div className="wico" style={{ background: 'rgba(238,108,41,.1)' }}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#EE6C29" strokeWidth="2"><path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg></div><div className="wt">Tests techniques IA réels</div><div className="wx">Pas une case à cocher. Un vrai test noté par des experts IA.</div></div>
          <div className="wcard rv"><div className="wico" style={{ background: 'rgba(122,166,179,.1)' }}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#7AA6B3" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg></div><div className="wt">Entretien humain obligatoire</div><div className="wx">Compétences, personnalité, motivation vérifiées en visio avant mise en relation.</div></div>
          <div className="wcard rv"><div className="wico" style={{ background: 'rgba(224,153,43,.1)' }}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg></div><div className="wt">Zéro CV gonflé</div><div className="wx">Certifications et expériences contrôlées. Ce que vous lisez, c&apos;est la réalité.</div></div>
          <div className="wcard rv"><CertSeal suffix="B" className="certseal wcert-seal" /><div className="wt">Certification Déclic IA</div><div className="wx">Le seul label IA reconnu en France. Une formation intensive, un jury d&apos;experts.</div></div>
          <div className="wcard rv"><div className="wico" style={{ background: 'rgba(232,97,92,.1)' }}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#E8615C" strokeWidth="2"><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" /></svg></div><div className="wt">Vidéo de présentation</div><div className="wx">Certains candidats proposent une vidéo 90s. Optionnelle mais souvent décisive.</div></div>
          <div className="wcard rv"><div className="wico" style={{ background: 'rgba(122,166,179,.1)' }}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#7AA6B3" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg></div><div className="wt">Du besoin au premier entretien en 48h</div><div className="wx">Le temps que vous triez, vos concurrents signaient déjà. Avec nous, vous signez.</div></div>
          <div className="wcard rv"><div className="wico" style={{ background: 'rgba(238,108,41,.1)' }}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#EE6C29" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5M2 12l10 5 10-5" /></svg></div><div className="wt">100% dédié à l&apos;IA</div><div className="wx">Ce n&apos;est pas une catégorie de plus. C&apos;est tout ce qu&apos;on fait, depuis le premier jour.</div></div>
          <div className="wcard rv"><div className="wico" style={{ background: 'rgba(224,153,43,.1)' }}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg></div><div className="wt">La qualité qui s&apos;impose</div><div className="wx">850 talents d&apos;exception valent infiniment mieux que 50 000 profils au hasard.</div></div>
        </div>
      </div>

      <div className="sec"><div className="split">
        <div className="spcard dk rv"><div className="spdeco"></div><div className="spt">Pour les entreprises</div><div className="spd">Arrêtez de chercher. Commencez à choisir.</div><ul className="splist"><CheckLi>L&apos;IA, c&apos;est notre métier. Pas celui de vos RH.</CheckLi><CheckLi>CDI, CDD, Freelance — le bon profil au bon moment</CheckLi><CheckLi>Chaque candidat testé et entretenu avant vous</CheckLi><CheckLi>Réduisez votre temps de recrutement de 80%</CheckLi><CheckLi>Un conseiller dédié vous répond sous 24h</CheckLi></ul><GoBtn href="/contact" className="spbtn">Parler à un conseiller</GoBtn></div>
        <div className="spcard lt rv"><div className="spdeco"></div><div className="spt">Pour les candidats</div><div className="spd">Vos compétences méritent d&apos;être vues par les bons recruteurs.</div><ul className="splist"><CheckLi>Visibilité auprès d&apos;entreprises qui comprennent l&apos;IA</CheckLi><CheckLi>Une évaluation qui prouve vos vraies compétences</CheckLi><CheckLi>Certification Déclic IA pour vous démarquer</CheckLi><CheckLi>Vidéo de présentation — optionnelle, souvent décisive</CheckLi><CheckLi>La référence IA en France — soyez-en</CheckLi></ul><GoBtn href="/candidat" className="spbtn">Mon espace candidat</GoBtn></div>
      </div></div>

      <div className="sec rv"><div className="diffin"><div className="diffg"></div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="ey" style={{ color: 'var(--teal)' }}>Notre différence</div>
          <div className="st" style={{ color: '#fff' }}>Les autres vous noient.<br />Nous, on filtre.</div>
          <div className="ss" style={{ color: 'rgba(255,255,255,.45)', textAlign: 'left', margin: '12px 0 0' }}>Vos RH ne peuvent pas devenir experts IA du jour au lendemain. Nous, c&apos;est ce qu&apos;on fait depuis le premier jour. Et on est devenus incontournables pour ça.</div>
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="dr bad"><div className="drl">Plateformes généralistes</div><div className="drt">Des milliers de CV non vérifiés à trier pendant des semaines</div></div>
          <div className="dr bad"><div className="drl">Plateformes généralistes</div><div className="drt">Vos RH évaluent des compétences IA qu&apos;ils ne maîtrisent pas</div></div>
          <div className="dr good"><div className="drl">La Source IA</div><div className="drt">3 à 5 profils validés par nos experts IA, prêts à rencontrer</div></div>
          <div className="dr good"><div className="drl">La Source IA</div><div className="drt">Spécialistes IA. Références vérifiées. Entretien visio réalisé.</div></div>
        </div>
      </div></div>

      <div className="sec">
        <div className="shead rv"><div className="ey">Nos valeurs</div><div className="st">Ce en quoi nous croyons.</div></div>
        <div className="valgrid">
          <div className="vcard rv"><div className="vico"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1" /></svg></div><div className="vn">Sélection rigoureuse</div><div className="vx">Seuls les meilleurs profils</div></div>
          <div className="vcard rv"><div className="vico"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /><path d="M8 11h6M11 8v6" /></svg></div><div className="vn">Transparence totale</div><div className="vx">Profils vérifiés, processus clairs</div></div>
          <div className="vcard rv"><div className="vico"><svg viewBox="0 0 24 24"><path d="M12 3l2.4 5 5.6.7-4 3.9 1 5.5L12 17l-5 2.9 1-5.5-4-3.9 5.6-.7z" /></svg></div><div className="vn">Qualité avant tout</div><div className="vx">850 talents valent 50 000 CV</div></div>
          <div className="vcard rv"><div className="vico"><svg viewBox="0 0 24 24"><path d="M12 2C12 2 5 9 5 14a7 7 0 0 0 14 0c0-5-7-12-7-12z" /><path d="M9.5 14a2.5 2.5 0 0 0 2.5 2.5" /></svg></div><div className="vn">Confiance durable</div><div className="vx">Relations long terme talents/entreprises</div></div>
          <div className="vcard rv"><div className="vico"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5" /><path d="M9 14l-1 7 4-2 4 2-1-7" /></svg></div><div className="vn">Expertise IA réelle</div><div className="vx">L&apos;IA de l&apos;intérieur, pas en théorie</div></div>
          <div className="vcard rv"><div className="vico"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0-4 10.5V16h8v-2.5A6 6 0 0 0 12 3z" /><path d="M9.5 20h5M10 22h4" /></svg></div><div className="vn">Recrutement intelligent</div><div className="vx">Moins de temps perdu, plus de valeur</div></div>
        </div>
      </div>

      <div className="sec">
        <div className="secrow rv"><div><div className="ey">Talents disponibles</div><div className="sech">Profils évalués et certifiés</div><div className="secx">Testés, rencontrés et validés avant toute mise en relation</div></div><GoBtn href="/talents" as="span" className="seea">Voir tous les profils →</GoBtn></div>
        <div className="pgrid">
          {PROFILS.map((p) => <TalentCard key={p.nom} p={p} variant="home" rv />)}
        </div>
      </div>

      <div className="sec">
        <div className="secrow rv"><div><div className="ey">Offres publiées</div><div className="sech">CDI, CDD et Freelance IA</div></div><span className="seea">Toutes les offres →</span></div>
        <div className="jlist">
          <div className="jcard rv"><div className="jimg wa"><div className="jlogo">BNP</div></div><div className="jbody"><div><div className="jhdr"><div><div className="jt">Prompt Engineer Senior H/F</div><div className="jco">BNP Paribas · <b>Profil évalué requis</b></div></div></div><div className="jtags"><span className="jtag">Île-de-France</span><span className="jtag">CDI</span><span className="jtag bo">55 000 – 70 000 € / an</span></div></div><div className="jft"><div className="jdate">il y a 2 jours</div><GoBtn href="/recruteur" className="jbtn">Voir l&apos;offre</GoBtn></div></div></div>
          <div className="jcard rv"><div className="jimg co"><div className="jlogo">SAAS</div></div><div className="jbody"><div><div className="jhdr"><div><div className="jt">AI Content Manager H/F</div><div className="jco">Startup SaaS · <b>Profil évalué requis</b></div></div></div><div className="jtags"><span className="jtag">100% Remote</span><span className="jtag">Freelance</span><span className="jtag bo">350 – 450 € / jour</span></div></div><div className="jft"><div className="jdate">il y a 1 jour</div><GoBtn href="/recruteur" className="jbtn dk">Voir l&apos;offre</GoBtn></div></div></div>
          <div className="jcard rv"><div className="jimg pu"><div className="jlogo">CAP</div></div><div className="jbody"><div><div className="jhdr"><div><div className="jt">AI Automation Specialist H/F</div><div className="jco">Cabinet conseil · <b>Profil évalué requis</b></div></div></div><div className="jtags"><span className="jtag">Lyon - 69</span><span className="jtag">CDD 6 mois</span><span className="jtag bo">42 000 – 52 000 € / an</span></div></div><div className="jft"><div className="jdate">il y a 4 jours</div><GoBtn href="/recruteur" className="jbtn">Voir l&apos;offre</GoBtn></div></div></div>
        </div>
      </div>

      <div className="sec"><div className="bnrin rv"><div className="bnrg"></div><div className="bnrt"><h2>Formez-vous avec Déclic IA</h2><p>Certification reconnue par l&apos;État · Éligible CPF · Prochaine session à Paris</p></div><GoBtn href="/formation" className="bbtn">Voir les formations →</GoBtn></div></div>
    </div>
  );
}
