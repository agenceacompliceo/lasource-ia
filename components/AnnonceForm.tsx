'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { lsiaPushLead } from '@/components/lsia';
import CityInput from '@/components/CityInput';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Zap, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';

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

const inputCls = 'w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-jet placeholder-gray-400 focus:outline-none focus:border-orange focus:ring-2 focus:ring-orange/10 transition-colors bg-white';
const labelCls = 'block text-xs font-semibold text-jet mb-1.5';

function StepCard({ num, title, subtitle, children }: { num: number; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-7 mb-5">
      <div className="flex items-center gap-3 mb-1">
        <div className="w-7 h-7 rounded-full bg-orange text-white text-xs font-black flex items-center justify-center shrink-0">{num}</div>
        <h3 className="font-display font-black text-jet text-lg">{title}</h3>
      </div>
      {subtitle && <p className="text-xs text-gray-400 mb-5 pl-10">{subtitle}</p>}
      {!subtitle && <div className="mb-5" />}
      {children}
    </div>
  );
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
      <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
        <div className="w-16 h-16 rounded-2xl bg-orange/10 flex items-center justify-center mb-5 text-orange mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="font-display font-black text-2xl text-jet mb-3">Votre demande est transmise !</h3>
        <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed mb-6">
          Un conseiller La Source IA vous rappelle sous 24h pour finaliser et diffuser votre annonce auprès
          des bons profils IA évalués. Pas de mise en ligne en aveugle : on vous accompagne.
        </p>
        <Button variant="dark" size="md" onClick={() => router.push('/contact')}>
          Parler à un conseiller maintenant
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Step 1 */}
      <StepCard num={1} title="Votre entreprise" subtitle="Ces informations rassurent immédiatement les candidats.">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Nom de l&apos;entreprise</label>
            <input className={inputCls} type="text" placeholder="BNP Paribas, Startup SaaS…" value={ent} onChange={(e) => setEnt(e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Site web</label>
            <input className={inputCls} type="url" placeholder="https://" />
          </div>
          <div>
            <label className={labelCls}>Secteur d&apos;activité</label>
            <select className={cn(inputCls, 'cursor-pointer')} defaultValue="">
              <option value="">Sélectionnez</option>
              <option>Finance / Banque</option><option>Technologie / SaaS</option>
              <option>Conseil</option><option>Retail</option><option>Santé</option><option>Autre</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Taille de l&apos;entreprise</label>
            <select className={cn(inputCls, 'cursor-pointer')} defaultValue="">
              <option value="">Sélectionnez</option>
              <option>Moins de 50 salariés</option><option>50 à 250 salariés</option>
              <option>250 à 1000 salariés</option><option>Plus de 1000 salariés</option>
            </select>
          </div>
        </div>
      </StepCard>

      {/* Step 2 */}
      <StepCard num={2} title="Le poste" subtitle="Soyez précis — c'est ce qui attire les bons et écarte les mauvais.">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className={labelCls}>Intitulé du poste</label>
            <input className={inputCls} type="text" placeholder="ex : Prompt Engineer Senior H/F" value={titre} onChange={(e) => setTitre(e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Type de contrat</label>
            <div className="flex flex-wrap gap-2">
              {['CDI', 'CDD', 'Freelance'].map((c) => (
                <button key={c} type="button" onClick={() => setCt(c)}
                  className={cn('px-4 py-2 rounded-full text-xs font-semibold border transition-all',
                    ct === c ? 'bg-orange text-white border-orange' : 'bg-white text-gray-500 border-gray-200 hover:border-orange/40 hover:text-orange')}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className={labelCls}>Lieu</label>
            <CityInput
              placeholder="Ville, code postal, Remote…"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-200 text-sm text-jet placeholder-gray-400 focus:outline-none focus:border-orange"
            />
          </div>
          <div>
            <label className={labelCls}>Rémunération</label>
            <input className={inputCls} type="text" placeholder="55 000 – 70 000 € / an" />
          </div>
          <div>
            <label className={labelCls}>Expérience requise</label>
            <select className={cn(inputCls, 'cursor-pointer')} defaultValue="">
              <option value="">Sélectionnez</option>
              <option>Moins de 2 ans</option><option>2 à 5 ans</option>
              <option>5 à 10 ans</option><option>Plus de 10 ans</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Démarrage souhaité</label>
            <input className={inputCls} type="text" placeholder="Dès que possible, Septembre 2025…" />
          </div>
          <div className="col-span-2">
            <label className={labelCls}>Compétences IA recherchées</label>
            <input className={inputCls} type="text" placeholder="Prompt Engineering, RAG, LangChain, GPT-4, Make…" />
          </div>
          <div className="col-span-2">
            <label className={labelCls}>Mode de travail</label>
            <div className="flex flex-wrap gap-2">
              {['Présentiel', 'Hybride', '100% Remote'].map((m) => (
                <button key={m} type="button" onClick={() => setTele(m)}
                  className={cn('px-4 py-2 rounded-full text-xs font-semibold border transition-all',
                    tele === m ? 'bg-orange text-white border-orange' : 'bg-white text-gray-500 border-gray-200 hover:border-orange/40 hover:text-orange')}>
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="col-span-2">
            <button
              type="button"
              onClick={() => setAck(a => !a)}
              className={cn(
                'w-full flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all',
                ack ? 'border-orange bg-orange/5' : 'border-gray-200 bg-white hover:border-orange/30'
              )}
            >
              <div className={cn('w-5 h-5 rounded border-2 shrink-0 mt-0.5 flex items-center justify-center transition-all',
                ack ? 'border-orange bg-orange' : 'border-gray-300')}>
                {ack && <svg className="w-3 h-3 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}><polyline points="20 6 9 17 4 12" /></svg>}
              </div>
              <div>
                <div className="text-sm font-semibold text-jet flex items-center gap-2 flex-wrap">
                  Réserver aux profils certifiés Déclic IA uniquement
                  <span className="px-2 py-0.5 bg-orange/10 border border-orange/30 rounded-full text-[11px] font-bold text-orange/80">
                    Badge Déclic IA
                  </span>
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  Votre offre sera réservée aux talents ayant obtenu la certification Déclic IA.
                </div>
              </div>
            </button>
          </div>
        </div>
      </StepCard>

      {/* Step 3 */}
      <StepCard num={3} title="Description du poste" subtitle="Rédigez librement — notre IA transforme votre texte en annonce qui attire les meilleurs.">
        <div className="space-y-4">
          <div>
            <label className={labelCls}>Votre description <span className="font-normal text-gray-400">(texte libre)</span></label>
            <textarea
              className={cn(inputCls, 'resize-none h-32')}
              placeholder="Décrivez le poste, les missions, le contexte de l'équipe… Pas besoin d'être parfait : notre IA s'occupe du reste."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            />
          </div>

          {/* IA area */}
          <div className="rounded-xl border border-gray-100 bg-gray-50/60 p-5">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-9 h-9 rounded-lg bg-orange/10 flex items-center justify-center text-orange shrink-0">
                <Zap className="w-4.5 h-4.5" />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-jet">Amélioration IA de votre annonce</div>
                <div className="text-xs text-gray-400">Notre IA reformule, structure et optimise votre texte</div>
              </div>
              <button
                type="button"
                onClick={iaRewrite}
                className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-orange text-white text-xs font-semibold hover:bg-orange-dark transition-colors"
              >
                <Zap className="w-3.5 h-3.5" />
                Améliorer avec l&apos;IA
              </button>
            </div>
            {iaLoading && (
              <div className="flex items-center gap-2.5 text-xs text-gray-400 py-2">
                <div className="w-4 h-4 border-2 border-orange border-t-transparent rounded-full animate-spin" />
                Analyse et amélioration en cours…
              </div>
            )}
            {iaShow && (
              <div className="mt-3">
                <div
                  className="text-sm text-jet leading-relaxed p-4 bg-white rounded-lg border border-gray-100"
                  dangerouslySetInnerHTML={{ __html: iaHtml }}
                />
                <div className="flex gap-2 mt-3">
                  <button type="button" onClick={useIA} className="px-3.5 py-1.5 rounded-lg bg-orange text-white text-xs font-semibold hover:bg-orange-dark transition-colors">Utiliser ce texte</button>
                  <button type="button" onClick={iaRewrite} className="px-3.5 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-500 hover:border-orange/40 hover:text-orange transition-colors">Regénérer</button>
                  <button type="button" onClick={() => setIaShow(false)} className="px-3.5 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-500 hover:text-jet transition-colors">Ignorer</button>
                </div>
              </div>
            )}
          </div>

          <div>
            <label className={labelCls}>Profil idéal <span className="font-normal text-gray-400">(optionnel)</span></label>
            <textarea
              className={cn(inputCls, 'resize-none h-20')}
              placeholder="Décrivez la personnalité, la façon de travailler, les expériences souhaitées…"
            />
          </div>
        </div>
      </StepCard>

      {/* Step 4 — Boost */}
      <StepCard num={4} title="Booster votre annonce" subtitle="Votre offre est publiée sans boost. Choisissez une option pour la propulser en tête de liste.">
        <div className="space-y-3">
          {BOOSTS.map((b) => (
            <label
              key={b.price}
              onClick={() => setBoost(b.price)}
              className={cn(
                'flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all',
                boost === b.price ? 'border-orange bg-orange/5' : 'border-gray-100 bg-white hover:border-orange/30'
              )}
            >
              <div className={cn('w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center transition-all',
                boost === b.price ? 'border-orange' : 'border-gray-300')}>
                {boost === b.price && <div className="w-2 h-2 rounded-full bg-orange" />}
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-jet flex items-center gap-2">
                  {b.name}
                  {b.badge && <span className="px-2 py-0.5 bg-orange/10 text-orange text-[10px] font-bold rounded-full">{b.badge}</span>}
                </div>
                <div className="text-xs text-gray-400">{b.desc}</div>
              </div>
              <div className={cn('text-sm font-bold shrink-0', b.price === '0' ? 'text-gray-400' : 'text-orange')}>
                {b.label}
              </div>
            </label>
          ))}

          {boost !== '0' && (
            <div className="mt-4 p-5 bg-gray-50/80 rounded-xl border border-gray-100">
              <p className="text-sm font-bold text-jet mb-4">Paiement sécurisé</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className={labelCls}>Numéro de carte</label>
                  <input className={inputCls} type="text" placeholder="1234 5678 9012 3456" maxLength={19} value={card} onChange={(e) => setCard(fmtCard(e.target.value))} />
                </div>
                <div>
                  <label className={labelCls}>Expiration</label>
                  <input className={inputCls} type="text" placeholder="MM / AA" maxLength={7} />
                </div>
                <div>
                  <label className={labelCls}>CVC</label>
                  <input className={inputCls} type="text" placeholder="123" maxLength={3} />
                </div>
                <div className="col-span-2">
                  <label className={labelCls}>Nom sur la carte</label>
                  <input className={inputCls} type="text" placeholder="Jean Dupont" />
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                <span className="text-sm font-semibold text-jet">Total</span>
                <span className="text-lg font-black text-orange">{boost} €</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-2">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
                Paiement 100% sécurisé · Stripe
              </div>
            </div>
          )}
        </div>
      </StepCard>

      <Button
        variant="primary"
        size="lg"
        className="w-full"
        onClick={submit}
        disabled={sending}
      >
        <Phone className="w-4 h-4" />
        {sending ? 'Envoi…' : 'Envoyer ma demande — un conseiller me rappelle'}
      </Button>
      {error && <p className="text-rose text-xs text-center mt-3">{error}</p>}
    </div>
  );
}
