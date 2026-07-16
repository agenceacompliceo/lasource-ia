'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '@/components/Logo';
import { ShieldSvg, VidBadge } from '@/components/badges';

type Tab = 'overview' | 'profil' | 'offres' | 'messages';

function CChip({ children, defaultOn = false }: { children: React.ReactNode; defaultOn?: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return <div className={`cchip${on ? ' on' : ''}`} onClick={() => setOn(o => !o)}>{children}</div>;
}

const ToggleRow = ({ title, desc, id, defaultChecked = false }: { title: string; desc: string; id: string; defaultChecked?: boolean }) => (
  <div className="toggle-row">
    <div className="toggle-info"><div className="toggle-title">{title}</div><div className="toggle-desc">{desc}</div></div>
    <label className="toggle"><input type="checkbox" id={id} defaultChecked={defaultChecked} /><div className="toggle-sl"></div></label>
  </div>
);

const StepDone = ({ label, status }: { label: string; status: string }) => (
  <div className="cstep done">
    <div className="cstep-ico"><svg viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg></div>
    <span className="cstep-label">{label}</span><span className="cstep-status">{status}</span>
  </div>
);
const StepTodo = ({ label }: { label: string }) => (
  <div className="cstep todo">
    <div className="cstep-ico"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg></div>
    <span className="cstep-label">{label}</span><span className="cstep-status">À compléter</span>
  </div>
);

export default function CandidatPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('overview');

  const snav = (t: Tab, label: string, icon: React.ReactNode, badge?: React.ReactNode) => (
    <div className={`snav-item${tab === t ? ' on' : ''}`} onClick={() => setTab(t)}>{icon}{label}{badge}</div>
  );

  return (
    <div className="page active" id="p-cand-dash">
      <div className="cand-dash">
        <aside className="cand-sidebar">
          <div className="sidebrand">
            <div className="sidebrand-title">
              <Logo gradId="ldS" style={{ width: 21, height: 25 }} />
              La Source IA
            </div>
            <div className="sidebrand-sub">Espace candidat</div>
          </div>
          <div className="sidenav">
            <div className="snav-group">
              <div className="snav-lbl">Mon espace</div>
              {snav('overview', 'Tableau de bord', <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>)}
              {snav('profil', 'Mon profil', <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>)}
              {snav('offres', 'Offres matchées', <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /></svg>, <span className="snav-badge new">8</span>)}
              {snav('messages', 'Messages', <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>, <span className="snav-badge">3</span>)}
            </div>
            <div className="snav-group">
              <div className="snav-lbl">Compte</div>
              <div className="snav-item" onClick={() => router.push('/')}><svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>Se déconnecter</div>
            </div>
          </div>
          <div className="side-foot" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img style={{ width: 34, height: 34, borderRadius: 9, objectFit: 'cover' }} src="https://randomuser.me/api/portraits/women/44.jpg" alt="" />
            <div><div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>Sarah K.</div><div style={{ fontSize: 12, color: 'var(--ink3)' }}>Prompt Engineer</div></div>
          </div>
        </aside>

        <main className="cand-main">
          {tab === 'overview' && (
            <div id="cd-overview">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="cand-avatar" src="https://randomuser.me/api/portraits/women/44.jpg" alt="" />
                  <div>
                    <div className="cand-name">Sarah K.</div>
                    <div className="cand-role">Prompt Engineer · Paris (Remote OK)</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 5 }}>
                      <div className="cb blue" style={{ fontSize: 11, padding: '2px 9px 2px 3px' }}><div className="cbico" style={{ width: 17, height: 17 }}><ShieldSvg /></div><span className="cbt">Certifiée Déclic IA 2025</span></div>
                      <VidBadge label="Vidéo en ligne" />
                    </div>
                  </div>
                </div>
                <button className="btn btn-grad" onClick={() => setTab('profil')}>Modifier mon profil</button>
              </div>

              <div className="dstats">
                <div className="dsc"><div className="dsc-ico" style={{ background: 'rgba(238,108,41,.1)', color: 'var(--a)' }}><svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg></div><div className="dsc-n">284</div><div className="dsc-l">Vues de votre profil</div><div className="dsc-trend">↑ +48 cette semaine</div></div>
                <div className="dsc"><div className="dsc-ico" style={{ background: 'rgba(122,166,179,.1)', color: '#5E8893' }}><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg></div><div className="dsc-n">3</div><div className="dsc-l">Entreprises intéressées</div><div className="dsc-trend">↑ +1 aujourd&apos;hui</div></div>
                <div className="dsc"><div className="dsc-ico" style={{ background: 'rgba(224,153,43,.1)', color: '#9C3D12' }}><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /></svg></div><div className="dsc-n">8</div><div className="dsc-l">Offres qui vous matchent</div><div className="dsc-trend">↑ Nouvelles offres</div></div>
                <div className="dsc"><div className="dsc-ico" style={{ background: 'rgba(232,97,92,.1)', color: 'var(--rose)' }}><svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" /></svg></div><div className="dsc-n" style={{ fontSize: 17, marginTop: 6, fontWeight: 700 }}>En ligne</div><div className="dsc-l">Vidéo de présentation</div><div className="dsc-trend">Visible aux recruteurs</div></div>
              </div>

              <div className="d2col">
                <div className="dsec">
                  <div className="dsec-title">Mes paramètres de recherche</div>
                  <div className="dsec-sub">Contrôlez ce que voient les recruteurs et votre statut.</div>
                  <ToggleRow id="togDispo" defaultChecked title="Je suis disponible" desc="Votre profil apparaît dans les recherches des recruteurs" />
                  <ToggleRow id="togVid" defaultChecked title="Vidéo de présentation visible" desc="Les recruteurs peuvent visionner votre vidéo 90 secondes" />
                  <ToggleRow id="togPass" title='Mode "passif"' desc="Visible en recherche mais non activement en recherche d'emploi" />
                  <ToggleRow id="togAlerts" defaultChecked title="Alertes email offres matchées" desc="Recevez les nouvelles offres correspondant à votre profil" />
                  <div style={{ marginTop: 18 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 8 }}>Type de poste recherché</div>
                    <div className="cchip-wrap">
                      <CChip defaultOn>CDI</CChip>
                      <CChip>CDD</CChip>
                      <CChip defaultOn>Freelance</CChip>
                      <CChip>Alternance</CChip>
                    </div>
                  </div>
                  <div style={{ marginTop: 16 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)', marginBottom: 8 }}>Disponibilité</div>
                    <select className="fsel" style={{ width: '100%' }} defaultValue="Disponible immédiatement"><option>Disponible immédiatement</option><option>Dans 2 semaines</option><option>Dans 1 mois</option><option>Dans 2+ mois</option></select>
                  </div>
                </div>
                <div>
                  <div className="dsec">
                    <div className="dsec-title">Complétude du profil</div>
                    <div className="dsec-sub">Un profil complet est 3x plus visible par les recruteurs</div>
                    <div style={{ marginBottom: 14 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}><span style={{ color: 'var(--ink2)' }}>Score global</span><span style={{ fontWeight: 700, color: 'var(--a)' }}>78%</span></div>
                      <div className="score-bar"><div className="score-fill" style={{ '--w': '78%' } as React.CSSProperties}></div></div>
                    </div>
                    <div className="csteps">
                      <StepDone label="Informations personnelles" status="Complété" />
                      <StepDone label="Évaluation technique IA" status="92/100" />
                      <StepDone label="Certification Déclic IA" status="Validée" />
                      <StepDone label="Vidéo de présentation" status="En ligne" />
                      <StepTodo label="Portfolio / GitHub" />
                      <StepTodo label="Lettre de motivation type" />
                    </div>
                  </div>
                  <div className="dsec">
                    <div className="dsec-title">Activité récente</div>
                    <div className="act-item"><div className="act-ico" style={{ background: 'rgba(238,108,41,.1)', color: 'var(--a)' }}><svg viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg></div><div><div className="act-t">BNP Paribas a consulté votre profil</div><div className="act-x">Prompt Engineer Senior</div></div><div className="act-time">2h</div></div>
                    <div className="act-item"><div className="act-ico" style={{ background: 'rgba(122,166,179,.1)', color: '#5E8893' }}><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg></div><div><div className="act-t">Nouveau message de Capgemini</div><div className="act-x">Proposition de mission freelance</div></div><div className="act-time">hier</div></div>
                    <div className="act-item"><div className="act-ico" style={{ background: 'rgba(232,97,92,.1)', color: 'var(--rose)' }}><svg viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" ry="2" /></svg></div><div><div className="act-t">Votre vidéo a été regardée 14 fois</div><div className="act-x">Cette semaine</div></div><div className="act-time">3j</div></div>
                  </div>
                </div>
              </div>

              <div className="dsec">
                <div className="dsec-title">Offres qui vous correspondent</div>
                <div className="dsec-sub">Sélectionnées par nos experts en fonction de votre profil et vos préférences</div>
                <div className="match-card"><div className="match-ico" style={{ background: 'linear-gradient(135deg,#F6E2C4,#EAD08B)', color: 'var(--ink2)' }}>BNP</div><div className="match-info"><div className="match-title">Prompt Engineer Senior H/F</div><div className="match-co">BNP Paribas · CDI · Île-de-France · 55 000 – 70 000 €/an</div><div className="match-tags"><span className="match-tag">CDI</span><span className="match-tag">Prompt Engineering</span><span className="match-tag">RAG</span></div></div><div className="match-score"><div className="match-score-n">96%</div><div className="match-score-l">matching</div><div style={{ display: 'flex', gap: 7, marginTop: 7 }}><button className="tr-btn outline" style={{ fontSize: 11 }}>Voir</button><button className="tr-btn solid" style={{ fontSize: 11 }}>Postuler</button></div></div></div>
                <div className="match-card"><div className="match-ico" style={{ background: 'linear-gradient(135deg,#FCF1EA,#F6DCC8)', color: 'var(--ink2)' }}>SaaS</div><div className="match-info"><div className="match-title">AI Content Manager H/F</div><div className="match-co">Startup SaaS · Freelance · 100% Remote · 350 – 450 €/j</div><div className="match-tags"><span className="match-tag">Freelance</span><span className="match-tag">Remote</span><span className="match-tag">3 mois</span></div></div><div className="match-score"><div className="match-score-n">88%</div><div className="match-score-l">matching</div><div style={{ display: 'flex', gap: 7, marginTop: 7 }}><button className="tr-btn outline" style={{ fontSize: 11 }}>Voir</button><button className="tr-btn solid" style={{ fontSize: 11 }}>Postuler</button></div></div></div>
                <div className="match-card"><div className="match-ico" style={{ background: 'linear-gradient(135deg,#FBF1EC,#F2E2D6)', color: 'var(--ink2)' }}>CAP</div><div className="match-info"><div className="match-title">Expert Prompt Engineering</div><div className="match-co">Capgemini · CDI · Paris · 60 000 – 75 000 €/an</div><div className="match-tags"><span className="match-tag">CDI</span><span className="match-tag">Grande entreprise</span></div></div><div className="match-score"><div className="match-score-n">82%</div><div className="match-score-l">matching</div><div style={{ display: 'flex', gap: 7, marginTop: 7 }}><button className="tr-btn outline" style={{ fontSize: 11 }}>Voir</button><button className="tr-btn solid" style={{ fontSize: 11 }}>Postuler</button></div></div></div>
              </div>
            </div>
          )}

          {tab === 'profil' && (
            <div id="cd-profil">
              <div className="dh"><div><div className="dh-title">Mon profil</div><div className="dh-sub">Informations visibles par les recruteurs</div></div><button className="btn btn-grad">Sauvegarder</button></div>
              <div className="dsec"><div className="dsec-title">Informations personnelles</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div className="fg"><label className="flbl">Prénom</label><input className="finp" type="text" defaultValue="Sarah" /></div>
                  <div className="fg"><label className="flbl">Nom</label><input className="finp" type="text" defaultValue="K." /></div>
                  <div className="fg"><label className="flbl">Titre du profil</label><input className="finp" type="text" defaultValue="Prompt Engineer Senior" /></div>
                  <div className="fg"><label className="flbl">Localisation</label><input className="finp" type="text" defaultValue="Paris (Remote OK)" /></div>
                  <div className="fg" style={{ gridColumn: '1/-1' }}><label className="flbl">Présentation visible sur votre profil</label><textarea className="ftxt" style={{ minHeight: 110 }} defaultValue="Expert en Prompt Engineering avec 4 ans d'expérience sur des projets IA enterprise. Spécialisée en architecture RAG, fine-tuning et intégration de LLMs dans des systèmes complexes." /></div>
                </div>
              </div>
              <div className="dsec"><div className="dsec-title">Compétences IA</div><div className="fg" style={{ marginTop: 0 }}><label className="flbl">Outils et technologies maîtrisés</label><input className="finp" type="text" defaultValue="ChatGPT, Claude, Midjourney, LangChain, RAG, Pinecone, Python" /></div></div>
              <div className="dsec"><div className="dsec-title">Vidéo de présentation</div>
                <div style={{ background: 'var(--bg)', borderRadius: 13, padding: 22, textAlign: 'center' }}>
                  <div style={{ fontSize: 34, marginBottom: 10 }}>📹</div>
                  <div style={{ fontFamily: "'Outfit',sans-serif", fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 5 }}>Votre vidéo est en ligne</div>
                  <div style={{ fontSize: 13, color: 'var(--ink3)', marginBottom: 14 }}>Durée : 1 min 24 sec · Vue 47 fois cette semaine</div>
                  <div style={{ display: 'flex', gap: 9, justifyContent: 'center' }}>
                    <button className="tr-btn outline">Remplacer</button>
                    <button className="tr-btn solid" style={{ background: 'var(--rose)' }}>Supprimer</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'offres' && (
            <div id="cd-offres">
              <div className="dh"><div><div className="dh-title">Offres matchées</div><div className="dh-sub">8 offres correspondent à votre profil</div></div></div>
              <div className="match-card"><div className="match-ico" style={{ background: 'linear-gradient(135deg,#F6E2C4,#EAD08B)', color: 'var(--ink2)' }}>BNP</div><div className="match-info"><div className="match-title">Prompt Engineer Senior H/F</div><div className="match-co">BNP Paribas · CDI · Île-de-France · 55 000 – 70 000 €/an</div><div className="match-tags"><span className="match-tag">CDI</span><span className="match-tag">Certifié Déclic IA requis</span></div></div><div className="match-score"><div className="match-score-n">96%</div><div className="match-score-l">matching</div><div style={{ display: 'flex', gap: 7, marginTop: 7 }}><button className="tr-btn solid" style={{ fontSize: 11 }}>Postuler</button></div></div></div>
              <div className="match-card"><div className="match-ico" style={{ background: 'linear-gradient(135deg,#FCF1EA,#F6DCC8)', color: 'var(--ink2)' }}>SaaS</div><div className="match-info"><div className="match-title">AI Content Manager H/F</div><div className="match-co">Startup SaaS · Freelance · 350 – 450 €/j · Remote</div><div className="match-tags"><span className="match-tag">Freelance</span><span className="match-tag">Remote</span></div></div><div className="match-score"><div className="match-score-n">88%</div><div className="match-score-l">matching</div><div style={{ display: 'flex', gap: 7, marginTop: 7 }}><button className="tr-btn solid" style={{ fontSize: 11 }}>Postuler</button></div></div></div>
              <div className="match-card"><div className="match-ico" style={{ background: 'linear-gradient(135deg,#FBF1EC,#F2E2D6)', color: 'var(--ink2)' }}>CAP</div><div className="match-info"><div className="match-title">Expert Prompt Engineering</div><div className="match-co">Capgemini · CDI · Paris · 60 000 – 75 000 €/an</div><div className="match-tags"><span className="match-tag">CDI</span><span className="match-tag">Grande entreprise</span></div></div><div className="match-score"><div className="match-score-n">82%</div><div className="match-score-l">matching</div><div style={{ display: 'flex', gap: 7, marginTop: 7 }}><button className="tr-btn solid" style={{ fontSize: 11 }}>Postuler</button></div></div></div>
            </div>
          )}

          {tab === 'messages' && (
            <div id="cd-messages">
              <div className="dh"><div><div className="dh-title">Messages</div><div className="dh-sub">3 conversations actives</div></div></div>
              <div className="dsec">
                <div className="match-card"><div className="match-ico" style={{ background: 'linear-gradient(135deg,#F6E2C4,#EAD08B)', color: 'var(--ink2)' }}>BNP</div><div className="match-info"><div className="match-title">BNP Paribas — RH</div><div className="match-co" style={{ marginTop: 4, fontStyle: 'italic' }}>&quot;Bonjour Sarah, nous avons bien consulté votre profil et…&quot;</div></div><div style={{ textAlign: 'right' }}><div style={{ fontSize: 11, color: 'var(--ink3)' }}>il y a 2h</div><div style={{ width: 9, height: 9, background: 'var(--a)', borderRadius: '50%', margin: '7px 0 0 auto' }}></div></div></div>
                <div className="match-card"><div className="match-ico" style={{ background: 'linear-gradient(135deg,#FBF1EC,#F2E2D6)', color: 'var(--ink2)' }}>CAP</div><div className="match-info"><div className="match-title">Capgemini — Recrutement</div><div className="match-co" style={{ marginTop: 4, fontStyle: 'italic' }}>&quot;Merci pour votre intérêt. Nous aimerions vous proposer…&quot;</div></div><div style={{ textAlign: 'right' }}><div style={{ fontSize: 11, color: 'var(--ink3)' }}>hier</div><div style={{ width: 9, height: 9, background: 'var(--a)', borderRadius: '50%', margin: '7px 0 0 auto' }}></div></div></div>
                <div className="match-card"><div className="match-ico" style={{ background: 'linear-gradient(135deg,#FCEFE6,#F7DEC9)', color: 'var(--a)' }}>LSI</div><div className="match-info"><div className="match-title">Équipe La Source IA</div><div className="match-co" style={{ marginTop: 4, fontStyle: 'italic' }}>&quot;Votre profil est complet à 78%. Ajoutez votre portfolio pour augmenter…&quot;</div></div><div style={{ textAlign: 'right' }}><div style={{ fontSize: 11, color: 'var(--ink3)' }}>3j</div></div></div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
