'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { lsiaPushLead } from '@/components/lsia';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

const ACCESS_KEY = '9bcacb51-7f58-4c59-8a23-c9acd3b0a4e6';
const CONTRATS = ['CDI', 'CDD', 'Freelance', 'Peu importe'];

const inputCls = 'w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-jet placeholder-gray-400 focus:outline-none focus:border-orange focus:ring-2 focus:ring-orange/10 transition-colors bg-white';
const labelCls = 'block text-xs font-semibold text-jet mb-1.5';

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
      <div className="flex flex-col items-center text-center py-12 px-6">
        <div className="w-16 h-16 rounded-2xl bg-orange/10 flex items-center justify-center mb-5 text-orange">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-display font-black text-2xl text-jet mb-3">Demande reçue !</h3>
        <p className="text-sm text-gray-400 max-w-sm leading-relaxed mb-6">
          Un conseiller La Source IA vous contacte sous 24h avec les premiers profils correspondant à votre besoin.
        </p>
        <Button variant="dark" size="md" onClick={() => router.push('/talents')}>
          Voir les talents
        </Button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-display font-black text-2xl text-jet mb-1">Décrivez votre besoin</h2>
      <p className="text-sm text-gray-400 mb-6">Notre équipe prend en charge votre recherche de A à Z.</p>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelCls}>Prénom</label>
          <input className={inputCls} type="text" placeholder="Jean" value={prenom} onChange={(e) => setPrenom(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Nom</label>
          <input className={inputCls} type="text" placeholder="Dupont" value={nom} onChange={(e) => setNom(e.target.value)} />
        </div>
        <div className="col-span-2">
          <label className={labelCls}>Email professionnel</label>
          <input className={inputCls} type="email" placeholder="jean@entreprise.fr" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Téléphone</label>
          <input className={inputCls} type="tel" placeholder="+33 6 XX XX XX XX" value={tel} onChange={(e) => setTel(e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Entreprise</label>
          <input className={inputCls} type="text" placeholder="Votre entreprise" value={ent} onChange={(e) => setEnt(e.target.value)} />
        </div>
        <div className="col-span-2">
          <label className={labelCls}>Type de profil recherché</label>
          <select
            className={cn(inputCls, 'cursor-pointer')}
            value={profil}
            onChange={(e) => setProfil(e.target.value)}
          >
            <option value="">Sélectionnez</option>
            <option>Prompt Engineer</option>
            <option>AI Content Manager</option>
            <option>AI Automation Specialist</option>
            <option>Data Analyst IA</option>
            <option>AI Product Manager</option>
            <option>LLM / ML Engineer</option>
            <option>Autre profil IA</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className={labelCls}>Type de contrat</label>
          <div className="flex flex-wrap gap-2">
            {CONTRATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCt(c)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-semibold border transition-all',
                  ct === c
                    ? 'bg-orange text-white border-orange'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-orange/40 hover:text-orange'
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="col-span-2">
          <label className={labelCls}>Dites-nous en plus</label>
          <textarea
            className={cn(inputCls, 'resize-none h-28')}
            placeholder="Contexte du besoin, compétences clés, délai souhaité, budget indicatif…"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
          />
        </div>
      </div>

      <Button
        variant="primary"
        size="lg"
        className="w-full mt-6"
        onClick={submit}
        disabled={sending}
      >
        {sending ? 'Envoi…' : 'Envoyer ma demande — on vous rappelle sous 24h'}
      </Button>
      {error && <p className="text-rose text-xs text-center mt-3">{error}</p>}

      <div className="flex items-center gap-2.5 mt-4 justify-center">
        <Phone className="w-3.5 h-3.5 text-orange" />
        <span className="text-xs text-gray-400">Ou appelez-nous : <span className="font-semibold text-jet">+33 1 XX XX XX XX</span></span>
      </div>
    </div>
  );
}
