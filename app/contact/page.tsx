import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  return (
    <div className="page active" id="p-contact-rec">
      <div className="contact-page">
        <div className="dark-hero">
          <div className="dark-hero-g"></div><div className="dark-hero-o"></div>
          <div className="dark-hero-in">
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: 'rgba(122,166,179,.8)', marginBottom: 12 }}>Accès recruteur · La Source IA</div>
            <h1>Parlons de votre <em>besoin IA.</em></h1>
            <p>Un conseiller spécialisé vous rappelle sous 24h avec une sélection de profils correspondant exactement à ce que vous cherchez.</p>
          </div>
        </div>
        <div className="contact-body">
          <div className="contact-card">
            <ContactForm />
          </div>
          <div className="contact-aside">
            <div className="aside-card">
              <div className="aside-title">Préférez nous appeler ?</div>
              <div className="tel-block">
                <div className="tel-ico"><svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.22 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.64a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg></div>
                <div><div className="tel-lbl">Disponible lun-ven 9h-18h</div><div className="tel-num">+33 1 XX XX XX XX</div></div>
              </div>
            </div>
            <div className="aside-card">
              <div className="aside-title">En quelques chiffres</div>
              <div className="aside-stat"><div className="aside-stat-ico">⚡</div><div><div className="aside-stat-v">48h</div><div className="aside-stat-l">Délai avant les premiers profils</div></div></div>
              <div className="aside-stat"><div className="aside-stat-ico">👥</div><div><div className="aside-stat-v">850+</div><div className="aside-stat-l">Talents IA validés disponibles</div></div></div>
              <div className="aside-stat"><div className="aside-stat-ico">⭐</div><div><div className="aside-stat-v">94%</div><div className="aside-stat-l">Taux de satisfaction recruteur</div></div></div>
            </div>
            <div className="aside-card">
              <div className="aside-title">Ce qu&apos;ils disent</div>
              <div className="aside-testi">&quot;En 48h j&apos;avais 4 Prompt Engineers de très haut niveau. Nos RH auraient mis 3 semaines. La différence est flagrante.&quot;</div>
              <div className="aside-testi-name">Antoine M.</div>
              <div className="aside-testi-role">DRH · Startup SaaS</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
