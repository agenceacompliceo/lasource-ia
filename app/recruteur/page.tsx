'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Logo from '@/components/Logo';
import TalentCard from '@/components/TalentCard';
import BoostModal from '@/components/BoostModal';
import { PROFILS, DASH_RECOS } from '@/data/candidats';

type Tab = 'overview' | 'talents' | 'pipeline' | 'offres';

const BoostPillSvg = () => (
  <svg viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>
);

export default function RecruteurPage() {
  const router = useRouter();
  const [view, setView] = useState<'login' | 'dash'>('login');
  const [email, setEmail] = useState('');
  const [pwd, setPwd] = useState('');
  const [tab, setTab] = useState<Tab>('overview');
  const [boostJob, setBoostJob] = useState<string | null>(null);

  function doLogin() {
    if (!email) setEmail('demo@entreprise.fr');
    if (!pwd) setPwd('demo123');
    setTimeout(() => setView('dash'), 280);
  }

  if (view === 'login') {
    return (
      <div className="page active" id="p-login">
        <div className="auth-page">
          <div className="auth-o1"></div><div className="auth-o2"></div>
          <div className="auth-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 28 }}>
              <Logo gradId="ldB" />
              <span style={{ fontFamily: "'Outfit',sans-serif", fontSize: 18, fontWeight: 900, color: 'var(--ink)' }}>La Source IA</span>
            </div>
            <div className="auth-title">Espace recruteur</div>
            <div className="auth-sub">Accédez à 850 talents IA validés. Vos concurrents recherchent encore — vous, vous choisissez.</div>
            <div className="fg"><label className="flbl">Email professionnel</label><input className="finp" type="email" placeholder="jean@entreprise.fr" id="loginEmail" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
            <div className="fg"><label className="flbl">Mot de passe</label><input className="finp" type="password" placeholder="••••••••" id="loginPwd" value={pwd} onChange={(e) => setPwd(e.target.value)} /></div>
            <div style={{ fontSize: 12, color: 'var(--a)', textAlign: 'right', cursor: 'pointer', marginTop: -8, marginBottom: 12 }}>Mot de passe oublié ?</div>
            <button className="auth-submit" onClick={doLogin}>Accéder à la plateforme →</button>
            <div className="auth-or">ou</div>
            <button className="google-btn" onClick={doLogin}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
              Continuer avec Google
            </button>
            <div className="auth-link">Pas encore de compte ? <a onClick={() => router.push('/annonce')}>Créer un compte recruteur</a></div>
            <div className="demo-note">Démo : tout email/mot de passe fonctionne</div>
          </div>
        </div>
      </div>
    );
  }

  const snav = (t: Tab, label: string, icon: React.ReactNode, badge?: React.ReactNode) => (
    <div className={`snav-item${tab === t ? ' on' : ''}`} onClick={() => setTab(t)}>{icon}{label}{badge}</div>
  );

  return (
    <div className="page active" id="p-dash">
      <div className="dash">
        <aside className="sidebar">
          <div className="sidebrand">
            <div className="sidebrand-title">
              <Logo gradId="ldS" style={{ width: 21, height: 25 }} />
              La Source IA
            </div>
            <div className="sidebrand-sub">Espace recruteur</div>
          </div>
          <div className="sidenav">
            <div className="snav-group">
              <div className="snav-lbl">Navigation</div>
              {snav('overview', "Vue d'ensemble", <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>)}
              {snav('talents', 'Talents disponibles', <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>, <span className="snav-badge">850</span>)}
              {snav('pipeline', 'Pipeline', <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>, <span className="snav-badge new">4</span>)}
              {snav('offres', 'Mes offres', <svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>, <span className="snav-badge">3</span>)}
              <div className="snav-item" onClick={() => router.push('/annonce')}><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" /></svg>Déposer une annonce</div>
              <div className="snav-item" onClick={() => router.push('/talents')}><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /></svg>Rechercher des talents</div>
            </div>
            <div className="snav-group">
              <div className="snav-lbl">Compte</div>
              <div className="snav-item" onClick={() => router.push('/')}><svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>Se déconnecter</div>
            </div>
          </div>
          <div className="side-foot" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 9, background: 'linear-gradient(135deg,var(--a),var(--a2))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0 }}>JD</div>
            <div><div style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>Jean Dupont</div><div style={{ fontSize: 12, color: 'var(--ink3)' }}>BNP Paribas</div></div>
          </div>
        </aside>
        <main className="dmain" id="dmain">
          {tab === 'overview' && (
            <div id="ds-overview">
              <div className="dh"><div><div className="dh-title">Bonjour, Jean 👋</div><div className="dh-sub">Vos recrutements IA en cours.</div></div><button className="btn btn-grad" onClick={() => router.push('/annonce')}><svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>Nouvelle annonce</button></div>
              <div className="dstats">
                <div className="dsc"><div className="dsc-ico" style={{ background: 'rgba(238,108,41,.1)', color: 'var(--a)' }}><svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg></div><div className="dsc-n">12</div><div className="dsc-l">Profils présélectionnés</div><div className="dsc-trend">↑ +3 cette semaine</div></div>
                <div className="dsc"><div className="dsc-ico" style={{ background: 'rgba(122,166,179,.1)', color: '#5E8893' }}><svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg></div><div className="dsc-n">4</div><div className="dsc-l">En cours d&apos;entretien</div><div className="dsc-trend">↑ Actif</div></div>
                <div className="dsc"><div className="dsc-ico" style={{ background: 'rgba(224,153,43,.1)', color: '#9C3D12' }}><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /></svg></div><div className="dsc-n">3</div><div className="dsc-l">Offres actives</div><div className="dsc-trend">↑ 2 nouvelles cand.</div></div>
                <div className="dsc"><div className="dsc-ico" style={{ background: 'rgba(232,97,92,.1)', color: 'var(--rose)' }}><svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg></div><div className="dsc-n">2</div><div className="dsc-l">Recrutements finalisés</div><div className="dsc-trend">↑ Ce mois</div></div>
              </div>
              <div className="d2col">
                <div className="dsec"><div className="dsec-title">Profils recommandés</div><div className="dsec-sub">Sélectionnés selon vos besoins actuels</div>
                  {DASH_RECOS.map((r) => (
                    <div className="dp-row" key={r.nom}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img className="dp-av" src={r.avatar} alt="" />
                      <div className="dp-info">
                        <div className="dp-name">{r.nom} {r.badges.includes('cert') && <span className="dp-badge cert">Déclic IA</span>} {r.badges.includes('vid') && <span className="dp-badge vid">📹</span>}</div>
                        <div className="dp-role">{r.role}</div>
                        <div className="dp-tags">{r.tags.map((t) => <span key={t} className="dp-tag">{t}</span>)}</div>
                        <div className="dp-dispo">{r.dispo}</div>
                      </div>
                      <div className="dp-actions"><button className="dp-btn">Dossier</button><button className="dp-btn pri">Contacter</button></div>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="dsec"><div className="dsec-title">Activité récente</div>
                    <div className="act-item"><div className="act-ico" style={{ background: 'rgba(122,166,179,.1)', color: '#5E8893' }}><svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg></div><div><div className="act-t">Sarah K. a accepté votre demande</div><div className="act-x">Prompt Engineer · Déclic IA</div></div><div className="act-time">2h</div></div>
                    <div className="act-item"><div className="act-ico" style={{ background: 'rgba(238,108,41,.1)', color: 'var(--a)' }}><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /></svg></div><div><div className="act-t">Nouvelle candidature sur Prompt Engineer</div><div className="act-x">CDI · Île-de-France</div></div><div className="act-time">5h</div></div>
                    <div className="act-item"><div className="act-ico" style={{ background: 'rgba(232,97,92,.1)', color: 'var(--rose)' }}><svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg></div><div><div className="act-t">Thomas R. a rejoint votre équipe</div><div className="act-x">Prompt Engineer · CDI</div></div><div className="act-time">3j</div></div>
                  </div>
                  <div className="dsec"><div className="dsec-title">Offres actives</div>
                    <div className="dj-row"><div className="dj-ico" style={{ background: 'linear-gradient(135deg,#F6E2C4,#EAD08B)' }}><span>BNP</span></div><div className="dj-info"><div className="dj-t">Prompt Engineer Senior H/F</div><div className="dj-x">CDI · Île-de-France</div><div className="dj-stat"><span>Vues: <b>284</b></span><span>Cand: <b>12</b></span></div></div><div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span className="dj-status live">Live</span><span className="boost-pill" onClick={() => setBoostJob('Prompt Engineer H/F')}><BoostPillSvg />Boost</span></div></div>
                    <div className="dj-row"><div className="dj-ico" style={{ background: 'linear-gradient(135deg,#FCF1EA,#F6DCC8)' }}><span>SaaS</span></div><div className="dj-info"><div className="dj-t">AI Content Manager H/F</div><div className="dj-x">Freelance · Remote</div><div className="dj-stat"><span>Vues: <b>156</b></span><span>Cand: <b>7</b></span></div></div><div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span className="dj-status rev">Révision</span><span className="boost-pill" onClick={() => setBoostJob('AI Content H/F')}><BoostPillSvg />Boost</span></div></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {tab === 'talents' && (
            <div id="ds-talents">
              <div className="dh"><div><div className="dh-title">Talents disponibles</div><div className="dh-sub">850 profils évalués et validés</div></div><button className="btn btn-ghost" onClick={() => router.push('/talents')}>Recherche avancée</button></div>
              <div className="pgrid">
                {PROFILS.slice(0, 3).map((p) => <TalentCard key={p.nom} p={p} variant="dash" />)}
              </div>
            </div>
          )}
          {tab === 'pipeline' && (
            <div id="ds-pipeline">
              <div className="dh"><div><div className="dh-title">Pipeline de recrutement</div><div className="dh-sub">Suivez vos candidats étape par étape</div></div></div>
              <div className="pipe">
                <div className="pipecol"><div className="pipecol-t">Présélectionnés <span className="pipe-n" style={{ background: 'rgba(238,108,41,.12)', color: 'var(--a)' }}>5</span></div><div className="pipe-card"><div className="pipe-name">Sarah K.</div><div className="pipe-role">Prompt Engineer · 450 €/j</div><span className="pipe-cb cert">Déclic IA</span></div><div className="pipe-card"><div className="pipe-name">Marc L.</div><div className="pipe-role">AI Content · 380 €/j</div><span className="pipe-cb cert">Déclic IA</span></div><div className="pipe-card"><div className="pipe-name">Léa M.</div><div className="pipe-role">Data Analyst IA · 420 €/j</div><span className="pipe-cb ev">Évalué</span></div></div>
                <div className="pipecol"><div className="pipecol-t">Entretien RH <span className="pipe-n" style={{ background: 'rgba(224,153,43,.12)', color: '#9C3D12' }}>3</span></div><div className="pipe-card"><div className="pipe-name">Amélie B.</div><div className="pipe-role">AI Automation · 520 €/j</div><span className="pipe-cb ev">Évalué</span></div><div className="pipe-card"><div className="pipe-name">Nicolas T.</div><div className="pipe-role">Prompt Eng. · 470 €/j</div><span className="pipe-cb cert">Déclic IA</span></div></div>
                <div className="pipecol"><div className="pipecol-t">Technique <span className="pipe-n" style={{ background: 'rgba(210,85,27,.12)', color: 'var(--a2)' }}>2</span></div><div className="pipe-card"><div className="pipe-name">Thomas R.</div><div className="pipe-role">Prompt Eng. · 490 €/j</div><span className="pipe-cb cert">Déclic IA</span></div></div>
                <div className="pipecol"><div className="pipecol-t">Offre envoyée <span className="pipe-n" style={{ background: 'rgba(122,166,179,.12)', color: '#5E8893' }}>1</span></div><div className="pipe-card"><div className="pipe-name">Paul D.</div><div className="pipe-role">AI Automation · 500 €/j</div><span className="pipe-cb ev">Évalué</span></div></div>
              </div>
            </div>
          )}
          {tab === 'offres' && (
            <div id="ds-offres">
              <div className="dh"><div><div className="dh-title">Mes offres actives</div><div className="dh-sub">3 offres publiées</div></div><button className="btn btn-grad" onClick={() => router.push('/annonce')}>Publier une offre</button></div>
              <div className="jlist">
                <div className="jcard"><div className="jimg wa"><div className="jlogo">BNP</div></div><div className="jbody"><div><div className="jhdr"><div><div className="jt">Prompt Engineer Senior H/F</div><div className="jco">BNP Paribas · <b>Profil évalué requis</b></div></div><span className="dj-status live" style={{ flexShrink: 0 }}>Live</span></div><div className="jtags"><span className="jtag">CDI</span><span className="jtag bo">55 000 – 70 000 € / an</span></div></div><div className="jft"><div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--ink3)' }}><span>Vues: <b style={{ color: 'var(--ink)' }}>284</b></span><span>Cand: <b style={{ color: 'var(--ink)' }}>12</b></span></div><div style={{ display: 'flex', gap: 7 }}><span className="boost-pill" onClick={() => setBoostJob('Prompt Engineer H/F')}><BoostPillSvg />Booster</span><button className="jbtn">Gérer</button></div></div></div></div>
                <div className="jcard"><div className="jimg co"><div className="jlogo">SAAS</div></div><div className="jbody"><div><div className="jhdr"><div><div className="jt">AI Content Manager H/F</div><div className="jco">Startup SaaS · <b>Profil évalué requis</b></div></div><span className="dj-status rev" style={{ flexShrink: 0 }}>Révision</span></div><div className="jtags"><span className="jtag">Freelance</span><span className="jtag bo">350 – 450 € / jour</span></div></div><div className="jft"><div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--ink3)' }}><span>Vues: <b style={{ color: 'var(--ink)' }}>156</b></span><span>Cand: <b style={{ color: 'var(--ink)' }}>7</b></span></div><div style={{ display: 'flex', gap: 7 }}><span className="boost-pill" onClick={() => setBoostJob('AI Content H/F')}><BoostPillSvg />Booster</span><button className="jbtn">Gérer</button></div></div></div></div>
              </div>
            </div>
          )}
        </main>
      </div>
      <BoostModal job={boostJob} onClose={() => setBoostJob(null)} />
    </div>
  );
}
