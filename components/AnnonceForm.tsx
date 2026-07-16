'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { lsiaPushLead } from '@/components/lsia';
import CityInput from '@/components/CityInput';

// Formulaire de dépôt d'annonce — IA rewrite (démo), boost, paiement (démo),
// envoi Web3Forms + pont CRM. ⚠️ Access key inchangée.
const ACCESS_KEY = '0b8404d1-f495-46a3-8664-87dbeab09b0c';

const IA_TEXTS = [
  "<strong>Prompt Engineer Senior H/F — Rejoignez l'aventure IA chez nous</strong><br><br>Nous construisons les systèmes IA de demain et cherchons quelqu'un qui pense en prompts et raisonne en pipelines.<br><br><strong>Vos missions :</strong><br>• Concevoir et optimiser des prompts complexes pour nos LLMs en production<br>• Collaborer avec les équipes data pour alimenter nos systèmes RAG<br>• Documenter et partager les meilleures pratiques en interne<br><br><strong>Ce qu'on cherche :</strong><br>• Maîtrise réelle de GPT-4, Claude, Gemini et techniques avancées de prompting<br>• Expérience avec LangChain, architectures RAG et embeddings<br>• Capacité à transformer un besoin métier flou en solution IA fonctionnelle<br><br><strong>Ce qu'on offre :</strong><br>Un environnement où l'IA n'est pas un mot à la mode mais un outil du quotidien.",
  "<strong>Votre mission, si vous l'acceptez</strong><br><br>Nous ne cherchons pas quelqu'un qui sait 'utiliser ChatGPT'. Nous cherchons quelqu'un qui sait le faire travailler pour de vrai.<br><br>En tant que Prompt Engineer au sein de notre équipe IA, vous serez au cœur de nos projets les plus stratégiques : automatisation de workflows, génération de contenu à grande échelle, systèmes de RAG pour nos clients enterprise.<br><br><strong>Profil recherché :</strong><br>• Expertise prouvée en LLMs et prompt engineering avancé<br>• Expériences concrètes sur des projets IA en production<br>• Esprit analytique, autonomie, sens du détail<br><br>Si vous avez la certification Déclic IA, vous passez en priorité.",
];

const BOOSTS = [
  { price: '0', name: 'Publication standard', badge: null, desc: 'Visible dans les résultats normaux', label: 'Inclus' },
  { price: '20', name: 'Boost 1 semaine', badge: '×5 visibilité', desc: '7 jours en tête · Priorité dans les résultats', label: '20 €' },
  { price: '36', name: 'Boost 2 semaines', badge: 'Populaire', desc: '14 jours · Notification aux candidats matchés', label: '36 €' },
  { price: '60', name: 'Boost 1 mois', badge: 'Meilleure offre', desc: '30 jours · Badge "Urgente" · Email candidats', label: '60 €' },
];

function fmtCard(v: string) {
  const d = v.replace(/\D/g, '').substring(0, 16);
  return d.replace(/(.{4})/g, '$1 ').trim();
}

export default function AnnonceForm() {
  const router = useRouter();
  const [ent, setEnt] = useState('');
  const [titre, setTitre] = useState('');
  const [desc, setDesc] = useState('');
  const [ct, setCt] = useState<string | null>(null);
  const [tele, setTele] = useState<string | null>(null);
  const [ack, setAck] = useState(false);
  const [iaLoading, setIaLoading] = useState(false);
  const [iaShow, setIaShow] = useState(false);
  const [iaIdx, setIaIdx] = useState(0);
  const [iaHtml, setIaHtml] = useState('');
  const [boost, setBoost] = useState('0');
  const [card, setCard] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  function iaRewrite() {
    setIaShow(false); setIaLoading(true);
    setTimeout(() => {
      setIaLoading(false);
      setIaHtml(IA_TEXTS[iaIdx % IA_TEXTS.length]);
      setIaIdx((i) => i + 1);
      setIaShow(true);
    }, 2000);
  }
  function useIA() {
    const tmp = document.createElement('div');
    tmp.innerHTML = iaHtml;
    setDesc(tmp.innerText);
    setIaShow(false);
  }

  async function submit() {
    const fd = new FormData();
    fd.append('access_key', ACCESS_KEY);
    fd.append('subject', 'Nouveau dépôt annonce - La Source IA');
    fd.append('name', ent || "Dépôt d'annonce");
    fd.append('entreprise', ent); fd.append('titre_poste', titre);
    setSending(true); setError('');
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
      const data = await r.json();
      if (data.success) {
        lsiaPushLead({
          nom: ent || "Dépôt d'annonce",
          contact: '', email: '', tel: '',
          source: "Site — Dépôt d'annonce",
          priorite: 'haute',
          notes: 'Annonce à diffuser : ' + (titre || '—') + '. À rappeler pour finaliser la diffusion.',
          note0: "Dépôt d'annonce depuis le site — orienter vers un conseiller",
        });
        setDone(true);
      } else {
        setSending(false);
        setError('Une erreur est survenue, veuillez réessayer.');
      }
    } catch {
      setSending(false);
      setError('Erreur réseau, veuillez réessayer.');
    }
  }

  if (done) {
    return (
      <div className="acard a-suc" id="annonce-suc" style={{ display: 'block', textAlign: 'center' }}>
        <div className="a-suc-ico">📞</div>
        <h3 style={{ fontFamily: "'Outfit',sans-serif", fontSize: 24, fontWeight: 900, color: 'var(--ink)', marginBottom: 10 }}>Votre demande est transmise !</h3>
        <p style={{ fontSize: 15, color: 'var(--ink2)', lineHeight: 1.7, maxWidth: 460, margin: '0 auto 22px' }}>Un conseiller La Source IA vous rappelle sous 24h pour finaliser et diffuser votre annonce auprès des bons profils IA évalués. Pas de mise en ligne en aveugle : on vous accompagne.</p>
        <button className="btn btn-dark" onClick={() => router.push('/contact')} style={{ margin: '0 auto', display: 'flex' }}>Parler à un conseiller maintenant →</button>
      </div>
    );
  }

  return (
    <div id="annonce-form-content">
      <div className="acard">
        <div className="acard-title"><div className="acard-num">1</div>Votre entreprise</div>
        <div className="acard-sub">Ces informations rassurent immédiatement les candidats.</div>
        <div className="agrid">
          <div className="ag"><label className="albl">Nom de l&apos;entreprise</label><input className="ainp" id="aEnt" type="text" placeholder="BNP Paribas, Startup SaaS…" value={ent} onChange={(e) => setEnt(e.target.value)} /></div>
          <div className="ag"><label className="albl">Site web</label><input className="ainp" type="url" placeholder="https://" /></div>
          <div className="ag"><label className="albl">Secteur d&apos;activité</label><select className="asel" defaultValue=""><option value="">Sélectionnez</option><option>Finance / Banque</option><option>Technologie / SaaS</option><option>Conseil</option><option>Retail</option><option>Santé</option><option>Autre</option></select></div>
          <div className="ag"><label className="albl">Taille de l&apos;entreprise</label><select className="asel" defaultValue=""><option value="">Sélectionnez</option><option>Moins de 50 salariés</option><option>50 à 250 salariés</option><option>250 à 1000 salariés</option><option>Plus de 1000 salariés</option></select></div>
        </div>
      </div>

      <div className="acard">
        <div className="acard-title"><div className="acard-num">2</div>Le poste</div>
        <div className="acard-sub">Soyez précis — c&apos;est ce qui attire les bons et écarte les mauvais.</div>
        <div className="agrid">
          <div className="ag full"><label className="albl">Intitulé du poste</label><input className="ainp" type="text" placeholder="ex : Prompt Engineer Senior H/F" id="aTitle" value={titre} onChange={(e) => setTitre(e.target.value)} /></div>
          <div className="ag"><label className="albl">Type de contrat</label>
            <div className="aradios" id="rg-ct">
              {['CDI', 'CDD', 'Freelance'].map((c) => (
                <label key={c} className={`aropt${ct === c ? ' on' : ''}`} onClick={() => setCt(c)}>
                  <input type="radio" name="ct" checked={ct === c} readOnly />{c}
                </label>
              ))}
            </div>
          </div>
          <div className="ag"><label className="albl">Lieu</label><CityInput className="ainp cityac" placeholder="Ville, code postal, Remote…" /></div>
          <div className="ag"><label className="albl">Rémunération</label><input className="ainp" type="text" placeholder="55 000 – 70 000 € / an" /></div>
          <div className="ag"><label className="albl">Expérience requise</label><select className="asel" defaultValue=""><option value="">Sélectionnez</option><option>Moins de 2 ans</option><option>2 à 5 ans</option><option>5 à 10 ans</option><option>Plus de 10 ans</option></select></div>
          <div className="ag"><label className="albl">Démarrage souhaité</label><input className="ainp" type="text" placeholder="Dès que possible, Septembre 2025…" /></div>
          <div className="ag full"><label className="albl">Compétences IA recherchées</label><input className="ainp" type="text" placeholder="Prompt Engineering, RAG, LangChain, GPT-4, Make…" /></div>
          <div className="ag full"><label className="albl">Mode de travail</label>
            <div className="aradios" id="rg-tele">
              {['Présentiel', 'Hybride', '100% Remote'].map((m) => (
                <label key={m} className={`aropt${tele === m ? ' on' : ''}`} onClick={() => setTele(m)}>
                  <input type="radio" name="tele" checked={tele === m} readOnly />{m}
                </label>
              ))}
            </div>
          </div>
          <div className="ag full">
            <div className={`ack${ack ? ' on' : ''}`} id="ackDeclic" onClick={() => setAck(a => !a)}>
              <input type="checkbox" checked={ack} onChange={() => { /* géré par le clic parent */ }} onClick={(e) => e.stopPropagation()} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>Réserver aux profils certifiés Déclic IA uniquement <span style={{ padding: '2px 9px', background: 'linear-gradient(135deg,#FCEFE6,#F7DEC9)', border: '1px solid rgba(238,108,41,.3)', borderRadius: 100, fontSize: 11, fontWeight: 700, color: '#9C3D12' }}>Badge Déclic IA</span></div>
                <div style={{ fontSize: 12, color: 'var(--ink3)', marginTop: 2 }}>Votre offre sera réservée aux talents ayant obtenu la certification Déclic IA — le label qualité IA le plus reconnu en France.</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="acard">
        <div className="acard-title"><div className="acard-num">3</div>Description du poste</div>
        <div className="acard-sub">Rédigez librement — notre IA transforme votre texte en annonce qui attire les meilleurs.</div>
        <div className="agrid">
          <div className="ag full"><label className="albl">Votre description <small>(texte libre)</small></label><textarea className="atxt" id="aDesc" placeholder="Décrivez le poste, les missions, le contexte de l'équipe… Pas besoin d'être parfait : notre IA s'occupe du reste." value={desc} onChange={(e) => setDesc(e.target.value)} /></div>
          <div className="ag full">
            <div className="ia-area">
              <div className="ia-header">
                <div className="ia-ico"><svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg></div>
                <div><div className="ia-title">Amélioration IA de votre annonce</div><div className="ia-sub">Notre IA reformule, structure et optimise votre texte pour attirer les meilleurs profils</div></div>
                <button className="ia-btn" onClick={iaRewrite}><svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>Améliorer avec l&apos;IA</button>
              </div>
              <div className={`ia-loading${iaLoading ? ' show' : ''}`} id="iaLoad"><div className="ia-spinner"></div>Analyse et amélioration de votre annonce en cours…</div>
              <div className={`ia-result${iaShow ? ' show' : ''}`} id="iaRes">
                <div id="iaResText" dangerouslySetInnerHTML={{ __html: iaHtml }} />
                <div className="ia-result-btns">
                  <button className="ia-sm-btn on" onClick={useIA}>Utiliser ce texte</button>
                  <button className="ia-sm-btn" onClick={iaRewrite}>Regénérer</button>
                  <button className="ia-sm-btn" onClick={() => setIaShow(false)}>Ignorer</button>
                </div>
              </div>
            </div>
          </div>
          <div className="ag full"><label className="albl">Profil idéal <small>(optionnel)</small></label><textarea className="atxt" style={{ minHeight: 80 }} placeholder="Décrivez la personnalité, la façon de travailler, les expériences souhaitées…" /></div>
        </div>
      </div>

      <div className="acard">
        <div className="acard-title"><div className="acard-num">4</div>Booster votre annonce <span style={{ fontSize: 13, fontWeight: 400, color: 'var(--ink3)', marginLeft: 4 }}>Optionnel</span></div>
        <div className="acard-sub">Votre offre est publiée sans boost. Choisissez une option pour la propulser en tête de liste.</div>
        <div className="boost-wrap">
          <div className="boost-title">🚀 Options de visibilité</div>
          <div className="boost-sub">Chaque semaine de boost multiplie la visibilité de votre annonce par 5 et la place en tête des résultats.</div>
          <div className="boost-opts">
            {BOOSTS.map((b) => (
              <label key={b.price} className={`bopt${boost === b.price ? ' on' : ''}`} onClick={() => setBoost(b.price)}>
                <input type="radio" name="boost" checked={boost === b.price} readOnly />
                <div className="bopt-info">
                  <div className="bopt-name">{b.name}{b.badge && <span className="bopt-badge">{b.badge}</span>}</div>
                  <div className="bopt-desc">{b.desc}</div>
                </div>
                <div className="bopt-price" style={b.price === '0' ? { color: 'var(--ink3)' } : undefined}>{b.label}</div>
              </label>
            ))}
          </div>
          <div className={`pay-area${boost !== '0' ? ' show' : ''}`} id="payArea">
            <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 14, fontWeight: 700, color: 'var(--ink)', marginBottom: 12 }}>Paiement sécurisé</div>
            <div className="pay-grid">
              <div className="ag full"><label className="albl">Numéro de carte</label><input className="ainp" type="text" placeholder="1234 5678 9012 3456" maxLength={19} value={card} onChange={(e) => setCard(fmtCard(e.target.value))} /></div>
              <div className="ag"><label className="albl">Expiration</label><input className="ainp" type="text" placeholder="MM / AA" maxLength={7} /></div>
              <div className="ag"><label className="albl">CVC</label><input className="ainp" type="text" placeholder="123" maxLength={3} /></div>
              <div className="ag full"><label className="albl">Nom sur la carte</label><input className="ainp" type="text" placeholder="Jean Dupont" /></div>
            </div>
            <div className="pay-total"><div className="pay-total-l">Total</div><div className="pay-total-r" id="payTot">{boost} €</div></div>
            <div className="pay-secure"><svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>Paiement 100% sécurisé · Stripe</div>
          </div>
        </div>
      </div>

      <button className="asub-btn" onClick={submit} disabled={sending}>
        {sending ? 'Envoi…' : (
          <>
            <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.22 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.64a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            Envoyer ma demande — un conseiller me rappelle
          </>
        )}
      </button>
      {error && <p id="annonce-err" style={{ color: '#c0392b', fontSize: 13, marginTop: 10, textAlign: 'center' }}>{error}</p>}
    </div>
  );
}
