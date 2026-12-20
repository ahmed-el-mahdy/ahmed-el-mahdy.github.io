import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Briefcase, Camera, CheckCircle2, ExternalLink, MapPin, Quote } from 'lucide-react';
import { CREDENTIALS, EXPERIENCE, HYUNDAI_JOURNEY, PEER_ENDORSEMENTS, PROFILE, STACK_GROUPS } from '../data/profileData';
import { useAutoCarousel } from '../hooks/useAutoCarousel';
import { missionAudio } from '../utils/ambientAudio';
import { AutoProgressBar, CarouselAutoControls } from './CarouselAutoControls';
import { CareerEvolutionInfographic } from './PortfolioInfographics';

const GALLERY_AUTO_MS = 3000;
const REC_AUTO_MS = 3000;

const AUTHENTIC_GALLERY = [
  {
    src: '/assets/real/ahmed-hyundai-welcome.webp',
    alt: 'Ahmed Elmahdy welcomed on-site at Hyundai AutoEver Europe GmbH in Germany beside the official Hyundai AutoEver banner',
    tag: 'OFFICIAL ONBOARDING · GERMANY',
    title: 'Hyundai AutoEver Europe GmbH Welcome',
    caption: 'Official onboarding welcome at Hyundai AutoEver Europe GmbH in Germany, contributing to enterprise cloud, DevOps, and platform engineering.',
    pos: 'object-center',
    fit: 'contain' as const
  },
  {
    src: '/assets/real/ahmed-mcit-keynote.webp?v=2',
    alt: 'Ahmed Elmahdy speaking to the audience at MCIT Digital Egypt Pioneers Initiative podium',
    tag: 'AUDIENCE KEYNOTE',
    title: 'MCIT / DEPI Technical Showcase',
    caption: 'Speaking live to the audience on cloud & DevOps architecture at the Ministry of Communications (Creativa / DEPI).',
    pos: 'object-[50%_20%]'
  },
  {
    src: '/assets/real/ahmed-meeting-listening.webp?v=2',
    alt: 'Ahmed Elmahdy attentively listening and engaging with stakeholders during a live architecture meeting',
    tag: 'STAKEHOLDER ALIGNMENT',
    title: 'Architecture & Delivery Sync Meeting',
    caption: 'Actively listening to business stakeholders and engineering leads to align platform architecture, Sprint epics, and delivery scope.',
    pos: 'object-[50%_52%]'
  },
  {
    src: '/assets/real/ahmed-mcit-certificate.webp',
    alt: 'Ahmed Elmahdy receiving official MCIT DEPI DevOps certification',
    tag: 'OFFICIAL RECOGNITION',
    title: 'DEPI / MCIT DevOps Honors',
    caption: 'Official DevOps Engineer & Team Leader recognition under the Ministry of Communications (MCIT).',
    pos: 'object-[50%_15%]'
  },
  {
    src: '/assets/real/ahmed-engineering-session.webp?v=2',
    alt: 'Ahmed Elmahdy during a live engineering and cloud architecture review session',
    tag: 'LIVE PLATFORM DELIVERY',
    title: 'Production Architecture & Review',
    caption: 'Hands-on Kubernetes, Terraform IaC, and multi-environment cloud engineering operations.',
    pos: 'object-[50%_22%]'
  },
  {
    src: '/assets/real/ahmed-tablet-ops-review.webp?v=2',
    alt: 'Ahmed Elmahdy cross-checking infrastructure dashboards on MacBook and Galaxy Tab',
    tag: 'MULTI-DEVICE WORKFLOW',
    title: 'Cross-Screen Cloud Telemetry Inspection',
    caption: 'Verifying deployment pipelines, cluster monitoring, and audit compliance controls side by side.',
    pos: 'object-[50%_20%]'
  }
];

function HyundaiAutoEverLogo() {
  return (
    <div className="inline-flex items-center gap-2.5 border border-sky-400/40 bg-[#071426]/90 px-3 py-1.5 backdrop-blur">
      <svg viewBox="0 0 64 34" className="h-5 w-9 shrink-0" aria-hidden="true">
        <ellipse cx="32" cy="17" rx="30" ry="14.5" fill="none" stroke="#e2e8f0" strokeWidth="2.6" />
        <path
          d="M17 26 L23.5 8 L28 8 L25.2 16.5 L38.8 14.5 L41.5 8 L46 8 L39.5 26 L35 26 L37.6 18.2 L24 20.2 L21.5 26 Z"
          fill="#e2e8f0"
        />
      </svg>
      <div className="leading-none">
        <div className="font-mono text-[11px] font-bold tracking-[0.16em] text-white">HYUNDAI</div>
        <div className="font-mono text-[9px] tracking-[0.14em] text-sky-300">AUTOEVER EUROPE</div>
      </div>
    </div>
  );
}

export function ExperienceAndCredentials() {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [recIdx, setRecIdx] = useState(0);

  const selectPhoto = useCallback((nextIdx: number, direction: 'prev' | 'next', isUserInitiated = true) => {
    const total = AUTHENTIC_GALLERY.length;
    const bounded = (nextIdx + total) % total;
    setGalleryIdx(bounded);
    if (isUserInitiated) {
      missionAudio.playCarouselStep(bounded, direction);
    }
  }, []);

  const selectRec = useCallback((nextIdx: number, direction: 'prev' | 'next', isUserInitiated = true) => {
    const total = PEER_ENDORSEMENTS.length;
    const bounded = (nextIdx + total) % total;
    setRecIdx(bounded);
    if (isUserInitiated) {
      missionAudio.playCarouselStep(bounded, direction);
    }
  }, []);

  const {
    containerRef: galleryRef,
    autoPlay: galleryAutoPlay,
    isRunning: galleryRunning,
    toggleAutoPlay: toggleGalleryAutoPlay,
    hoverHandlers: galleryHoverHandlers,
    touchHandlers: galleryTouchHandlers
  } = useAutoCarousel({
    total: AUTHENTIC_GALLERY.length,
    activeIndex: galleryIdx,
    onStep: selectPhoto,
    intervalMs: GALLERY_AUTO_MS
  });

  const {
    containerRef: recRef,
    autoPlay: recAutoPlay,
    isRunning: recRunning,
    toggleAutoPlay: toggleRecAutoPlay,
    hoverHandlers: recHoverHandlers,
    touchHandlers: recTouchHandlers
  } = useAutoCarousel({
    total: PEER_ENDORSEMENTS.length,
    activeIndex: recIdx,
    onStep: selectRec,
    intervalMs: REC_AUTO_MS
  });

  const activePhoto = AUTHENTIC_GALLERY[galleryIdx];
  const activeRec = PEER_ENDORSEMENTS[recIdx] ?? PEER_ENDORSEMENTS[0];

  return (
    <>
      {/* Operating History / Experience */}
      <section id="experience" className="relative z-10 border-t border-slate-800/80 bg-[#05080d]/20 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-slate-800/80 pb-8">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#26d7c2]">
              <Briefcase className="h-3.5 w-3.5" />
              <span>OPERATING HISTORY // 5+ YEARS CLOUD &amp; DEVOPS · 7+ YEARS TOTAL IT</span>
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Production Experience &amp; Platform Ownership
            </h2>
          </div>

          <CareerEvolutionInfographic />

          {/* New Enterprise Chapter Showcase: Joining Hyundai AutoEver Europe GmbH (Germany) */}
          <div className="carbon-panel sheen-platinum sheen-live sheen-d0 mt-8 grid items-stretch overflow-hidden lg:grid-cols-12">
            <div className="relative flex items-center justify-center overflow-hidden border-b border-slate-800 bg-[#161513] lg:col-span-5 lg:border-b-0 lg:border-r">
              {/* Soft blurred ambient echo fills side margins cleanly */}
              <img
                src={HYUNDAI_JOURNEY.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-xl"
              />
              <img
                src={HYUNDAI_JOURNEY.image}
                alt="Ahmed Elmahdy welcomed at Hyundai AutoEver Europe GmbH in Germany"
                loading="lazy"
                decoding="async"
                className="relative z-[1] aspect-[3/4] max-h-[430px] w-full object-contain object-center"
              />
              <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#161513]/75 via-transparent to-transparent" />
              <div className="photo-overlay-text absolute left-4 top-4 z-[3]">
                <HyundaiAutoEverLogo />
              </div>
              <div className="photo-overlay-text absolute bottom-3 left-4 right-4 z-[3] flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-slate-100">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-500/40 bg-[#161513]/80 px-2.5 py-1 backdrop-blur">
                  <MapPin className="h-3 w-3 text-[#7fb0a3]" />
                  {HYUNDAI_JOURNEY.location}
                </span>
                <span className="rounded-full border border-emerald-400/40 bg-[#161513]/80 px-2.5 py-1 text-emerald-200 backdrop-blur">
                  OFFICIAL ONBOARDING
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-4 p-6 sm:p-8 lg:col-span-7">
              <div className="inline-flex w-fit items-center gap-2 border border-[#26d7c2]/40 bg-[#26d7c2]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#26d7c2]">
                {HYUNDAI_JOURNEY.badge}
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {HYUNDAI_JOURNEY.headline}
              </h3>
              <div className="font-mono text-xs font-semibold text-sky-300">
                {HYUNDAI_JOURNEY.role} · {HYUNDAI_JOURNEY.employmentType} · {HYUNDAI_JOURNEY.period}
              </div>
              <p className="text-sm leading-relaxed text-slate-300">{HYUNDAI_JOURNEY.summary}</p>

              <div className="flex flex-wrap gap-2 pt-0.5 font-mono text-[11px]">
                {HYUNDAI_JOURNEY.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="border border-[#26d7c2]/50 bg-[#26d7c2]/10 px-2.5 py-1 font-semibold text-[#26d7c2]"
                  >
                    {platform}
                  </span>
                ))}
                {HYUNDAI_JOURNEY.stackHighlights.map((tag) => (
                  <span key={tag} className="border border-slate-700 bg-[#05080d] px-2.5 py-1 text-slate-200">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Embedded Official Hyundai AutoEver Europe LinkedIn Welcome Card */}
              <div className="border border-sky-400/35 bg-[#05080d]/90 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 pb-2.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                    <span>{HYUNDAI_JOURNEY.welcomePost.author}</span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" aria-label="Verified company page" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300">
                    OFFICIAL LINKEDIN WELCOME
                  </span>
                </div>
                <div className="mt-3 flex items-start gap-2.5">
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#26d7c2]" />
                  <p className="text-sm leading-relaxed text-slate-200">
                    “{HYUNDAI_JOURNEY.welcomePost.quote}”
                  </p>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[10px] text-slate-400">
                  {HYUNDAI_JOURNEY.welcomePost.hashtags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={HYUNDAI_JOURNEY.welcomePost.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#26d7c2] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#05080d] transition hover:bg-[#5ce5d5]"
                  >
                    <span>View Official Hyundai Welcome Post</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={HYUNDAI_JOURNEY.welcomePost.announcementUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-slate-700 bg-slate-900 px-3.5 py-2 font-mono text-[11px] text-slate-200 transition hover:border-sky-400 hover:text-sky-300"
                  >
                    <span>View Role Announcement</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Wide Chronological Experience Timeline (Compact, Ordered, Live Metallic Sheen) */}
          <div className="relative mt-8 space-y-3 border-l-2 pl-5 sm:pl-7" style={{ borderColor: 'var(--border-hairline)' }}>
            {EXPERIENCE.filter((exp) => !exp.company.includes('Hyundai AutoEver')).map((exp, idx) => {
              const expSheen = exp.featured ? 'sheen-gold' : idx === 1 ? 'sheen-silver' : 'sheen-bronze';
              const dotColor = exp.featured
                ? 'var(--accent)'
                : idx === 1
                  ? 'var(--slate-info)'
                  : 'var(--accent-warm)';
              return (
                <motion.div
                  key={`${exp.company}-${exp.period}`}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.25) }}
                  className="relative"
                >
                  {/* Timeline node dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] top-5 h-3 w-3 rounded-full border-2 sm:-left-[35px]"
                    style={{ backgroundColor: dotColor, borderColor: 'var(--bg-canvas)' }}
                  />

                  <div className={`carbon-panel ${expSheen} sheen-live sheen-d${idx % 6} group px-5 py-4`}>
                    <div className="flex flex-col justify-between gap-2.5 md:flex-row md:items-center">
                      <div className="flex items-center gap-3 min-w-0">
                        {exp.logos && exp.logos.length > 0 && (
                          <div className="flex shrink-0 items-center gap-1.5">
                            {exp.logos.map((logo) => (
                              <div
                                key={logo.src}
                                className={`icon-motion flex h-9 items-center justify-center rounded-lg border border-slate-700/90 ${
                                  logo.lightBg ? 'bg-white p-0.5' : 'bg-[#05080d] px-1.5 py-1'
                                } ${logo.wide ? 'min-w-[52px] max-w-[74px]' : 'w-9'}`}
                              >
                                <img
                                  src={logo.src}
                                  alt={logo.alt}
                                  loading="lazy"
                                  className={logo.lightBg ? 'h-full w-full object-contain' : 'max-h-6 w-auto max-w-full object-contain'}
                                />
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="min-w-0">
                          <h3 className="truncate text-base font-bold leading-snug text-white sm:text-[17px]">
                            {exp.role}
                          </h3>
                          <div className="truncate text-xs font-medium text-[#26d7c2]">{exp.company}</div>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2 font-mono text-[10.5px] text-slate-300">
                        <span className="rounded-full border border-slate-800 bg-slate-900/60 px-2.5 py-0.5 font-semibold">
                          {exp.period}
                        </span>
                        <span className="text-slate-400">{exp.location}</span>
                      </div>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-slate-300 sm:text-[13.5px]">
                      {exp.summary}
                    </p>

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.slice(0, exp.featured ? 7 : 5).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-slate-800 bg-[#05080d] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {exp.bullets.length > 0 && (
                        <details className="w-full md:w-auto">
                          <summary className="cursor-pointer list-none font-mono text-[11px] font-medium text-[#26d7c2] hover:underline">
                            + Key impact ({exp.bullets.length})
                          </summary>
                          <ul className="mt-2 space-y-1.5 border-t border-slate-800/70 pt-2">
                            {exp.bullets.map((b) => (
                              <li key={b} className="flex items-start gap-2 text-xs leading-relaxed text-slate-200">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#26d7c2]" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </details>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stack Responsibility Matrix */}
      <section id="stack" className="relative z-10 border-t border-slate-800/80 bg-[#070b12]/32 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-slate-800/80 pb-8">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#26d7c2]">
              TECHNICAL STACK // TOOLS MAPPED TO PRODUCTION RESPONSIBILITY
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Cloud, Kubernetes, Security &amp; Observability Matrix
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {STACK_GROUPS.map((group) => (
              <div key={group.title} className="carbon-panel p-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-[#26d7c2]">{group.title}</h3>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {group.items.map((tool) => (
                    <div
                      key={tool.name}
                      className="carbon-tile flex items-center gap-2.5 border border-slate-800/90 bg-[#05080d]/90 px-3 py-2.5"
                    >
                      <img src={tool.icon} alt={tool.name} className="h-5 w-5 shrink-0 object-contain" loading="lazy" />
                      <span className="truncate font-mono text-xs text-slate-200">{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Verified Credentials & Peer Endorsements */}
          <div className="mt-16 border-t border-slate-800/80 pt-16">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#26d7c2]">
                  <Award className="h-3.5 w-3.5" />
                  <span>VERIFIED CREDENTIALS &amp; PEER ENDORSEMENTS</span>
                </div>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
                  Industry Certifications &amp; Leadership Recommendations
                </h2>
              </div>
              <a
                href={PROFILE.credlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#26d7c2] hover:underline"
              >
                <span>Verify on Credly</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CREDENTIALS.map((cred, cIdx) => {
                const certSheen =
                  cred.type === 'Certified'
                    ? 'sheen-gold'
                    : cred.type === 'Exam-Ready'
                      ? 'sheen-platinum'
                      : 'sheen-silver';
                return (
                <a
                  key={cred.title}
                  href={cred.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`carbon-panel ${certSheen} sheen-live sheen-d${cIdx % 6} group flex flex-col justify-between p-5`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      {cred.badge && (
                        <img
                          src={cred.badge}
                          alt={cred.title}
                          className="icon-motion h-12 w-12 object-contain"
                          loading="lazy"
                        />
                      )}
                      <span
                        className={`border px-2 py-0.5 font-mono text-[10px] uppercase ${
                          cred.type === 'Certified'
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                            : 'border-sky-500/40 bg-sky-500/10 text-sky-300'
                        }`}
                      >
                        {cred.type}
                      </span>
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-white group-hover:text-[#26d7c2]">{cred.title}</h3>
                    <div className="mt-1 text-xs text-slate-400">{cred.issuer}</div>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 font-mono text-[10px] text-slate-400">
                    <span>{cred.date}</span>
                    <ExternalLink className="h-3 w-3 text-slate-500 group-hover:text-[#26d7c2]" />
                  </div>
                </a>
                );
              })}
            </div>

            {/* Authentic Unedited Real Photography 2.5s Slideshow Gallery (Zero AI Modification) */}
            <div
              ref={galleryRef}
              {...galleryHoverHandlers}
              {...galleryTouchHandlers}
              className="mt-12 touch-pan-y border-t border-slate-800/80 pt-10"
            >
              <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
                    <Camera className="h-3.5 w-3.5" />
                    <span>AUTHENTIC FIELD &amp; SPEAKING MOMENTS // AUTO-SLIDE 3S · SWIPE OR CLICK</span>
                  </div>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    MCIT / DEPI Presentations, Honors &amp; Live Engineering Sessions
                  </h3>
                </div>
                <CarouselAutoControls
                  activeIndex={galleryIdx}
                  total={AUTHENTIC_GALLERY.length}
                  intervalSec={3}
                  autoPlay={galleryAutoPlay}
                  isRunning={galleryRunning}
                  onPrev={() => selectPhoto(galleryIdx - 1, 'prev', true)}
                  onNext={() => selectPhoto(galleryIdx + 1, 'next', true)}
                  onToggleAutoPlay={toggleGalleryAutoPlay}
                  prevAriaLabel="Previous real engineering photo"
                  nextAriaLabel="Next real engineering photo"
                />
              </div>

              {/* Balanced Responsive Split Slide (Zero Weird Cropping on Laptop & Mobile) */}
              <div className="carbon-panel no-card-hover relative overflow-hidden">
                <AutoProgressBar
                  activeKey={activePhoto.src}
                  isRunning={galleryRunning}
                  durationSec={GALLERY_AUTO_MS / 1000}
                  accentColor="var(--accent)"
                  className="absolute left-0 right-0 top-0 z-20"
                />
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Clean Uncropped Photo Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-800 bg-[#161513] sm:aspect-[16/10] lg:col-span-7 lg:border-b-0 lg:border-r">
                    {'fit' in activePhoto && activePhoto.fit === 'contain' && (
                      <img
                        src={activePhoto.src}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-xl"
                      />
                    )}
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activePhoto.src}
                        src={activePhoto.src}
                        alt={activePhoto.alt}
                        initial={{ opacity: 0.25, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.25 }}
                        transition={{ duration: 0.35 }}
                        className={`relative z-[1] h-full w-full ${
                          'fit' in activePhoto && activePhoto.fit === 'contain'
                            ? 'object-contain object-center'
                            : `object-cover ${activePhoto.pos}`
                        }`}
                      />
                    </AnimatePresence>
                    <span className="photo-overlay-text absolute bottom-3 right-3 z-[2] rounded-full bg-[#161513]/80 px-2.5 py-1 font-mono text-[10px] text-slate-100 backdrop-blur">
                      0{galleryIdx + 1} / 0{AUTHENTIC_GALLERY.length}
                    </span>
                  </div>

                  {/* Clean Dedicated Caption + Compact Thumbnail Matrix */}
                  <div className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-5">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${activePhoto.src}-meta`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-2.5"
                      >
                        <span className="inline-block rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-300">
                          {activePhoto.tag}
                        </span>
                        <h4 className="text-lg font-bold leading-snug text-white sm:text-xl">
                          {activePhoto.title}
                        </h4>
                        <p className="text-sm leading-relaxed text-slate-300">
                          {activePhoto.caption}
                        </p>
                      </motion.div>
                    </AnimatePresence>

                    <div>
                      <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Select Moment · Swipe or Tap
                      </div>
                      <div className="grid grid-cols-6 gap-1.5 lg:grid-cols-3">
                        {AUTHENTIC_GALLERY.map((photo, idx) => {
                          const isActive = idx === galleryIdx;
                          return (
                            <button
                              key={photo.src}
                              type="button"
                              onClick={() => selectPhoto(idx, idx >= galleryIdx ? 'next' : 'prev', true)}
                              className={`group relative overflow-hidden rounded-lg border transition ${
                                isActive
                                  ? 'border-[#26d7c2] opacity-100 ring-1 ring-[#26d7c2]/60'
                                  : 'border-slate-800 opacity-60 hover:opacity-100'
                              }`}
                              aria-label={`View photo: ${photo.title}`}
                            >
                              <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]">
                                <img
                                  src={photo.src}
                                  alt={photo.alt}
                                  loading="lazy"
                                  decoding="async"
                                  className={`h-full w-full object-cover ${photo.pos} transition duration-300 group-hover:scale-105`}
                                />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Verbatim LinkedIn Recommendations — Compact 3s Auto-Carousel */}
            <div
              ref={recRef}
              {...recHoverHandlers}
              {...recTouchHandlers}
              className="mt-12 touch-pan-y border-t border-slate-800/80 pt-10"
            >
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300">
                    <Quote className="h-3.5 w-3.5" />
                    <span>LinkedIn Recommendations · {PEER_ENDORSEMENTS.length} Verified · Auto 3s</span>
                  </div>
                  <h3 className="mt-1 text-2xl font-bold text-white">
                    What Leaders &amp; Architects Say
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <CarouselAutoControls
                    activeIndex={recIdx}
                    total={PEER_ENDORSEMENTS.length}
                    intervalSec={3}
                    autoPlay={recAutoPlay}
                    isRunning={recRunning}
                    onPrev={() => selectRec(recIdx - 1, 'prev', true)}
                    onNext={() => selectRec(recIdx + 1, 'next', true)}
                    onToggleAutoPlay={toggleRecAutoPlay}
                    prevAriaLabel="Previous recommendation"
                    nextAriaLabel="Next recommendation"
                  />
                  <a
                    href={`${PROFILE.linkedinUrl}details/recommendations/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#26d7c2] hover:underline"
                  >
                    <span>Verify all on LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Single Compact Featured Recommendation Card */}
              <div className="carbon-panel no-card-hover relative overflow-hidden">
                <AutoProgressBar
                  activeKey={activeRec.name}
                  isRunning={recRunning}
                  durationSec={REC_AUTO_MS / 1000}
                  accentColor="var(--accent-warm)"
                  className="absolute left-0 right-0 top-0 z-20"
                />
                <AnimatePresence mode="wait">
                  <motion.a
                    key={activeRec.name}
                    href={activeRec.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.25 }}
                    className="group flex flex-col justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-7"
                  >
                    <div className="min-w-0 flex-1 space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[#26d7c2]/35 bg-[#26d7c2]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#26d7c2]">
                          {activeRec.highlightTag}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {activeRec.relationship} · {activeRec.date}
                        </span>
                      </div>
                      <blockquote className="text-sm leading-relaxed text-slate-200 sm:text-[15.5px]">
                        &ldquo;{activeRec.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 border-t border-slate-800/80 pt-4 sm:w-64 sm:flex-col sm:items-start sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                      <div className="flex items-center gap-3">
                        {activeRec.avatar && (
                          <img
                            src={activeRec.avatar}
                            alt={activeRec.name}
                            loading="lazy"
                            decoding="async"
                            className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-[#26d7c2]/45 transition group-hover:ring-[#26d7c2]"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-white group-hover:text-[#26d7c2]">
                            {activeRec.name}
                          </div>
                          <div className="mt-0.5 text-[11px] text-sky-300">{activeRec.role}</div>
                        </div>
                      </div>
                      <span className="ml-auto inline-flex items-center gap-1 font-mono text-[10px] text-slate-400 group-hover:text-[#26d7c2] sm:ml-0">
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3 w-3" />
                      </span>
                    </div>
                  </motion.a>
                </AnimatePresence>

                {/* Minimal Dot Selector */}
                <div className="flex items-center justify-center gap-1.5 border-t border-slate-800/80 py-2.5">
                  {PEER_ENDORSEMENTS.map((rec, idx) => (
                    <button
                      key={rec.name}
                      type="button"
                      onClick={() => selectRec(idx, idx >= recIdx ? 'next' : 'prev', true)}
                      aria-label={`Read recommendation from ${rec.name}`}
                      className="h-1.5 rounded-full transition-all"
                      style={{
                        width: idx === recIdx ? '24px' : '8px',
                        backgroundColor: idx === recIdx ? 'var(--accent)' : 'var(--border-strong)'
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
