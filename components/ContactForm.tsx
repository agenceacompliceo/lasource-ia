'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { lsiaPushLead } from '@/components/lsia';

// Formulaire « Parler à un conseiller » — envoi Web3Forms + pont CRM, identique à la référence.
// ⚠️ Access key inchangée.
const ACCESS_KEY = '9bcacb51-7f58-4c59-8a23-c9acd3b0a4e6';

const CONTRATS = ['CDI', 'CDD', 'Freelance', 'Peu importe'];

export default function ContactForm() {
  const router = useRouter();
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [tel, setTel] = useState('');
  const [ent, setEnt] = useState('');
  const [profil, setProfil] = useState('');
  const [msg, setMsg] = useState('');
  const [ct, setCt] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function submit() {
    const fd = new FormData();
    fd.append('access_key', ACCESS_KEY);
    fd.append('subject', 'Nouveau contact recruteur - La Source IA');
    fd.append('name', (prenom + ' ' + nom).trim() || 'Demande recruteur');
    fd.append('email', email); fd.append('phone', tel);
    fd.append('entreprise', ent); fd.append('profil', profil); fd.append('message', msg);
    setSending(true); setError('');
    try {
      const r = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd });
      const data = await r.json();
      if (data.success) {
        lsiaPushLead({
          nom: ent || ((prenom + ' ' + nom).trim() || 'Demande recruteur'),
          contact: (prenom + ' ' + nom).trim(),
          email, tel,
          source: 'Site — Parler à un conseiller',
          notes: 'Profil recherché : ' + (profil || '—') + ' · ' + (msg || ''),
          note0: 'Demande conseiller envoyée depuis le site',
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
      <div className="suc-box" id="contact-suc" style={{ display: 'block' }}>
        <div className="suc-ico">✅</div>
        <h3>Demande reçue !</h3>
        <p>Un conseiller La Source IA vous contacte sous 24h avec les premiers profils correspondant à votre besoin.</p>
        <button className="btn btn-dark" onClick={() => router.push('/talents')} style={{ margin: '20px auto 0', display: 'flex' }}>Voir les talents →</button>
      </div>
    );
  }

  return (
    <div id="contact-form-content">
      <div className="contact-title">Décrivez votre besoin</div>
      <div className="contact-sub">Notre équipe prend en charge votre recherche de A à Z.</div>
      <div className="contact-grid">
        <div className="fg"><label className="flbl">Prénom</label><input className="finp" type="text" placeholder="Jean" value={prenom} onChange={(e) => setPrenom(e.target.value)} /></div>
        <div className="fg"><label className="flbl">Nom</label><input className="finp" type="text" placeholder="Dupont" value={nom} onChange={(e) => setNom(e.target.value)} /></div>
        <div className="fg cfull"><label className="flbl">Email professionnel</label><input className="finp" type="email" placeholder="jean@entreprise.fr" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div className="fg"><label className="flbl">Téléphone</label><input className="finp" type="tel" placeholder="+33 6 XX XX XX XX" value={tel} onChange={(e) => setTel(e.target.value)} /></div>
        <div className="fg"><label className="flbl">Entreprise</label><input className="finp" type="text" placeholder="Votre entreprise" value={ent} onChange={(e) => setEnt(e.target.value)} /></div>
        <div className="fg cfull"><label className="flbl">Type de profil recherché</label>
          <select className="fsel" value={profil} onChange={(e) => setProfil(e.target.value)}>
            <option value="">Sélectionnez</option><option>Prompt Engineer</option><option>AI Content Manager</option><option>AI Automation Specialist</option><option>Data Analyst IA</option><option>AI Product Manager</option><option>LLM / ML Engineer</option><option>Autre profil IA</option>
          </select>
        </div>
        <div className="fg cfull"><label className="flbl">Type de contrat</label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {CONTRATS.map((c) => (
              <label key={c} className={`aropt${ct === c ? ' on' : ''}`} onClick={() => setCt(c)}>
                <input type="radio" name="ct2" checked={ct === c} readOnly />{c}
              </label>
            ))}
          </div>
        </div>
        <div className="fg cfull"><label className="flbl">Dites-nous en plus</label><textarea className="ftxt" placeholder="Contexte du besoin, compétences clés, délai souhaité, budget indicatif…" value={msg} onChange={(e) => setMsg(e.target.value)} /></div>
      </div>
      <button className="contact-submit" onClick={submit} disabled={sending}>
        {sending ? 'Envoi…' : 'Envoyer ma demande — on vous rappelle sous 24h →'}
      </button>
      {error && <p id="contact-err" style={{ color: '#c0392b', fontSize: 13, marginTop: 10, textAlign: 'center' }}>{error}</p>}
    </div>
  );
}
