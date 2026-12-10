'use client';

import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Icon } from '@iconify/react';
import CinemaIntro from '@/components/CinemaIntro';
import HeroThreeAtmosphere from '@/components/HeroThreeAtmosphere';
import SooraiHoverCard from '@/components/SooraiHoverCard';
import ReviewPlayerCard from '@/components/ReviewPlayerCard';
import ContactForm from '@/components/ContactForm';
import Magnet from '@/components/reactbits/Magnet';
import ScrollReveal from '@/components/reactbits/ScrollReveal';
import { detectCapabilities, type DeviceCapabilities } from '@/engine/motionTier';
import { initPointerTilt } from '@/engine/tilt3d';
import {
  ASSOCIATE_FILM,
  MAIN_FILM,
  PERSON,
  SECOND_FILM,
  WHATSAPP_BRIEF_URL,
  WHATSAPP_DIRECT_URL
} from '@/data/portfolio';

export default function HomePage() {
  const [caps, setCaps] = useState<DeviceCapabilities | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleHeroReveal = useCallback(() => {
    document.body.classList.add('is-loaded');
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const detected = detectCapabilities();
    setCaps(detected);

    if (detected.tier === 3) {
      document.body.classList.add('is-loaded');
    }

    let lenis: Lenis | null = null;
    const tickerFn = (time: number) => lenis?.raf(time * 1000);
    if (!detected.isTouchDevice && detected.tier < 3) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    initPointerTilt(
      document.getElementById('hero-tilt'),
      !detected.isTouchDevice && detected.tier < 3
    );

    const proofEl = document.getElementById('achievements');
    const ltrRail = document.getElementById('ltr-rail');
    let ioStats: IntersectionObserver | null = null;
    let countRaf = 0;

    if (ltrRail && proofEl) {
      if (detected.tier < 3) {
        gsap.fromTo(
          ltrRail,
          { x: -24 },
          {
            x: 24,
            ease: 'none',
            scrollTrigger: {
              trigger: proofEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.5
            }
          }
        );
      }

      const runNumberAnimations = () => {
        cancelAnimationFrame(countRaf);
        const statCards = Array.from(document.querySelectorAll<HTMLElement>('.ltr-stat'));
        const countEls = Array.from(document.querySelectorAll<HTMLElement>('[data-count]'));

        statCards.forEach((card, i) => {
          card.style.transition = 'none';
          card.style.opacity = '0';
          card.style.transform = 'translateY(-34px) scale(0.92)';
          void card.offsetHeight;
          card.style.transition = `transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${i * 75}ms, opacity 0.6s ease ${i * 75}ms`;
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        });

        const duration = 3400; // Smooth 3.4-second count-up from 0
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          countEls.forEach((el) => {
            const target = Number(el.dataset.count || 0);
            const decimals = Number(el.dataset.decimals || 0);
            const current = target * eased;
            el.textContent =
              decimals > 0
                ? current.toFixed(decimals)
                : Math.round(current).toLocaleString('en-US');
          });
          if (t < 1) {
            countRaf = requestAnimationFrame(step);
          }
        };
        countRaf = requestAnimationFrame(step);
      };

      ioStats = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            runNumberAnimations();
          }
        },
        { threshold: 0.18 }
      );
      ioStats.observe(proofEl);
    }

    if (detected.tier < 3) {
      gsap.utils.toArray<HTMLElement>('.gsap-text').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36, opacity: 0, skewY: 2 },
          {
            y: 0,
            opacity: 1,
            skewY: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              end: 'bottom 10%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      });
    }

    const heroEl = document.getElementById('top');
    const stickyBar = document.getElementById('sticky-bar');
    let ioBar: IntersectionObserver | null = null;
    if (stickyBar && heroEl) {
      ioBar = new IntersectionObserver(
        (entries) => {
          stickyBar.classList.toggle('is-shown', !entries[0].isIntersecting);
        },
        { threshold: 0.15 }
      );
      ioBar.observe(heroEl);
    }

    return () => {
      cancelAnimationFrame(countRaf);
      ioStats?.disconnect();
      ioBar?.disconnect();
      if (lenis) {
        gsap.ticker.remove(tickerFn);
        lenis.destroy();
      }
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <>
      <CinemaIntro
        reducedMotion={Boolean(caps?.reducedMotion)}
        onHeroReveal={handleHeroReveal}
      />

      {/* Mobile Hamburger Drawer */}
      <div
        className={`mobile-drawer ${drawerOpen ? 'is-open' : ''}`}
        id="mobile-drawer"
        aria-hidden={!drawerOpen}
      >
        <button
          className="drawer-close"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close navigation menu"
        >
          ×
        </button>
        <a className="drawer-link" href="#achievements" onClick={() => setDrawerOpen(false)}>
          Achievements
        </a>
        <a className="drawer-link" href="#films" onClick={() => setDrawerOpen(false)}>
          Films
        </a>
        <a className="drawer-link" href="#about" onClick={() => setDrawerOpen(false)}>
          About
        </a>
        <a className="drawer-link" href="#reviews" onClick={() => setDrawerOpen(false)}>
          Reviews
        </a>
        <a className="drawer-link" href="#contact" onClick={() => setDrawerOpen(false)}>
          Contact
        </a>
      </div>

      <main id="app">
        {/* SCENE 1: EDITORIAL HERO + 3D GLASSES DIRECTOR EMBLEM */}
        <section className="scene-hero" id="top" aria-label="Introduction">
          <HeroThreeAtmosphere enabled={Boolean(caps && caps.tier < 3)} />

          <header className="wrap hero-nav">
            {/* Minimalist 3D-shaded Director Face Wearing Glasses Emblem */}
            <a href="#top" aria-label="Rajaganapathy Home" style={{ display: 'inline-flex', alignItems: 'center' }}>
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                <circle cx="26" cy="26" r="19" fill="#F2D024" />
                <circle cx="23" cy="23" r="19" fill="#0A0A0C" stroke="#0A0A0C" strokeWidth="2" />
                <path d="M13 20c0-5.5 4.5-9 10-9s10 3.5 10 9" stroke="#F7F7F4" strokeWidth="2" strokeLinecap="round" />
                <rect x="13" y="20" width="8.5" height="6" rx="1.8" stroke="#F2D024" strokeWidth="2" fill="#18181C" />
                <rect x="24.5" y="20" width="8.5" height="6" rx="1.8" stroke="#F2D024" strokeWidth="2" fill="#18181C" />
                <line x1="21.5" y1="22.5" x2="24.5" y2="22.5" stroke="#F2D024" strokeWidth="2" />
                <path d="M16 30c2.2 3.2 11.8 3.2 14 0" stroke="#F7F7F4" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </a>

            <nav className="nav-links" aria-label="Primary">
              <a href="#achievements">Achievements</a>
              <a href="#films">Films</a>
              <a href="#about">About</a>
              <a href="#reviews">Reviews</a>
              <a href="#contact">Contact</a>
            </nav>

            <button
              className="hamburger-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
            >
              <Icon icon="mdi:menu" width={24} height={24} />
            </button>
          </header>

          <div className="wrap hero-stage">
            <div className="hero-portrait-frame" id="hero-tilt">
              <img
                src="./images/portraits/iconic.webp"
                alt="Portrait of Tamil filmmaker Rajaganapathy"
                width={466}
                height={686}
              />
            </div>

            <div className="hero-copy">
              <span className="hero-tag">{PERSON.role}</span>
              <h1 className="display-xl">{PERSON.name}</h1>
              <p className="hero-sub">
                Writing and directing grounded Tamil cinema from Chennai—turning tight 24-hour
                production schedules into sharp, unforgettable stories.
              </p>
              <div className="hero-actions">
                <Magnet padding={40} magnetStrength={4}>
                  <a className="btn-primary" href="#films">
                    Explore His Films ↓
                  </a>
                </Magnet>
                <a
                  className="btn-outline"
                  href={WHATSAPP_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a Shoot ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE 2: WHAT HE HAS DONE (Animated Numbers + Laurels + Theater) */}
        <section className="scene-achievements" id="achievements" aria-label="What He Has Done">
          <div className="wrap">
            <h2 className="display-lg gsap-text">WHAT HE HAS DONE</h2>

            <div className="ltr-rail-wrap">
              <div className="ltr-rail" id="ltr-rail">
                <div className="ltr-stat">
                  <div className="ltr-num">
                    <b data-count="24">24</b> <span>hrs</span>
                  </div>
                  <div className="ltr-label">Principal Shoot</div>
                </div>
                <div className="ltr-stat">
                  <div className="ltr-num">
                    <b data-count="33237">33,237</b>
                    <span>+</span>
                  </div>
                  <div className="ltr-label">YouTube Views</div>
                </div>
                <div className="ltr-stat">
                  <div className="ltr-num">
                    <b data-count="6.8" data-decimals="1">6.8</b>
                    <span>M+</span>
                  </div>
                  <div className="ltr-label">Instagram Reel Views</div>
                </div>
                <div className="ltr-stat">
                  <div className="ltr-num">
                    <b data-count="555">555</b>
                    <span>K+</span>
                  </div>
                  <div className="ltr-label">Instagram Reel Likes</div>
                </div>
                <div className="ltr-stat">
                  <div className="ltr-num">
                    Top <span data-count="15">15</span>
                  </div>
                  <div className="ltr-label">SAF Film Academy · VR Chennai</div>
                </div>
              </div>
            </div>

            <div className="laurel-grid">
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">PVR · NATIONAL COMPETITION</div>
                <h3 className="laurel-title">Top 10 Qualifier</h3>
                <p className="muted" style={{ margin: 0 }}>
                  ~500 films entered · Qualified for Top 10
                </p>
              </article>
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">PURE CINEMA</div>
                <h3 className="laurel-title">8th Place</h3>
                <p className="muted" style={{ margin: 0 }}>
                  Official Competition Ranking
                </p>
              </article>
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">MORAIS CINEMATICS · JUL 2025</div>
                <h3 className="laurel-title">Top 10 Winners</h3>
                <p className="muted" style={{ margin: 0 }}>
                  State-Level Short Film Contest · Trichy
                </p>
              </article>
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">OFFICIAL SCREENING</div>
                <h3 className="laurel-title">Top 15 Short Films</h3>
                <p className="muted" style={{ margin: 0 }}>
                  SAF Film Academy · VR Chennai Theater Screening
                </p>
              </article>
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">CINEMA CALENDAR · 343K</div>
                <h3 className="laurel-title">33,237+ YT Views</h3>
                <p className="muted" style={{ margin: 0 }}>
                  2,157 Likes · 3.2K Hype Points
                </p>
              </article>
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">LITERARY ADAPTATION</div>
                <h3 className="laurel-title">S. Ramakrishnan</h3>
                <p className="muted" style={{ margin: 0 }}>
                  Inspired by his short novel · Special Credits
                </p>
              </article>
            </div>

            <div className="trust-logos-wrap gsap-text" aria-label="Screening and Release Partners">
              <p className="trust-logos-label">SCREENED · RELEASED · RECOGNIZED BY</p>
              <div className="trust-logos-strip">
                <div className="trust-logo-pill">
                  <img
                    src="./images/trust/vr-chennai.webp"
                    alt="VR Chennai Anna Nagar"
                    loading="lazy"
                  />
                </div>
                <div className="trust-logo-pill">
                  <img
                    src="./images/trust/cinema-calendar.webp"
                    alt="Cinema Calendar"
                    loading="lazy"
                  />
                </div>
                <div className="trust-logo-pill">
                  <img
                    src="./images/trust/safa.webp"
                    alt="SAFA — SA Film Academy"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="proof-split">
              <figure className="theater-card gsap-text" style={{ margin: 0 }}>
                <img
                  src="./images/theater-screening.webp"
                  alt="Audience watching Soorai projected on a cinema screen at VR Chennai"
                  loading="lazy"
                />
                <figcaption className="theater-caption">
                  VR Chennai Theater Screening · SAF Film Academy
                </figcaption>
              </figure>

              <div className="producer-strip gsap-text">
                <h3>OPEN FOR PRODUCTIONS</h3>
                <p className="copy-narrow" style={{ margin: '0 0 16px' }}>
                  Short films, ad films, music videos, and brand stories.
                </p>
                <a
                  className="btn-primary"
                  href={WHATSAPP_BRIEF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send a project brief on WhatsApp ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE 3: EQUAL-SIZE STACKED FILM CARDS */}
        <section className="scene-stacked-films" id="films" aria-label="Filmography">
          <div className="wrap">
            <h2 className="display-lg gsap-text">FILMS</h2>

            <div className="film-stack">
              {/* CARD 1: SOORAI (Full-bleed image, immediate hover-to-play, bottom shade + Play) */}
              <SooraiHoverCard />

              {/* CARD 2: SALAIYORA SIRUVAN */}
              <article
                className="stacked-card"
                style={{ ['--stack-idx' as string]: 1 }}
              >
                <img
                  src="./posters/soorai-dawn.webp"
                  alt="Salaiyora Siruvan visual frame"
                  className="stacked-bg-media"
                  loading="lazy"
                />
                <div className="stacked-shade" aria-hidden="true" />
                <div className="stacked-content">
                  <div>
                    <p className="stacked-kicker">02 · DIRECTED · SHOT ON NIKON Z50</p>
                    <h3 className="display-lg">{SECOND_FILM.title}</h3>
                    <p className="copy-narrow stacked-desc">
                      A contrasting, human story about a child exploring society, environment, and
                      the world around them.
                    </p>
                  </div>
                  <a
                    className="btn-primary-light"
                    href={SECOND_FILM.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon icon="mdi:play" width={20} height={20} />
                    <span>Play</span>
                  </a>
                </div>
              </article>

              {/* CARD 3: JANNALKAARAN (Assistant / Associate Director) */}
              <article
                className="stacked-card"
                style={{ ['--stack-idx' as string]: 2 }}
              >
                <img
                  src="./posters/soorai-night.webp"
                  alt="Jannalkaaran visual mood"
                  className="stacked-bg-media"
                  loading="lazy"
                />
                <div className="stacked-shade" aria-hidden="true" />
                <div className="stacked-content">
                  <div>
                    <p className="stacked-kicker">
                      03 · {ASSOCIATE_FILM.role.toUpperCase()} · 8,866+ VIEWS
                    </p>
                    <h3 className="display-lg">
                      {ASSOCIATE_FILM.title}{' '}
                      <span className="tamil-title" style={{ fontSize: '0.72em' }}>
                        ({ASSOCIATE_FILM.tamilTitle})
                      </span>
                    </h3>
                    <p className="copy-narrow stacked-desc">
                      {ASSOCIATE_FILM.logline} Released on {ASSOCIATE_FILM.channel}.
                    </p>
                  </div>
                  <a
                    className="btn-primary-light"
                    href={ASSOCIATE_FILM.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon icon="mdi:play" width={20} height={20} />
                    <span>Play</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SCENE 4: WHO HE IS (Asymmetric Editorial Grid + Craft Pillars + Proof Bento) */}
        <section className="scene-who" id="about" aria-label="Who Rajaganapathy Is">
          <div className="wrap">
            <div className="who-grid">
              <div className="who-copy">
                <p className="muted gsap-text" style={{ margin: '0 0 8px' }}>
                  THE FILMMAKER · {PERSON.location.toUpperCase()}
                </p>
                <h2 className="display-lg gsap-text">WHO HE IS</h2>

                <div className="who-bio">
                  <ScrollReveal
                    mode="scrub"
                    splitBy="words"
                    enableBlur
                    baseOpacity={0.22}
                    blurStrength={4}
                    containerClassName="who-bio-heading"
                    textClassName="who-bio-text"
                  >
                    {`“${PERSON.bio}” Born and working in Tamil cinema, Rajaganapathy directs character-driven stories with tight production discipline—built for theatrical tension and fast schedules.`}
                  </ScrollReveal>
                </div>

                <div className="craft-pillars gsap-text">
                  <div className="craft-pillar">
                    <span className="craft-idx">01</span>
                    <div>
                      <strong>Reverse-Order Directing</strong>
                      <p>Shot <em>Soorai</em> from the climax backward to the opening scene.</p>
                    </div>
                  </div>
                  <div className="craft-pillar">
                    <span className="craft-idx">02</span>
                    <div>
                      <strong>Day-for-Night Craft</strong>
                      <p>Night-thriller sequences captured in morning light with tight DI grading.</p>
                    </div>
                  </div>
                  <div className="craft-pillar">
                    <span className="craft-idx">03</span>
                    <div>
                      <strong>24-Hour Turnaround</strong>
                      <p>Principal shoot wrapped in 24 hours with a trusted repeat crew.</p>
                    </div>
                  </div>
                </div>

                <div className="who-actions gsap-text">
                  <Magnet padding={40} magnetStrength={0.35}>
                    <a className="btn-primary" href="#contact">
                      Work with Rajaganapathy ↗
                    </a>
                  </Magnet>
                  <a
                    className="who-ig-link"
                    href={PERSON.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon icon="mdi:instagram" width={18} height={18} />
                    <span>{PERSON.instagramHandle}</span>
                  </a>
                </div>
              </div>

              <div className="who-bento gsap-text" aria-label="Director portraits and award moments">
                <figure className="who-bento-card">
                  <img
                    src="./images/portraits/morais-award.webp"
                    alt="Rajaganapathy holding Morais Cinematics Top 10 Winners award in July 2025"
                    loading="lazy"
                  />
                  <figcaption className="who-bento-cap">
                    Morais Cinematics · Top 10 Winner (2025)
                  </figcaption>
                </figure>
                <figure className="who-bento-card">
                  <img
                    src="./images/portraits/iconic.webp"
                    alt="Rajaganapathy — Director Portrait"
                    loading="lazy"
                  />
                  <figcaption className="who-bento-cap">Director · Chennai</figcaption>
                </figure>
                <figure className="who-bento-card">
                  <img
                    src="./images/portraits/autho.webp"
                    alt="Rajaganapathy speaking at film screening Q&A"
                    loading="lazy"
                  />
                  <figcaption className="who-bento-cap">Screening &amp; Q&amp;A</figcaption>
                </figure>
                <figure className="who-bento-card">
                  <img
                    src="./images/portraits/director.webp"
                    alt="Rajaganapathy — On Set"
                    loading="lazy"
                  />
                  <figcaption className="who-bento-cap">On Set · Tamil Cinema</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE 5: PUBLIC REACTION (Review.mp4 with Iconify Controls) */}
        <section className="scene-review" id="reviews" aria-label="Public Reaction">
          <div className="wrap">
            <div className="review-grid">
              <ReviewPlayerCard />

              <div>
                <p className="muted-dark gsap-text" style={{ margin: '0 0 8px' }}>
                  PUBLIC REACTION
                </p>
                <h2 className="display-lg gsap-text">WHAT PEOPLE SAID</h2>
                <p className="copy-narrow gsap-text" style={{ margin: '14px 0 18px' }}>
                  <em>Soorai</em> sparked massive organic conversation online—crossing{' '}
                  <strong>6.8M+ views</strong> and <strong>555K+ likes</strong> on Instagram reels
                  alongside praise from independent cinema reviewers.
                </p>
                <a
                  className="btn-primary-light"
                  href={PERSON.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon icon="mdi:instagram" width={20} height={20} />
                  <span>
                    {PERSON.instagramHandle} ({PERSON.igFollowers})
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE 6: CONTACT FORM + COMPACT EDITORIAL FOOTER */}
        <footer className="retro-footer" id="contact" aria-label="Contact and Socials">
          <div className="wrap">
            <ContactForm />

            <div className="footer-top" style={{ marginTop: '36px' }}>
              <div>
                <p
                  className="muted"
                  style={{ margin: '0 0 4px', fontSize: '0.76rem', letterSpacing: '0.12em' }}
                >
                  CONTACT
                </p>
                <a className="footer-phone" href={PERSON.phoneHref}>
                  {PERSON.phoneDisplay}
                </a>
              </div>

              <div className="retro-icon-row">
                <a
                  className="retro-icon-btn"
                  href={WHATSAPP_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <Icon icon="mdi:whatsapp" width={20} height={20} />
                  <span>WhatsApp</span>
                </a>
                <a
                  className="retro-icon-btn"
                  href={`mailto:${PERSON.email}`}
                  aria-label="Email Rajaganapathy"
                >
                  <Icon icon="mdi:email-outline" width={20} height={20} />
                  <span>{PERSON.email}</span>
                </a>
                <a
                  className="retro-icon-btn"
                  href={PERSON.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Icon icon="mdi:instagram" width={20} height={20} />
                  <span>Instagram</span>
                </a>
                <a
                  className="retro-icon-btn"
                  href={MAIN_FILM.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <Icon icon="mdi:youtube" width={20} height={20} />
                  <span>YouTube</span>
                </a>
              </div>
            </div>

            <div className="footer-bottom">
              <span>RAJAGANAPATHY · TAMIL FILMMAKER</span>
              <span>CHENNAI, INDIA</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Sticky Mobile Call / WhatsApp Bar */}
      <div className="sticky-mobile-bar" id="sticky-bar" aria-label="Quick contact">
        <a className="btn-outline" href={PERSON.phoneHref} style={{ minHeight: '48px' }}>
          <Icon icon="mdi:phone" width={18} height={18} />
          <span>Call</span>
        </a>
        <a
          className="btn-primary"
          href={WHATSAPP_DIRECT_URL}
          target="_blank"
          rel="noopener noreferrer"
          style={{ minHeight: '48px' }}
        >
          <Icon icon="mdi:whatsapp" width={18} height={18} />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
