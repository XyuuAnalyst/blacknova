import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play, Network, ShieldCheck, BookOpen, Globe2 } from 'lucide-react';
import { articles, categories, insights } from '../data/content';
import { ArticleCard, CategoryCard, Eyebrow, SectionHeading, FeatureStrip } from '../components/Sections';

function NetworkVisual() {
  return <div className="network-visual"><div className="visual-glow"/><div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/><div className="visual-core"><Network size={39}/><span>DECENTRALIZED<br/>BY DESIGN</span></div>{Array.from({length: 8}, (_, i) => <div key={i} className={`node node-${i + 1}`}><span/></div>)}<div className="visual-caption cap-left">01 / OPEN NETWORKS</div><div className="visual-caption cap-right">BLOCKCHAIN · WEB3 · BEYOND</div></div>;
}

export default function Home() {
  return <>
    <section className="hero wrap"><div className="hero-copy"><Eyebrow>THE FUTURE IS DECENTRALIZED</Eyebrow><h1>Understand blockchain.<br/><span>Explore Web3.</span><br/>Shape tomorrow.</h1><p className="hero-desc">The internet is evolving. Build your understanding of blockchain, digital assets, and decentralized technology — one clear concept at a time.</p><div className="hero-actions"><Link className="btn btn-primary" to="/academy">Explore the academy <ArrowUpRight size={17}/></Link><Link className="btn btn-quiet" to="/learn"><span className="play-icon"><Play size={12} fill="currentColor"/></span> Discover Web3</Link></div><div className="hero-proof"><div className="proof-dots"><i>◈</i><i>⌘</i><i>₿</i></div><span>Curiosity is your starting point.</span></div></div><NetworkVisual/><div className="hero-index"><span>01</span><i/> A NEW WAY TO UNDERSTAND THE INTERNET</div></section>
    <div className="wrap"><FeatureStrip/></div>
    <section className="section intro-section"><div className="wrap intro-grid"><div><Eyebrow>THE BIGGER PICTURE</Eyebrow><h2>The internet is changing.<br/><span>Understand what comes next.</span></h2></div><div className="intro-text"><p>From digital ownership to open financial systems, blockchain is introducing new ways to coordinate, build, and exchange value online.</p><p>BLOCKNOVA makes these ideas easier to understand with structured learning and thoughtful perspectives — without the noise.</p><Link to="/about" className="text-link">Our approach <ArrowUpRight size={16}/></Link></div></div></section>
    <section className="section academy-section"><div className="wrap"><SectionHeading eyebrow="YOUR LEARNING STARTS HERE" title="Explore the world of Web3." desc="A growing library of concepts and technologies, organized to make complex ideas feel approachable." link="Explore all topics" to="/academy"/><div className="category-grid">{categories.map(c => <CategoryCard key={c.id} item={c}/>)}</div></div></section>
    <section className="section featured-section"><div className="wrap"><SectionHeading eyebrow="THE ESSENTIALS" title="Start with the fundamentals." desc="Carefully selected guides to help you build a strong foundation in blockchain and Web3." link="Browse learning library"/><div className="article-grid">{articles.slice(0, 3).map(a => <ArticleCard key={a.id} article={a}/>)}</div></div></section>
    <section className="insight-band"><div className="wrap insight-band-inner"><div className="insight-band-copy"><Eyebrow>THOUGHTFUL BY DESIGN</Eyebrow><h2>Beyond the headlines.<br/><span>Into the technology.</span></h2><p>Go deeper with perspectives on the systems, ideas, and people shaping the decentralized ecosystem.</p><Link to="/insights" className="btn btn-outline">Explore insights <ArrowUpRight size={16}/></Link></div><div className="insight-stack">{insights.slice(0, 2).map((x, i) => <Link to="/insights" className="insight-row" key={x.title}><span className="insight-number">0{i + 1}</span><div><span className="meta-tag">{x.tag}</span><h3>{x.title}</h3><small>{x.time}</small></div><ArrowUpRight size={18}/></Link>)}</div></div></section>
    <section className="section principles-section"><div className="wrap"><SectionHeading eyebrow="WHY BLOCKNOVA" title="Knowledge before noise." desc="A better way to explore an industry that moves fast and speaks in complex terms."/><div className="principle-grid"><div><BookOpen/><h3>Structured learning</h3><p>Follow a clear path from first principles to more advanced ideas.</p></div><div><ShieldCheck/><h3>Clarity over hype</h3><p>Understand the mechanics, limitations, and risks behind the technology.</p></div><div><Globe2/><h3>Open perspective</h3><p>Explore a global ecosystem built by communities around the world.</p></div></div></div></section>
    <section className="newsletter-section"><div className="wrap newsletter-box"><div><Eyebrow>THE BLOCKNOVA BRIEFING</Eyebrow><h2>Stay curious.<br/><span>Stay informed.</span></h2><p>Occasional notes on blockchain ideas, useful explainers, and the evolving Web3 ecosystem.</p></div><NewsletterForm/></div></section>
  </>;
}

export function NewsletterForm() {
  const [state, setState] = React.useState('');
  function submit(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    if (!email || !String(email).includes('@')) { setState('Please enter a valid email address.'); return; }
    setState('Thanks — this demo form is ready to connect to a newsletter service.');
    e.currentTarget.reset();
  }
  return <form className="newsletter-form" onSubmit={submit}><label htmlFor="newsletter-email">YOUR EMAIL ADDRESS</label><div><input id="newsletter-email" name="email" type="email" placeholder="you@example.com" required/><button type="submit" aria-label="Subscribe"><ArrowUpRight/></button></div><small>By subscribing, you agree to receive educational updates. No spam.</small>{state && <p className="form-message">{state}</p>}</form>;
}
