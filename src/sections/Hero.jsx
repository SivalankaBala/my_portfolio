import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import SplitText from '../components/ui/SplitText';
import MagneticButton from '../components/ui/MagneticButton';

const HeroCanvas = lazy(() => import('../components/three/HeroCanvas'));

export default function Hero({ theme = 'dark' }) {
  const sectionRef = useRef(null);
  const coreCardRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const portraitRotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const portraitRotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const handleCorePointerMove = (e) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = coreCardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(nx * 14);
    rawRotateX.set(-ny * 14);
  };

  const handleCorePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Ambient floating gradient blobs */}
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#B9F36B]/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="animate-ambient pointer-events-none absolute right-0 bottom-0 h-[28rem] w-[28rem] rounded-full bg-sky-500/10 blur-[150px]"
        style={{ animationDelay: '-5s' }}
      />

      <motion.div
        style={isDesktop ? { y: parallaxY, opacity: parallaxOpacity } : { y: 0, opacity: 1 }}
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12"
      >
        {/* Left Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#B9F36B]/30 bg-[#20232C]/80 px-4 py-1.5"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B9F36B] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#B9F36B]" />
            </span>
            <span className="font-mono text-xs text-gray-200">{PROFILE.statusBadge}</span>
          </motion.div>

          <SplitText
            immediate
            as="h1"
            text={`Hi, I'm ${PROFILE.name}`}
            className="text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[3.85rem]"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-gray-300 sm:text-xl"
          >
            <span className="hero-role-gradient bg-gradient-to-r from-[#B9F36B] to-emerald-300 bg-clip-text font-semibold text-transparent">
              {PROFILE.role}
            </span>{' '}
            — {PROFILE.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-2xl bg-[#B9F36B] px-6 py-3.5 text-sm font-semibold text-[#101116] shadow-[0_0_30px_rgba(185,243,107,0.28)] transition hover:brightness-110"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-[#20232C]/80 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <FileText className="h-4 w-4" />
                Resume
              </a>
            </MagneticButton>

            <div className="flex items-center gap-2.5 pl-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#20232C]/70 text-gray-300 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#20232C]/70 text-gray-300 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Email"
                title={`Send email to ${PROFILE.email}`}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#20232C]/70 text-gray-300 transition hover:border-[#B9F36B]/50 hover:text-[#B9F36B]"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Visual + Floating Identity Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div
            ref={coreCardRef}
            onMouseMove={handleCorePointerMove}
            onMouseLeave={handleCorePointerLeave}
            className="glass-card relative mx-auto aspect-square w-full max-w-[460px] overflow-hidden rounded-3xl border border-white/12 p-4"
          >
            <div className="touch-pan-y absolute inset-0 z-10">
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center">
                    <div className="h-28 w-28 animate-pulse rounded-full border border-[#B9F36B]/40 bg-[#B9F36B]/10" />
                  </div>
                }
              >
                <HeroCanvas theme={theme} />
              </Suspense>
            </div>

            {/* Central 3D-tilting Portrait inside the orbiting 3D Core */}
            <div className="pointer-events-none relative z-20 flex h-full w-full items-center justify-center pb-10">
              <motion.div
                style={{
                  rotateX: portraitRotateX,
                  rotateY: portraitRotateY,
                  transformPerspective: 900,
                }}
                className="animate-bob relative h-56 w-56 rounded-full p-1 sm:h-68 sm:w-68 md:h-72 md:w-72"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#B9F36B] via-emerald-300/60 to-sky-400/50 opacity-85 blur-[2px]"
                />
                <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-[#B9F36B]/80 bg-[#101116] shadow-[0_0_45px_rgba(185,243,107,0.28)]">
                  <img
                    src={PROFILE.avatar}
                    alt={`${PROFILE.name} portrait`}
                    className="h-full w-full object-cover object-[50%_20%]"
                  />
                  <div
                    aria-hidden="true"
                    className="hero-portrait-fade absolute inset-0 bg-gradient-to-t from-[#101116]/55 via-transparent to-transparent"
                  />
                </div>
              </motion.div>
            </div>

            {/* Floating Profile Card Overlay */}
            <div className="hero-overlay-card pointer-events-none absolute right-4 bottom-4 left-4 z-30 rounded-2xl border border-white/12 bg-[#101116]/85 p-3.5 backdrop-blur-xl">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    className="h-10 w-10 shrink-0 rounded-xl border border-[#B9F36B]/50 object-cover object-[50%_20%]"
                  />
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {PROFILE.name}
                    </p>
                    <p className="font-mono text-[11px] text-gray-400">
                      B.Tech CSE &middot; 3rd Year
                    </p>
                  </div>
                </div>
                <span className="rounded-lg bg-[#B9F36B]/15 px-2.5 py-1 font-mono text-[11px] font-medium text-[#B9F36B]">
                  AI / MERN
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
