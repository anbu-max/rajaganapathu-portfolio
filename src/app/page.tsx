'use client';

import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Icon } from '@iconify/react';
import CinemaIntro from '@/components/CinemaIntro';
import HeroScrollSequence from '@/components/HeroScrollSequence';
import FilmHoverCard from '@/components/FilmHoverCard';
import TheaterFlipCard from '@/components/TheaterFlipCard';
import TrustMarquee from '@/components/TrustMarquee';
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
        {/* SCENE 1: SCROLL-SCRUBBED CINEMA HERO (168 Frames + Three.js Rig + React Bits) */}
        <section className="scene-hero" id="top" aria-label="Introduction">
          <header className="hero-nav-floating">
            <div className="wrap hero-nav">
              {/* Minimalist 3D-shaded Director Face Wearing Glasses Emblem */}
              <a href="#top" aria-label="Rajaganapathy Home" style={{ display: 'inline-flex', alignItems: 'center' }}>
                <svg width="44" height="44" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <circle cx="26" cy="26" r="19" fill="#F2D024" />
                  <circle cx="23" cy="23" r="19" fill="#0A0A0C" stroke="#F5F5F2" strokeWidth="1.5" />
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
            </div>
          </header>

          <HeroScrollSequence
            threeEnabled={Boolean(caps && !caps.saveData)}
            isMobile={Boolean(caps?.isMobileViewport)}
            reducedMotion={Boolean(caps?.reducedMotion)}
          />
        </section>

        {/* SCENE 2: WHAT I HAVE DONE (Why Me + Animated Numbers + Scribble Laurels + Flip Theater + Marquee) */}
        <section className="scene-achievements" id="achievements" aria-label="What I Have Done">
          <div className="wrap">
            <p className="muted gsap-text" style={{ margin: '0 0 6px' }}>
              WHY PRODUCERS BACK MY SETS
            </p>
            <h2 className="display-lg gsap-text">WHAT I HAVE DONE</h2>

            <div className="ltr-rail-wrap">
              <div className="ltr-rail" id="ltr-rail">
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
                <div className="laurel-badge">
                  <span className="brand-scribble is-yellow">PVR National Competition</span>
                </div>
                <h3 className="laurel-title">Top 10 Qualifier</h3>
                <p className="muted" style={{ margin: 0 }}>
                  ~500 films entered. Qualified for Top 10.
                </p>
              </article>
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">
                  <span className="brand-scribble is-blue">Pure Cinema</span>
                </div>
                <h3 className="laurel-title">8th Place</h3>
                <p className="muted" style={{ margin: 0 }}>
                  Official Competition Ranking
                </p>
              </article>
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">
                  <span className="brand-scribble is-coral">Morais Cinematics</span> · JUL 2025
                </div>
                <h3 className="laurel-title">Top 10 Winners</h3>
                <p className="muted" style={{ margin: 0 }}>
                  State Level Short Film Contest, Trichy
                </p>
              </article>
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">
                  <span className="brand-scribble is-yellow">SAF Film Academy</span>
                </div>
                <h3 className="laurel-title">Top 15 Short Films</h3>
                <p className="muted" style={{ margin: 0 }}>
                  <span className="brand-scribble is-subtle">VR Chennai</span> Theater Screening
                </p>
              </article>
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">
                  <span className="brand-scribble is-yellow">Cinema Calendar</span> · 343K
                </div>
                <h3 className="laurel-title">33,237+ YT Views</h3>
                <p className="muted" style={{ margin: 0 }}>
                  Official Short Film Release
                </p>
              </article>
              <article className="laurel-card gsap-text">
                <div className="laurel-badge">LITERARY ADAPTATION</div>
                <h3 className="laurel-title">
                  <span className="brand-scribble is-yellow">S. Ramakrishnan</span>
                </h3>
                <p className="muted" style={{ margin: 0 }}>
                  Inspired by his short novel. Special Credits.
                </p>
              </article>
            </div>

            <div className="proof-split">
              <TheaterFlipCard />

              <div className="producer-strip gsap-text">
                <h3>READY FOR YOUR NEXT SET</h3>
                <p className="copy-narrow" style={{ margin: '0 0 16px' }}>
                  Producers, production houses, and directors: open for short films, ad films,
                  music videos, and feature direction teams.
                </p>
                <a
                  className="btn-primary"
                  href={WHATSAPP_BRIEF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Send Brief on WhatsApp ↗
                </a>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '36px' }}>
            <TrustMarquee />
          </div>
        </section>

        {/* SCENE 3: DIRECTED FILMS & DIRECTION */}
        <section className="scene-stacked-films" id="films" aria-label="Directed Films">
          <div className="wrap">
            <p className="muted gsap-text" style={{ margin: '0 0 6px' }}>
              RANGE ACROSS THRILLER, STREET DRAMA &amp; EMOTION
            </p>
            <h2 className="display-lg gsap-text">DIRECTED FILMS &amp; DIRECTION</h2>

            <div className="film-stack">
              <FilmHoverCard
                stackIndex={0}
                posterSrc="./posters/soorai-bw-poster.webp"
                posterAlt="Soorai poster"
                videoSrc="./videos/soorai-hover-edit.mp4"
                kicker="01 · DIRECTED BY RAJAGANAPATHY · 33,237+ YT VIEWS · 6.8M+ IG VIEWS"
                title={MAIN_FILM.title}
                tamilTitle={MAIN_FILM.tamilTitle}
                description="Four friends plan a heist during a temple festival until one turn changes everything. Shot backward from the climax in 24 hours, pulling night scenes in morning sun."
                href={MAIN_FILM.youtubeUrl}
              />

              <FilmHoverCard
                stackIndex={1}
                posterSrc="./posters/salai-poster.webp"
                posterAlt="Salaiyora Siruvan visual frame"
                videoSrc="./videos/salai-hover-edit.mp4"
                kicker="02 · DIRECTED · SHOT ON NIKON Z50"
                title={SECOND_FILM.title}
                description="Seen through a child’s eyes on the streets: quiet, honest, and raw. Shot on a Nikon Z50."
                href={SECOND_FILM.instagramUrl}
              />

              <FilmHoverCard
                stackIndex={2}
                posterSrc="./posters/jannalkaaran-poster.webp"
                posterAlt="Jannalkaaran visual mood"
                videoSrc="./videos/jannalkaaran-hover-edit.mp4"
                kicker={`03 · ${ASSOCIATE_FILM.role.toUpperCase()} · 8,866+ VIEWS`}
                title={ASSOCIATE_FILM.title}
                tamilTitle={ASSOCIATE_FILM.tamilTitle}
                description={`A lonely man yearning for a mother’s warmth, and the one person who sees his pain when the village turns violent. Associate Director & Cast on ${ASSOCIATE_FILM.channel}.`}
                href={ASSOCIATE_FILM.youtubeUrl}
              />
            </div>
          </div>
        </section>

        {/* SCENE 4: WHO AM I (Trichy to Chennai + Junga AD + Film-by-Film Craft + Proof Bento) */}
        <section className="scene-who" id="about" aria-label="Who I Am">
          <div className="wrap">
            <div className="who-grid">
              <div className="who-copy">
                <p className="muted gsap-text" style={{ margin: '0 0 8px' }}>
                  FROM TRICHY TO CHENNAI · WRITER &amp; DIRECTOR
                </p>
                <h2 className="display-lg gsap-text">WHO AM I</h2>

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
                    {`“${PERSON.bio}” Born in Trichy and working in Chennai, I write and direct grounded Tamil stories. From assisting on the feature film Junga to directing Soorai in 24 hours, every frame is built for the theater room.`}
                  </ScrollReveal>
                </div>

                <div className="craft-pillars gsap-text">
                  <div className="craft-pillar">
                    <span className="craft-idx">01</span>
                    <div>
                      <strong>Assistant Director on Junga &amp; Jannalkaaran</strong>
                      <p>
                        Learned large set discipline as Assistant Director in <em>Junga</em>, and
                        served as Associate Director &amp; Cast on <em>Jannalkaaran</em>.
                      </p>
                    </div>
                  </div>
                  <div className="craft-pillar">
                    <span className="craft-idx">02</span>
                    <div>
                      <strong>Directing Soorai in Reverse Order</strong>
                      <p>
                        Adapted <span className="brand-scribble is-yellow">S. Ramakrishnan</span>’s
                        short novel, shot from climax to opening, and pulled night scenes in morning
                        sun to wrap in 24 hours.
                      </p>
                    </div>
                  </div>
                  <div className="craft-pillar">
                    <span className="craft-idx">03</span>
                    <div>
                      <strong>Salaiyora Siruvan &amp; Repeat Crew Trust</strong>
                      <p>
                        Directed <em>Salaiyora Siruvan</em> on a Nikon Z50. Collaborators like Barath
                        V and Abimanyu return project after project.
                      </p>
                    </div>
                  </div>
                </div>

                <p className="who-producer-callout gsap-text">
                  <strong>To Producers:</strong> If you’re looking for a writer and director who
                  crafts stories that make audiences talk, and you want an ambitious filmmaker to
                  build great movies with, you’ve found the right person.
                </p>

                <div className="who-actions gsap-text">
                  <Magnet padding={40} magnetStrength={0.35}>
                    <a className="btn-primary" href="#contact">
                      Work With Me ↗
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
                    alt="Rajaganapathy Director Portrait"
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
                    alt="Rajaganapathy on set"
                    loading="lazy"
                  />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE 5: WHAT THE WRITER SAID (S. Ramakrishnan Reel + Headline Above Video) */}
        <section className="scene-review" id="reviews" aria-label="What the Writer Said">
          <div className="wrap">
            <div className="review-head-top">
              <p className="muted-dark gsap-text" style={{ margin: '0 0 8px' }}>
                INSPIRED BY HIS SHORT NOVEL · S. RAMAKRISHNAN
              </p>
              <h2 className="display-lg gsap-text">WHAT THE WRITER SAID</h2>
            </div>

            <div className="review-grid">
              <ReviewPlayerCard />

              <div>
                <p className="copy-narrow gsap-text" style={{ margin: '0 0 14px' }}>
                  <em>Soorai</em> was inspired by a short novel by acclaimed Tamil writer{' '}
                  <strong>S. Ramakrishnan</strong>. Watch what the writer himself said about the
                  adaptation, its tension, and how it connected with audiences.
                </p>
                <p className="copy-narrow gsap-text" style={{ margin: '0 0 22px', opacity: 0.8 }}>
                  Across Instagram Reels, the film crossed <strong>6.8M+ views</strong> and{' '}
                  <strong>555K+ likes</strong> through pure audience word of mouth.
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
                  DIRECT LINE
                </p>
                <a className="footer-phone" href={PERSON.phoneHref}>
                  {PERSON.phoneDisplay}
                </a>
              </div>

              <div className="retro-icon-row">
                <a
                  className="retro-icon-btn is-ig"
                  href={PERSON.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <Icon icon="mdi:instagram" width={20} height={20} />
                  <span>Instagram</span>
                </a>
                <a
                  className="retro-icon-btn is-wa"
                  href={WHATSAPP_DIRECT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                >
                  <Icon icon="mdi:whatsapp" width={20} height={20} />
                  <span>WhatsApp</span>
                </a>
                <a
                  className="retro-icon-btn is-mail"
                  href={`mailto:${PERSON.email}`}
                  aria-label="Email Rajaganapathy"
                >
                  <Icon icon="mdi:email-outline" width={20} height={20} />
                  <span>Email</span>
                </a>
              </div>
            </div>

            <div className="footer-bottom">
              <span>RAJAGANAPATHY · WRITER &amp; DIRECTOR</span>
              <span>TRICHY · CHENNAI</span>
            </div>
          </div>
        </footer>
      </main>

      {/* Sticky Mobile WhatsApp & Email Bar */}
      <div className="sticky-mobile-bar" id="sticky-bar" aria-label="Quick contact">
        <a
          className="sticky-btn-wa"
          href={WHATSAPP_DIRECT_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon icon="mdi:whatsapp" width={19} height={19} />
          <span>WhatsApp</span>
        </a>
        <a className="sticky-btn-mail" href={`mailto:${PERSON.email}`}>
          <Icon icon="mdi:email-outline" width={19} height={19} />
          <span>Email</span>
        </a>
      </div>
    </>
  );
}
