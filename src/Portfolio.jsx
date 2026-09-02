import { useState, useEffect, useRef } from "react";
import {
    Github, Linkedin, Mail, ChevronDown, ArrowUpRight, Menu, X,
    Code2, Server, Database, Network, Sparkles, Target, Rocket,
    Info, Layers, Cpu, Workflow, ChevronLeft, ChevronRight, Download, MessageCircle
} from "lucide-react";
import img1 from "./image/1.png";
import img2 from "./image/2.png";
import img3 from "./image/3.png";
import img4 from "./image/4.png";
import img5 from "./image/5.png";
import img6 from "./image/6.png";
import img7 from "./image/7.png";
import img8 from "./image/8.png";
import img9 from "./image/9.png";
import img10 from "./image/10.png";
import img11 from "./image/11.png";
import img12 from "./image/12.png";
import img13 from "./image/13.png";
import img14 from "./image/14.png";
import nat1 from "./image/nat1.png";
import nat2 from "./image/nat2.png";
import nat3 from "./image/nat3.png";
import nat4 from "./image/nat4.png";
import nat5 from "./image/nat5.png";
import nat6 from "./image/nat6.png";
import nat7 from "./image/nat7.png";
import nat8 from "./image/nat8.png";
import nat9 from "./image/nat9.png";
import nat10 from "./image/nat10.png";
import emit1 from "./image/emit1.png";
import emit2 from "./image/emit2.png";
import emit3 from "./image/emit3.png";
import emit4 from "./image/emit4.png";
import emit5 from "./image/emit5.png";
import emit6 from "./image/emit6.png";
import emit7 from "./image/emit7.png";

/* -------------------------------------------------------------------- */
/*  DONNÉES — remplace les liens / mail / images par les tiens           */
/* -------------------------------------------------------------------- */

const HEADLINE = "Tantely Mbolatiana";

const MOTIVATION_TEXT =
    "Je n'ai pas la prétention de tout savoir. Mais j'ai la discipline d'apprendre vite, " +
    "et la rigueur de ne rien livrer à moitié. Donnez-moi un stack que je ne connais pas " +
    "encore — je serai prêt avant la deadline.";

const VALUES = [
    { icon: Target, title: "Sérieux", text: "Chaque projet est traité comme s'il partait en production dès le lendemain." },
    { icon: Rocket, title: "Adaptabilité", text: "Flutter, Spring Boot, réseau, embarqué — je change de stack sans perdre en qualité." },
    { icon: Sparkles, title: "Apprentissage", text: "Une techno que je ne maîtrise pas encore n'est jamais un blocage, juste une prochaine étape." },
];

const SKILLS = [
    { icon: Code2, label: "Frontend", items: ["React.js", "Next.js", "Flutter", "Tailwind CSS"] },
    { icon: Server, label: "Backend", items: ["Spring Boot", "NestJS", "Node.js", "Laravel"] },
    { icon: Database, label: "Data", items: ["PostgreSQL", "MySQL"] },
    // { icon: Network, label: "Systèmes & Réseaux", items: ["Sockets TCP/UDP", "C++", "Arduino", "Multithreading"] },
];

const PROJECTS = [
    {
        n: "01",
        title: "NatureWalk",
        period: "Mobile",
        tags: ["Flutter", "Node.js", "PostgreSQL"],
        // link: "https://github.com/tonpseudo/naturewalk",
        gallery: [
            nat1, nat2, nat3, nat4, nat5, nat6, nat7, nat8, nat9, nat10
        ],
        caseStudy: {
            presentation:
                "NatureWalk est une application mobile de randonnée nature qui permet d'identifier en temps réel les plantes, insectes et champignons rencontrés sur le terrain, directement depuis l'appareil photo du téléphone.",
            features: [
                { title: "Identification en temps réel", desc: "Photo prise sur le terrain, analysée en quelques secondes via des APIs spécialisées." },
                { title: "Carte interactive", desc: "Visualisation des sentiers et des points d'observation avec des tuiles Maptiler." },
                { title: "Historique personnel", desc: "Chaque observation est enregistrée avec photo, localisation et espèce identifiée." },
            ],
            stack: [
                { name: "Flutter + Riverpod", reason: "Gestion d'état réactive et navigation fluide sur mobile." },
                { name: "Dio + flutter_map", reason: "Requêtes HTTP robustes et rendu de carte performant." },
                { name: "Node.js / Express", reason: "Backend léger pour orchestrer les appels vers les APIs d'identification." },
                { name: "PostgreSQL", reason: "Stockage des observations et de l'historique utilisateur." },
            ],
            howItWorks:
                "L'utilisateur prend une photo depuis l'app. L'image est envoyée au backend Node.js, qui la relaie vers PlantNet, Kindwise Insect ID ou Kindwise Mushroom ID selon le type choisi. Le résultat (espèce + taux de confiance) revient à l'app et est stocké en base avec l'image, servie ensuite comme fichier statique.",
        },
    },
    {
        n: "02",
        title: "Gestion Salle",
        period: "Full-stack · Spring Boot",
        tags: ["Spring Boot", "React", "PostgreSQL", "Tailwind"],
        link: null,
        gallery: [
            img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img13, img14
        ],
        caseStudy: {
            presentation:
                "Une plateforme complète de réservation de salles avec trois rôles distincts (Admin, Gestionnaire, Client), pensée pour couvrir tout le cycle de vie d'une réservation.",
            features: [
                { title: "Workflow de statuts", desc: "EN_ATTENTE → ACCEPTEE → CONFIRMEE, avec rejet et expiration automatique." },
                { title: "Sélection d'équipements", desc: "Chaque réservation peut inclure du matériel, persisté via une table de jointure." },
                { title: "Notifications", desc: "Le client et le gestionnaire sont notifiés à chaque changement de statut." },
            ],
            stack: [
                { name: "Spring Boot", reason: "Backend robuste avec gestion des rôles et des tâches planifiées." },
                { name: "React + Tailwind", reason: "Interface rapide à construire et cohérente visuellement." },
                { name: "PostgreSQL", reason: "Relations complexes entre salles, équipements et réservations." },
            ],
            howItWorks:
                "Le client réserve une salle avec des équipements optionnels. Le gestionnaire accepte ou rejette la demande. Une tâche planifiée vérifie en continu les réservations expirées et met à jour leur statut automatiquement.",
        },
    },
    {
        n: "03",
        title: "Mise en Relation",
        period: "Plateforme",
        tags: ["ReactJs", "NodeJs", "PostgreSQL", "Socket.io"],
        link: null,
        gallery: [],
        caseStudy: {
            presentation:
                "Une plateforme mettant en relation producteurs locaux, collecteurs et acheteurs, avec une logique de matching basée sur la proximité géographique.",
            features: [
                { title: "Trois rôles distincts", desc: "Producteur, collecteur et acheteur ont chacun leur propre tableau de bord." },
                { title: "Messagerie en temps réel", desc: "Négociation directe entre les parties via Socket.io." },
                { title: "Matching géographique", desc: "Recherche des acteurs les plus proches grâce à PostGIS." },
            ],
            stack: [
                { name: "Next.js 14 + TypeScript", reason: "Rendu hybride et typage strict pour une base de code fiable." },
                { name: "NestJS + Prisma", reason: "Backend structuré en modules, ORM type-safe." },
                { name: "PostgreSQL + PostGIS", reason: "Requêtes géospatiales pour le matching par proximité." },
                { name: "Redis + Socket.io", reason: "Messagerie instantanée et mise en cache des sessions." },
            ],
            howItWorks:
                "Un producteur publie une disponibilité. Le système interroge PostGIS pour trouver les collecteurs à proximité. Les deux parties échangent ensuite en temps réel via Socket.io jusqu'à conclure un accord.",
        },
    },
    {
        n: "04",
        title: "EMIT Scheduler",
        period: "Projet de groupe",
        tags: ["React.js", "ASPNet"],
        link: null,
        gallery: [emit1, emit2, emit3, emit4, emit5, emit6, emit7],
        caseStudy: {
            presentation:
                "Un système de gestion d'emploi du temps universitaire pour trois rôles : étudiant, professeur et administrateur. J'ai pris en charge l'intégralité du frontend.",
            features: [
                { title: "Vues par rôle", desc: "Chaque utilisateur voit uniquement les informations qui le concernent." },
                { title: "Prototypage rapide", desc: "Interfaces générées avec Stitch AI à partir de prompts de design plutôt que de code." },
            ],
            stack: [
                { name: "React.js", reason: "Frontend découplé du backend, communiquant via REST." },
                { name: "ASP.NET (backend)", reason: "Développé par un coéquipier, exposant les données via API." },
            ],
            howItWorks:
                "Le frontend React consomme l'API REST exposée par le backend ASP.NET. Chaque rôle a ses propres routes et composants, avec une charte graphique construite autour du bleu marine #1a3a5c.",
        },
    },

    // {
    //     n: "06",
    //     title: "Feux de Carrefour",
    //     period: "Arduino · C++",
    //     tags: ["Arduino", "C++", "Embarqué"],
    //     link: null,
    //     gallery: [],
    //     caseStudy: {
    //         presentation:
    //             "Simulation d'un carrefour à quatre voies avec un cycle de feux synchronisé et un mode nuit activable manuellement.",
    //         features: [
    //             { title: "Cycle à 4 voies", desc: "Synchronisation des feux pour éviter les conflits de passage." },
    //             { title: "Mode nuit", desc: "Basculement en clignotement orange via un bouton-poussoir sur l'entrée A0." },
    //         ],
    //         stack: [
    //             { name: "Arduino / C++", reason: "Contrôle direct des LEDs et lecture des entrées numériques." },
    //             { name: "Wokwi", reason: "Simulation matérielle sans besoin d'un montage physique." },
    //         ],
    //         howItWorks:
    //             "Une machine à états cycle entre les phases du carrefour. La lecture continue du bouton sur A0 permet de basculer à tout moment vers le mode nuit, qui fait clignoter les feux orange.",
    //     },
    // },
];

const TABS = [
    { key: "presentation", label: "Présentation", icon: Info },
    { key: "features", label: "Fonctionnalités", icon: Layers },
    { key: "stack", label: "Technologies", icon: Cpu },
    { key: "howItWorks", label: "Fonctionnement", icon: Workflow },
];

/* -------------------------------------------------------------------- */
/*  HOOKS                                                                */
/* -------------------------------------------------------------------- */

function useReveal() {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    obs.unobserve(el);
                }
            },
            { threshold: 0.15 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return [ref, visible];
}

function Reveal({ children, delay = 0, className = "" }) {
    const [ref, visible] = useReveal();
    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `opacity .8s ease ${delay}s, transform .8s cubic-bezier(.16,1,.3,1) ${delay}s`,
            }}
        >
            {children}
        </div>
    );
}

function useScrollProgress() {
    const [p, setP] = useState(0);
    useEffect(() => {
        const onScroll = () => {
            const h = document.documentElement;
            const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
            setP(Math.min(1, Math.max(0, scrolled)));
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return p;
}

/* -------------------------------------------------------------------- */
/*  NAV + PROGRESS BAR                                                   */
/* -------------------------------------------------------------------- */

function Nav() {
    const [open, setOpen] = useState(false);
    const progress = useScrollProgress();
    const links = [
        ["Accueil", "#accueil"],
        ["Motivation", "#motivation"],
        ["Compétences", "#competences"],
        ["Projets", "#projets"],
        ["Contact", "#contact"],
    ];
    return (
        <>
            <div className="progress-bar" style={{ transform: `scaleX(${progress})` }} />
            <nav className="nav">
                <span className="logo">Tantely<span className="dot">.</span></span>
                <div className="nav-links">
                    {links.map(([label, href]) => (
                        <a key={href} href={href}>{label}</a>
                    ))}
                </div>
                <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">
                    {open ? <X size={22} color="#F5F3FF" /> : <Menu size={22} color="#F5F3FF" />}
                </button>
                {open && (
                    <div className="mobile-menu">
                        {links.map(([label, href]) => (
                            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
                        ))}
                    </div>
                )}
            </nav>
        </>
    );
}

/* -------------------------------------------------------------------- */
/*  HERO — headline mot par mot                                          */
/* -------------------------------------------------------------------- */

function Hero() {
    const words = HEADLINE.split(" ");
    return (
        <section id="accueil" className="hero">
            <div className="aurora">
                <span className="orb orb-1" />
                <span className="orb orb-2" />
                <span className="orb orb-3" />
            </div>
            <div className="hero-inner">
                <div className="pill fade-in" style={{ animationDelay: "0.1s" }}>
                    <span className="pill-dot" /> Disponible pour un stage / une alternance
                </div>
                <h1 className="headline">
                    {words.map((w, i) => (
                        <span className="word-wrap" key={i}>
                            <span
                                className="word"
                                style={{ animationDelay: `${0.25 + i * 0.09}s` }}
                            >
                                {w}
                            </span>
                        </span>
                    ))}
                </h1>
                <p className="fade-in" style={{ animationDelay: "1.1s", color: "#B4AECD", fontSize: "1.05rem", maxWidth: 560, lineHeight: 1.7 }}>
                    Développeuse web & mobile — étudiant en L3 informatique. Je transforme des
                    cahiers des charges serrés en produits complets, du backend jusqu'à l'écran.
                </p>
                <div className="fade-in hero-cta" style={{ animationDelay: "1.3s" }}>
                    <a href="/image/CV_Tantely_Mbolatiana_Final.pdf" download className="btn-primary">
                        Télécharger mon CV <Download size={16} />
                    </a>
                </div>
            </div>
            <a href="#motivation" className="scroll-cue"><ChevronDown size={20} /></a>
        </section>
    );
}

/* -------------------------------------------------------------------- */
/*  MOTIVATION — section manifeste                                       */
/* -------------------------------------------------------------------- */

function Motivation() {
    return (
        <section id="motivation" className="motivation">
            <Reveal>
                <span className="eyebrow">Ma philosophie</span>
            </Reveal>
            <Reveal delay={0.1}>
                <blockquote className="manifesto">
                    <span className="quote-mark">"</span>
                    {MOTIVATION_TEXT}
                </blockquote>
            </Reveal>
            <div className="values-grid">
                {VALUES.map(({ icon: Icon, title, text }, i) => (
                    <Reveal key={title} delay={0.15 + i * 0.1}>
                        <div className="value-card">
                            <div className="value-icon"><Icon size={20} /></div>
                            <h3>{title}</h3>
                            <p>{text}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------- */
/*  SKILLS                                                               */
/* -------------------------------------------------------------------- */

function Skills() {
    return (
        <section id="competences" className="section">
            <Reveal>
                <span className="eyebrow">Compétences</span>
                <h2 className="h2">Un stack qui s'étend à chaque projet.</h2>
            </Reveal>
            <div className="skills-grid">
                {SKILLS.map(({ icon: Icon, label, items }, i) => (
                    <Reveal key={label} delay={0.1 + i * 0.08}>
                        <div className="glass-card skill-card">
                            <Icon size={22} color="#C9B6FF" />
                            <h3>{label}</h3>
                            <ul>{items.map((it) => <li key={it}>{it}</li>)}</ul>
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}

/* -------------------------------------------------------------------- */
/*  PROJECTS — galerie + fiche à onglets                                 */
/* -------------------------------------------------------------------- */

function Projects() {
    const [active, setActive] = useState(null);
    const [imgIndex, setImgIndex] = useState(0);
    const [tab, setTab] = useState("presentation");

    const open = (project) => {
        setActive(project);
        setImgIndex(0);
        setTab("presentation");
    };
    const close = () => setActive(null);
    const nextImg = () => setImgIndex((i) => (i + 1) % active.gallery.length);
    const prevImg = () => setImgIndex((i) => (i - 1 + active.gallery.length) % active.gallery.length);

    return (
        <section id="projets" className="section">
            <Reveal>
                <span className="eyebrow">Projets</span>
                <h2 className="h2">Ce que j'ai construit récemment.</h2>
            </Reveal>
            <div className="projects-grid">
                {PROJECTS.map((p, i) => (
                    <Reveal key={p.title} delay={0.07 * i}>
                        <div className="glass-card project-card">
                            {p.gallery.length > 0 && (
                                <div className="project-thumb" onClick={() => open(p)}>
                                    <img src={p.gallery[0]} alt={p.title} loading="lazy" />
                                    <span className="project-thumb-hint">Voir le projet en détail</span>
                                </div>
                            )}
                            <div className="project-body">
                                <div className="project-top">
                                    <span className="project-n">{p.n}</span>
                                    {p.link && (
                                        <a href={p.link} target="_blank" rel="noreferrer" className="project-arrow">
                                            <ArrowUpRight size={18} />
                                        </a>
                                    )}
                                </div>
                                <h3>{p.title}</h3>
                                <span className="project-period">{p.period}</span>
                                <p>{p.caseStudy.presentation.slice(0, 110)}…</p>
                                <div className="tags">
                                    {p.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                                </div>
                                {p.gallery.length === 0 && (
                                    <button className="btn-ghost detail-btn" onClick={() => open(p)}>
                                        Voir le détail
                                    </button>
                                )}
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>

            {active && (
                <div className="lightbox-overlay" onClick={close}>
                    <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="lightbox-close" onClick={close}><X size={20} /></button>

                        <div className="lightbox-main">
                            <div className="lightbox-image-wrap">
                                {active.gallery.length > 0 ? (
                                    <>
                                        {active.gallery.length > 1 && (
                                            <button className="lightbox-nav lightbox-nav-prev" onClick={prevImg}>
                                                <ChevronLeft size={18} />
                                            </button>
                                        )}
                                        <img src={active.gallery[imgIndex]} alt={active.title} />
                                        {active.gallery.length > 1 && (
                                            <button className="lightbox-nav lightbox-nav-next" onClick={nextImg}>
                                                <ChevronRight size={18} />
                                            </button>
                                        )}
                                        <span className="lightbox-counter">{imgIndex + 1}/{active.gallery.length}</span>
                                    </>
                                ) : (
                                    <div className="lightbox-noimg">Aucune capture disponible pour ce projet</div>
                                )}
                            </div>

                            {active.gallery.length > 1 && (
                                <div className="lightbox-thumbs">
                                    {active.gallery.map((src, idx) => (
                                        <img
                                            key={src}
                                            src={src}
                                            alt=""
                                            className={idx === imgIndex ? "thumb-active" : ""}
                                            onClick={() => setImgIndex(idx)}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="lightbox-side">
                            <span className="eyebrow">{active.title}</span>
                            <h3 className="lightbox-title">{active.period}</h3>

                            <div className="tabs-row">
                                {TABS.map(({ key, label, icon: Icon }) => (
                                    <button
                                        key={key}
                                        className={tab === key ? "tab tab-active" : "tab"}
                                        onClick={() => setTab(key)}
                                    >
                                        <Icon size={14} /> {label}
                                    </button>
                                ))}
                            </div>

                            <div className="tab-content">
                                {tab === "presentation" && <p>{active.caseStudy.presentation}</p>}

                                {tab === "features" && (
                                    <div className="feature-list">
                                        {active.caseStudy.features.map((f) => (
                                            <div key={f.title} className="feature-item">
                                                <h4>{f.title}</h4>
                                                <p>{f.desc}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {tab === "stack" && (
                                    <div className="feature-list">
                                        {active.caseStudy.stack.map((s) => (
                                            <div key={s.name} className="feature-item">
                                                <h4>{s.name}</h4>
                                                <p>{s.reason}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {tab === "howItWorks" && <p>{active.caseStudy.howItWorks}</p>}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}

/* -------------------------------------------------------------------- */
/*  CONTACT                                                              */
/* -------------------------------------------------------------------- */

function Contact() {
    return (
        <section id="contact" className="section" style={{ paddingBottom: 100 }}>
            <Reveal>
                <span className="eyebrow">Contact</span>
                <h2 className="h2" style={{ maxWidth: 600 }}>
                    Un projet en tête ? Je suis prête à embarquer.
                </h2>
            </Reveal>
            <Reveal delay={0.1}>
                <div className="contact-row">
                    <a href="https://mail.google.com/mail/?view=cm&fs=1&to=tantelymbolatiana13@gmail.com"
                        target="_blank"
                        rel="noreferrer" className="btn-primary">
                        <Mail size={17} /> tantelymbolatiana13@gmail.com
                    </a>
                    {/* <a href="https://github.com/tonpseudo" target="_blank" rel="noreferrer" className="icon-btn"><Github size={19} /></a>
                    <a href="https://linkedin.com/in/tonpseudo" target="_blank" rel="noreferrer" className="icon-btn"><Linkedin size={19} /></a> */}
                    <a href="https://wa.me/0389455076"
                        target="_blank"
                        rel="noreferrer"
                        className="btn-ghost"> <MessageCircle size={17} style={{ marginRight: 8 }} /> WhatsApp</a>
                </div>
            </Reveal>

        </section>
    );
}

/* -------------------------------------------------------------------- */
/*  APP                                                                  */
/* -------------------------------------------------------------------- */

export default function Portfolio() {
    return (
        <div className="page">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        .page { background:#0A0A12; min-height:100vh; font-family:'Inter',sans-serif; overflow-x:hidden; }

        .progress-bar {
          position:fixed; top:0; left:0; right:0; height:3px; z-index:60;
          background:linear-gradient(90deg,#8B5CF6,#EC4899,#FDBA74);
          transform-origin:left; transition: transform .1s linear;
        }
        .nav {
          position:fixed; top:0; left:0; right:0; z-index:50;
          display:flex; align-items:center; justify-content:space-between;
          padding:20px 6vw 16px; backdrop-filter:blur(14px);
          background:rgba(10,10,18,0.55); border-bottom:1px solid rgba(255,255,255,0.06);
        }
        .logo { font-family:'Sora',sans-serif; color:#F5F3FF; font-weight:700; font-size:16px; }
        .dot { color:#EC4899; }
        .nav-links { display:flex; gap:30px; }
        .nav-links a { color:#B4AECD; text-decoration:none; font-size:14px; transition:color .2s; }
        .nav-links a:hover { color:#F5F3FF; }
        .burger { display:none; background:none; border:none; cursor:pointer; }
        .mobile-menu {
          position:absolute; top:100%; left:0; right:0; background:#0F0F1A;
          display:flex; flex-direction:column; padding:10px 6vw 20px;
          border-bottom:1px solid rgba(255,255,255,0.08);
        }
        .mobile-menu a { color:#D8D3EC; text-decoration:none; padding:12px 0; font-size:15px; }

        .hero {
          position:relative; min-height:100vh; display:flex; flex-direction:column;
          justify-content:center; padding:0 6vw; overflow:hidden;
        }
        .aurora { position:absolute; inset:0; z-index:0; filter:blur(70px); opacity:0.55; }
        .orb { position:absolute; border-radius:50%; }
        .orb-1 { width:420px; height:420px; background:#8B5CF6; top:-100px; left:-80px; animation:float1 16s ease-in-out infinite; }
        .orb-2 { width:380px; height:380px; background:#EC4899; top:120px; right:-100px; animation:float2 18s ease-in-out infinite; }
        .orb-3 { width:320px; height:320px; background:#FDBA74; bottom:-120px; left:30%; animation:float3 20s ease-in-out infinite; }
        @keyframes float1 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(60px,80px)} }
        @keyframes float2 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(-70px,50px)} }
        @keyframes float3 { 0%,100%{transform:translate(0,0)} 50%{transform:translate(40px,-60px)} }

        .hero-inner { position:relative; z-index:2; max-width:760px; }
        .pill {
          display:inline-flex; align-items:center; gap:8px;
          border:1px solid rgba(255,255,255,0.14); border-radius:99px;
          padding:7px 16px; font-size:12.5px; color:#D8D3EC; margin-bottom:26px;
          opacity:0; animation:fadeUp .7s ease forwards;
        }
        .pill-dot { width:7px; height:7px; border-radius:50%; background:#4ADE80; box-shadow:0 0 8px #4ADE80; }
        .fade-in { opacity:0; animation:fadeUp .8s ease forwards; }
        @keyframes fadeUp { from{opacity:0; transform:translateY(16px)} to{opacity:1; transform:translateY(0)} }

        .headline {
          font-family:'Sora',sans-serif; font-weight:800; color:#F5F3FF;
          font-size:clamp(2.4rem,6.2vw,4.6rem); line-height:1.06; margin:0 0 24px;
        }
        .word-wrap { display:inline-block; overflow:hidden; vertical-align:top; margin-right:0.28em; }
        .word {
          display:inline-block; opacity:0; transform:translateY(110%);
          animation:wordIn .7s cubic-bezier(.16,1,.3,1) forwards;
          background:linear-gradient(120deg,#F5F3FF,#C9B6FF 60%,#EC4899);
          -webkit-background-clip:text; background-clip:text; color:transparent;
        }
        @keyframes wordIn { to{ opacity:1; transform:translateY(0); } }

        .hero-cta { display:flex; gap:16px; margin-top:36px; flex-wrap:wrap; }
        .btn-primary {
          display:inline-flex; align-items:center; gap:8px;
          background:linear-gradient(120deg,#8B5CF6,#EC4899); color:#fff;
          font-weight:600; font-size:14px; padding:13px 22px; border-radius:10px;
          text-decoration:none; transition:transform .25s ease, box-shadow .25s ease;
          border:none; cursor:pointer;
        }
        .btn-primary:hover { transform:translateY(-2px); box-shadow:0 14px 34px -10px rgba(236,72,153,0.55); }
        .btn-ghost {
          display:inline-flex; align-items:center;
          border:1px solid rgba(255,255,255,0.16); color:#F5F3FF; font-weight:500; font-size:14px;
          padding:13px 22px; border-radius:10px; text-decoration:none;
          transition:border-color .25s ease, background .25s ease;
          background:none; cursor:pointer;
        }
        .btn-ghost:hover { border-color:#C9B6FF; background:rgba(201,182,255,0.08); }

        .icon-btn {
          display:inline-flex; align-items:center; justify-content:center;
          width:44px; height:44px; border-radius:10px; color:#F5F3FF;
          border:1px solid rgba(255,255,255,0.14); transition:all .25s ease;
        }
        .icon-btn:hover { border-color:#C9B6FF; color:#C9B6FF; transform:translateY(-2px); }

        .scroll-cue { position:absolute; bottom:34px; left:6vw; color:#7A7495; animation:bob 2s ease-in-out infinite; z-index:2; }
        @keyframes bob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)} }

        .eyebrow {
          font-family:'Sora',sans-serif; color:#C9B6FF; font-size:12.5px;
          letter-spacing:2px; text-transform:uppercase; font-weight:600;
        }
        .h2 {
          font-family:'Sora',sans-serif; color:#F5F3FF; font-weight:700;
          font-size:clamp(1.7rem,3.4vw,2.5rem); margin:14px 0 0; line-height:1.2;
        }

        .motivation { padding:120px 6vw; position:relative; }
        .manifesto {
          font-family:'Sora',sans-serif; font-weight:600; color:#F5F3FF;
          font-size:clamp(1.4rem,2.6vw,2.1rem); line-height:1.5; max-width:820px;
          margin:26px 0 60px; position:relative; padding-left:8px; font-style:normal;
        }
        .quote-mark {
          font-size:3rem; color:#EC4899; line-height:0; position:relative; top:18px; margin-right:2px;
        }
        .values-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:20px; }
        .value-card {
          background:rgba(255,255,255,0.03); border:1px solid rgba(255,255,255,0.08);
          border-radius:16px; padding:26px; transition:transform .3s ease, border-color .3s ease;
        }
        .value-card:hover { transform:translateY(-6px); border-color:rgba(201,182,255,0.4); }
        .value-icon {
          width:40px; height:40px; border-radius:10px; display:flex; align-items:center; justify-content:center;
          background:linear-gradient(120deg,rgba(139,92,246,0.25),rgba(236,72,153,0.25)); color:#F5F3FF; margin-bottom:14px;
        }
        .value-card h3 { color:#F5F3FF; font-size:16px; margin:0 0 8px; font-family:'Sora',sans-serif; }
        .value-card p { color:#A9A4C0; font-size:13.5px; line-height:1.6; margin:0; }

        .section { padding:100px 6vw; }
        .glass-card {
          background:rgba(255,255,255,0.035); border:1px solid rgba(255,255,255,0.08);
          border-radius:16px; backdrop-filter:blur(6px);
        }

        .skills-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:20px; margin-top:44px; }
        .skill-card { padding:26px; transition:transform .3s ease, border-color .3s ease; }
        .skill-card:hover { transform:translateY(-6px); border-color:rgba(139,92,246,0.4); }
        .skill-card h3 { color:#F5F3FF; font-size:16px; margin:16px 0 10px; font-family:'Sora',sans-serif; }
        .skill-card ul { list-style:none; padding:0; margin:0; }
        .skill-card li { color:#A9A4C0; font-size:13.5px; padding:4px 0; }

        .projects-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(310px,1fr)); gap:20px; margin-top:44px; }
        .project-card { padding:0; overflow:hidden; transition:transform .3s ease, border-color .3s ease; }
        .project-card:hover { transform:translateY(-6px); border-color:rgba(236,72,153,0.4); }
        .project-body { padding:22px 26px 26px; display:flex; flex-direction:column; }
        .detail-btn { margin-top:16px; align-self:flex-start; padding:9px 16px; font-size:13px; }

        .project-thumb { position:relative; width:100%; aspect-ratio:16/9; overflow:hidden; cursor:pointer; }
        .project-thumb img { width:100%; height:100%; object-fit:cover; transition:transform .5s ease, filter .5s ease; display:block; }
        .project-thumb:hover img { transform:scale(1.08); filter:brightness(0.6); }
        .project-thumb-hint {
          position:absolute; inset:0; display:flex; align-items:center; justify-content:center;
          color:#fff; font-family:'Sora',sans-serif; font-weight:600; font-size:13px;
          opacity:0; transition:opacity .3s ease; pointer-events:none; text-align:center; padding:0 20px;
        }
        .project-thumb:hover .project-thumb-hint { opacity:1; }

        .project-top { display:flex; align-items:center; justify-content:space-between; }
        .project-n { font-family:'Sora',sans-serif; color:rgba(255,255,255,0.18); font-size:26px; font-weight:700; }
        .project-arrow { color:#5C5578; transition:color .3s, transform .3s; }
        .project-arrow:hover { color:#EC4899; transform:translate(3px,-3px); }
        .project-body h3 { color:#F5F3FF; font-size:17px; margin:14px 0 2px; font-family:'Sora',sans-serif; }
        .project-period { color:#C9B6FF; font-size:12px; font-family:'Sora',sans-serif; }
        .project-body p { color:#A9A4C0; font-size:13.5px; line-height:1.6; margin:12px 0 14px; }
        .tags { display:flex; gap:8px; flex-wrap:wrap; }
        .tag {
          font-size:11.5px; color:#C9B6FF; background:rgba(139,92,246,0.1);
          border:1px solid rgba(139,92,246,0.25); padding:4px 9px; border-radius:6px;
        }

        .lightbox-overlay {
          position:fixed; inset:0; z-index:100; background:rgba(5,5,10,0.9);
          backdrop-filter:blur(6px); display:flex; align-items:center; justify-content:center;
          padding:32px; animation:overlayIn .25s ease;
        }
        @keyframes overlayIn { from{opacity:0} to{opacity:1} }

        .lightbox-content {
          background:#111018; border:1px solid rgba(255,255,255,0.1); border-radius:18px;
          max-width:1140px; width:100%; max-height:90vh; overflow:auto; position:relative;
          display:grid; grid-template-columns:1.3fr 1fr;
          animation:lightboxIn .3s cubic-bezier(.16,1,.3,1);
        }
        @keyframes lightboxIn { from{opacity:0; transform:scale(0.95) translateY(10px)} to{opacity:1; transform:scale(1) translateY(0)} }

        .lightbox-close {
          position:absolute; top:14px; right:14px; z-index:3;
          width:36px; height:36px; border-radius:8px; border:1px solid rgba(255,255,255,0.15);
          background:rgba(0,0,0,0.5); color:#fff; display:flex; align-items:center; justify-content:center;
          cursor:pointer; transition:background .2s ease;
        }
        .lightbox-close:hover { background:rgba(0,0,0,0.7); }

        .lightbox-main { background:#08080D; display:flex; flex-direction:column; }
        .lightbox-image-wrap { position:relative; flex:1; display:flex; align-items:center; justify-content:center; min-height:320px; }
        .lightbox-image-wrap img { width:100%; display:block; }
        .lightbox-noimg { color:#6C6688; font-size:14px; padding:60px 20px; text-align:center; }
        .lightbox-counter {
          position:absolute; bottom:14px; right:16px; font-size:11.5px; color:#D8D3EC;
          background:rgba(0,0,0,0.5); padding:3px 9px; border-radius:99px;
        }
        .lightbox-nav {
          position:absolute; top:50%; transform:translateY(-50%); z-index:2;
          width:36px; height:36px; border-radius:50%; border:1px solid rgba(255,255,255,0.18);
          background:rgba(0,0,0,0.45); color:#fff; cursor:pointer;
          display:flex; align-items:center; justify-content:center; transition:background .2s ease;
        }
        .lightbox-nav:hover { background:rgba(0,0,0,0.7); }
        .lightbox-nav-prev { left:14px; }
        .lightbox-nav-next { right:14px; }

        .lightbox-thumbs { display:flex; gap:8px; flex-wrap:wrap; padding:14px 16px; border-top:1px solid rgba(255,255,255,0.06); }
        .lightbox-thumbs img {
          width:52px; height:52px; object-fit:cover; border-radius:8px; cursor:pointer;
          border:2px solid transparent; opacity:0.5; transition:opacity .2s ease, border-color .2s ease;
        }
        .lightbox-thumbs img:hover { opacity:0.85; }
        .lightbox-thumbs .thumb-active { opacity:1; border-color:#EC4899; }

        .lightbox-side { padding:30px 28px; display:flex; flex-direction:column; min-width:0; }
        .lightbox-title { color:#F5F3FF; font-family:'Sora',sans-serif; font-weight:600; font-size:15px; margin:8px 0 20px; }

        .tabs-row { display:flex; gap:6px; flex-wrap:wrap; border-bottom:1px solid rgba(255,255,255,0.08); padding-bottom:14px; margin-bottom:20px; }
        .tab {
          display:flex; align-items:center; gap:6px; background:none; border:none; cursor:pointer;
          color:#8C86A6; font-size:12.5px; font-family:'Inter',sans-serif; padding:7px 12px;
          border-radius:8px; transition:all .2s ease;
        }
        .tab:hover { color:#D8D3EC; background:rgba(255,255,255,0.04); }
        .tab-active { color:#F5F3FF; background:rgba(139,92,246,0.18); }

        .tab-content { color:#D8D3EC; font-size:14px; line-height:1.75; overflow-y:auto; }
        .feature-list { display:flex; flex-direction:column; gap:16px; }
        .feature-item h4 { color:#F5F3FF; font-family:'Sora',sans-serif; font-size:14px; margin:0 0 5px; }
        .feature-item p { color:#A9A4C0; font-size:13.5px; margin:0; line-height:1.6; }

        .contact-row { display:flex; gap:18px; margin-top:34px; flex-wrap:wrap; align-items:center; }
        .footnote { color:#4A4560; font-size:12px; margin-top:60px; }

        @media (max-width:760px) {
          .nav-links { display:none; }
          .burger { display:block; }
          .lightbox-content { grid-template-columns:1fr; }
        }
      `}</style>

            <Nav />
            <Hero />
            <Motivation />
            <Skills />
            <Projects />
            <Contact />
        </div>
    );
}