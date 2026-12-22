import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight, Search, Globe2, Users, Handshake, ShieldCheck, Wifi,
  WifiOff, Code2, Sprout, ShoppingCart, HeartPulse, GraduationCap,
  HardHat, Megaphone, Palette, Menu, Languages, BriefcaseBusiness
} from 'lucide-react';

const copy = {
  fr: {
    navDiscover:'Découvrir', navCommunity:'Communauté', navCollab:'Collaborations',
    login:'Se connecter', signup:'S’inscrire',
    eyebrow:'LE RÉSEAU PROFESSIONNEL INTERNATIONAL',
    headline:'Le monde professionnel, sans frontières.',
    intro:'Connectez-vous avec des professionnels, partagez vos expériences et construisez des opportunités partout dans le monde.',
    explore:'Découvrir les talents', create:'Créer un compte gratuitement',
    search:'Rechercher un professionnel, un métier ou un pays…',
    allDomains:'Tous les domaines', allCountries:'Tous les pays', searchBtn:'Rechercher',
    domains:'Explorer par domaine', people:'Des professionnels à découvrir',
    view:'Voir le profil', why:'Pourquoi choisir NEXORA ?',
    global:'Réseau international', globalDesc:'Rencontrez des professionnels au-delà des frontières.',
    safe:'Confidentialité maîtrisée', safeDesc:'Vous contrôlez les informations visibles sur votre profil.',
    everywhere:'Accessible partout', everywhereDesc:'Une expérience adaptée au mobile, à la tablette et au PC.',
    offline:'Prêt pour le hors ligne', offlineDesc:'Retrouvez l’interface essentielle après son premier chargement.',
    join:'Votre prochain contact professionnel est peut-être ici.',
    joinDesc:'Créez gratuitement votre profil et développez votre réseau.',
    footer:'Connect. Collaborate. Grow.',
    online:'En ligne', offlineLabel:'Mode hors ligne', status:'La connexion est nécessaire pour les échanges en direct.'
  },
  en: {
    navDiscover:'Discover', navCommunity:'Community', navCollab:'Collaborations',
    login:'Log in', signup:'Sign up',
    eyebrow:'THE INTERNATIONAL PROFESSIONAL NETWORK',
    headline:'The professional world, without borders.',
    intro:'Connect with professionals, share experience and build opportunities around the world.',
    explore:'Discover professionals', create:'Create a free account',
    search:'Search for a professional, skill or country…',
    allDomains:'All industries', allCountries:'All countries', searchBtn:'Search',
    domains:'Explore by industry', people:'Professionals to discover',
    view:'View profile', why:'Why choose NEXORA?',
    global:'Global network', globalDesc:'Meet professionals across borders.',
    safe:'Privacy by design', safeDesc:'You control what appears on your profile.',
    everywhere:'Access anywhere', everywhereDesc:'Designed for phones, tablets and computers.',
    offline:'Offline-ready', offlineDesc:'Access the essential app shell after its first load.',
    join:'Your next professional connection may be here.',
    joinDesc:'Create your free profile and grow your network.',
    footer:'Connect. Collaborate. Grow.',
    online:'Online', offlineLabel:'Offline mode', status:'An internet connection is needed for live exchanges.'
  }
};

const domains = [
  [Code2,'Informatique','Technology'],[Sprout,'Agriculture','Agriculture'],
  [ShoppingCart,'Commerce','Commerce'],[HeartPulse,'Santé','Healthcare'],
  [GraduationCap,'Éducation','Education'],[HardHat,'Construction','Construction'],
  [Megaphone,'Communication','Communications'],[Palette,'Artisanat','Crafts']
];

const professionals = [
  {name:'Alexandre Martin',job:'Développeur Full Stack',country:'France',initials:'AM',color:'blue'},
  {name:'Fatima Zahra',job:'Agronome',country:'Maroc',initials:'FZ',color:'rose'},
  {name:'John Okafor',job:'Entrepreneur',country:'Nigeria',initials:'JO',color:'green'},
  {name:'Maria Lopez',job:'Designer UX/UI',country:'Espagne',initials:'ML',color:'purple'}
];

export default function App() {
  const [lang,setLang] = useState('fr');
  const [query,setQuery] = useState('');
  const [domain,setDomain] = useState('');
  const [menuOpen,setMenuOpen] = useState(false);
  const [online,setOnline] = useState(navigator.onLine);
  const t = copy[lang];

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  const filtered = useMemo(() => professionals.filter(p =>
    `${p.name} ${p.job} ${p.country}`.toLowerCase().includes(query.toLowerCase())
  ),[query]);

  return <div className="app">
    <header className="topbar">
      <a className="brand" href="#home" aria-label="NEXORA accueil">
        <span className="brand-mark"><Globe2 size={29}/></span>
        <span><strong>NEXORA</strong><small>Connect. Collaborate. Grow.</small></span>
      </a>
      <button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu"><Menu/></button>
      <nav className={menuOpen?'nav open':'nav'}>
        <a href="#discover">{t.navDiscover}</a><a href="#community">{t.navCommunity}</a><a href="#collaborate">{t.navCollab}</a>
      </nav>
      <div className="actions">
        <button className="language" onClick={()=>setLang(lang==='fr'?'en':'fr')}><Languages size={17}/>{lang.toUpperCase()}</button>
        <a className="btn btn-ghost" href="#login">{t.login}</a>
        <a className="btn btn-primary" href="#signup">{t.signup}</a>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-copy">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.headline.split(',')[0]}, <em>{t.headline.split(',').slice(1).join(',').trim()}</em></h1>
          <p>{t.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#discover">{t.explore}<ArrowRight size={17}/></a>
            <a className="btn btn-light" href="#signup">{t.create}</a>
          </div>
          <div className="hero-proof"><span><Globe2 size={16}/> 120+ pays visés</span><span><Users size={16}/> Tous les secteurs</span></div>
        </div>
        <div className="globe-art" aria-hidden="true">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="globe"><Globe2 size={210} strokeWidth={0.65}/></div>
          <span className="node node-a">AM</span><span className="node node-b">FZ</span><span className="node node-c">JO</span>
        </div>
      </section>

      <section className="search-panel" aria-label="Recherche de professionnels">
        <Search size={20}/>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/>
        <select value={domain} onChange={e=>setDomain(e.target.value)} aria-label={t.allDomains}>
          <option value="">{t.allDomains}</option>
          {domains.map((d)=> <option key={d[1]} value={d[1]}>{lang==='fr'?d[1]:d[2]}</option>)}
        </select>
        <select aria-label={t.allCountries}><option>{t.allCountries}</option><option>Benin</option><option>France</option><option>Algeria</option></select>
        <button className="btn btn-primary" onClick={()=>document.querySelector('#discover')?.scrollIntoView({behavior:'smooth'})}>{t.searchBtn}</button>
      </section>

      <section className="section" id="discover">
        <div className="section-heading"><div><span className="eyebrow">NEXORA NETWORK</span><h2>{t.domains}</h2></div></div>
        <div className="domain-grid">
          {domains.map(([Icon,fr,en])=><button className={domain===fr?'domain-card selected':'domain-card'} key={fr} onClick={()=>setDomain(domain===fr?'':fr)}>
            <Icon size={24}/><span>{lang==='fr'?fr:en}</span>
          </button>)}
        </div>
      </section>

      <section className="section" id="community">
        <div className="section-heading"><div><span className="eyebrow">MEET THE NETWORK</span><h2>{t.people}</h2></div><span className="muted">{filtered.length} profils affichés dans la démonstration</span></div>
        <div className="people-grid">
          {filtered.map(p=><article className="person-card" key={p.name}>
            <div className={`avatar ${p.color}`}>{p.initials}</div><div className="person-info"><h3>{p.name}</h3><p>{p.job}</p><small><Globe2 size={13}/>{p.country}</small></div>
            <button className="profile-link" onClick={()=>alert('Les profils détaillés seront activés dans un prochain module.')}>{t.view}<ArrowRight size={15}/></button>
          </article>)}
          {filtered.length===0&&<p className="muted">Aucun profil dans cette démonstration.</p>}
        </div>
      </section>

      <section className="benefits section" id="collaborate">
        <div className="section-heading"><div><span className="eyebrow">BUILT FOR CONNECTION</span><h2>{t.why}</h2></div></div>
        <div className="benefit-grid">
          {[[Globe2,t.global,t.globalDesc],[ShieldCheck,t.safe,t.safeDesc],[BriefcaseBusiness,t.everywhere,t.everywhereDesc],[WifiOff,t.offline,t.offlineDesc]].map(([Icon,title,desc])=><article className="benefit-card" key={title}><span className="benefit-icon"><Icon size={23}/></span><h3>{title}</h3><p>{desc}</p></article>)}
        </div>
      </section>

      <section className="join-banner" id="signup">
        <div><span className="eyebrow">YOUR NEXT CHAPTER</span><h2>{t.join}</h2><p>{t.joinDesc}</p></div>
        <a href="#login" className="btn btn-light">{t.create}<ArrowRight size={17}/></a>
      </section>
    </main>

    <footer className="footer" id="login">
      <a className="brand" href="#home"><span className="brand-mark"><Globe2 size={26}/></span><span><strong>NEXORA</strong><small>{t.footer}</small></span></a>
      <p>© {new Date().getFullYear()} NEXORA. Tous droits réservés.</p>
      <div className="network-status">{online?<Wifi size={15}/>:<WifiOff size={15}/>} {online?t.online:t.offlineLabel}</div>
      {!online&&<small className="offline-note">{t.status}</small>}
    </footer>
  </div>;
}
