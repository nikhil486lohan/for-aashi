"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { Moon, Music2, Pause, Play, Sparkles, Sun } from "lucide-react";
import Image from "next/image";
import { siteContent } from "@/content/siteContent";


const fadeUp = {
  hidden: { opacity: 0, y: 34, filter: "blur(14px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] }
  }
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.08 } }
};

type Theme = "dark" | "light";

export default function Home() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [isLoaded, setIsLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24, mass: 0.2 });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -180]);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoaded(true), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-night text-porcelain selection:bg-blush/30 selection:text-white">
      <motion.div className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-blush" style={{ scaleX: progress }} />
      <LoadingVeil isLoaded={isLoaded} />
      <NightSky />
      <MouseGlow />
      <audio ref={audioRef} src="/music/aashi.mp3" loop preload="none" />

      <FloatingControls
        theme={theme}
        isPlaying={isPlaying}
        onToggleTheme={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        onToggleMusic={toggleMusic}
      />

      {/* Landing section */}
      <section className="relative flex min-h-screen items-center justify-center px-6 py-28">
        <motion.div style={{ y: heroY }} className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(243,217,217,0.16),transparent_32%)]" />
        <motion.div
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
          variants={stagger}
          className="relative z-10 mx-auto max-w-5xl text-center"
        >
          <motion.p variants={fadeUp} className="mb-8 text-xs uppercase tracking-[0.48em] text-blush/80">
            A quiet archive
          </motion.p>
          <motion.h1 variants={fadeUp} className="font-serif text-[clamp(4.8rem,14vw,12rem)] leading-[0.82] tracking-[-0.04em] text-white">
            {siteContent.landing.title}
          </motion.h1>
          <motion.p variants={fadeUp} className="mx-auto mt-10 max-w-2xl whitespace-pre-line text-balance text-lg leading-8 text-porcelain/72 md:text-2xl md:leading-10">
            {siteContent.landing.subtitle}
          </motion.p>
          <motion.a
            variants={fadeUp}
            href="#our-story"
            className="group mt-12 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-7 py-4 text-sm font-medium text-white shadow-glass backdrop-blur-xl transition hover:border-blush/45 hover:bg-white/15"
          >
            {siteContent.landing.button}
            <span className="h-px w-8 bg-blush transition group-hover:w-12" />
          </motion.a>
        </motion.div>
      </section>

      {/* Our Story section */}
      <Section id="our-story" eyebrow={siteContent.story.eyebrow} title={siteContent.story.title} intro={siteContent.story.intro}>
        <div className="grid gap-5 md:grid-cols-2">
          {siteContent.story.memories.map((memory, index) => (
            <GlassCard key={memory.title} delay={index * 0.08}>
              <div className="mb-6 aspect-[4/3] overflow-hidden rounded-[1.35rem] border border-white/10">
  <img
    src={memory.photo}
    alt={memory.title}
    className="h-full w-full object-cover transition duration-500 hover:scale-105"
  />
</div>
              <p className="text-xs uppercase tracking-[0.34em] text-blush/70">{memory.date}</p>
              <h3 className="mt-4 font-serif text-3xl text-white">{memory.title}</h3>
              <p className="mt-4 leading-8 text-porcelain/62">{memory.body}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* What I Finally Understood section */}
<Section
  eyebrow={siteContent.understood.eyebrow}
  title={siteContent.understood.title}
>
  <GlassCard className="mx-auto max-w-5xl px-8 py-10 md:px-12 md:py-14">
    <div className="space-y-8">
      {siteContent.understood.paragraphs.map((paragraph, index) => (
        <div
          key={index}
          className="border-l-2 border-white/20 pl-6 transition-all duration-300 hover:border-white/50"
        >
          <p className="font-sans text-lg leading-9 text-porcelain/90 md:text-xl">
            {paragraph}
          </p>
        </div>
      ))}
    </div>
  </GlassCard>
</Section>
      {/* How I've Changed section */}
      <Section eyebrow={siteContent.changed.eyebrow} title={siteContent.changed.title}>
        <div className="grid gap-5 lg:grid-cols-2">
          <ChangeColumn title={siteContent.changed.beforeTitle} items={siteContent.changed.before} muted />
          <ChangeColumn title={siteContent.changed.afterTitle} items={siteContent.changed.after} />
        </div>
      </Section>

      {/* Future section */}
<Section eyebrow={siteContent.future.eyebrow}>
  <GlassCard className="overflow-hidden px-8 py-12 md:px-20 md:py-20 text-center">
    <p className="font-handwritten text-6xl text-blush md:text-8xl">
      {siteContent.future.handwritten}
    </p>

    <div className="mx-auto mt-10 max-w-4xl">
      <p className="font-serif text-xl leading-[2] text-porcelain/88 md:text-2xl">
        {siteContent.future.body}
      </p>
    </div>
  </GlassCard>
</Section>

      {/* Final Letter section */}
      <Section eyebrow={siteContent.finalLetter.eyebrow} title={siteContent.finalLetter.title}>
        <GlassCard className="mx-auto max-w-5xl px-7 py-10 md:px-16 md:py-16">
          <p className="font-serif text-lg leading-8 text-porcelain/90 md:text-xl">{siteContent.finalLetter.body}</p>
        </GlassCard>
      </Section>

      {/* Ending section */}
      <section className="relative flex min-h-screen items-center justify-center px-6 py-28 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={stagger}
          className="relative z-10"
        >
          <motion.h2 variants={fadeUp} className="font-serif text-5xl text-white md:text-8xl">
            {siteContent.ending.title}
          </motion.h2>
          <motion.p variants={fadeUp} className="mx-auto mt-8 max-w-xl text-lg leading-8 text-porcelain/62">
            {siteContent.ending.subtitle}
          </motion.p>
        </motion.div>
      </section>
    </main>
  );
}

function Section({
  id,
  eyebrow,
  title,
  intro,
  children
}: {
  id?: string;
  eyebrow: string;
  title?: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-7xl px-6 py-24 md:py-36">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.22 }} variants={stagger}>
        <motion.p variants={fadeUp} className="text-xs uppercase tracking-[0.42em] text-blush/72">
          {eyebrow}
        </motion.p>
        {title ? <motion.h2 variants={fadeUp} className="mt-5 max-w-4xl font-serif text-5xl leading-[0.96] tracking-[-0.03em] text-white md:text-7xl">{title}</motion.h2> : null}
        {intro ? <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-8 text-porcelain/62">{intro}</motion.p> : null}
        <motion.div variants={fadeUp} className="mt-12">
          {children}
        </motion.div>
      </motion.div>
    </section>
  );
}

function GlassCard({
  children,
  className = "",
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-[1.7rem] border border-white/10 bg-white/[0.065] p-5 shadow-glass backdrop-blur-2xl ${className}`}
    >
      {children}
    </motion.article>
  );
}

function ChangeColumn({ title, items, muted = false }: { title: string; items: string[]; muted?: boolean }) {
  return (
    <GlassCard className={muted ? "bg-white/[0.035]" : ""}>
      <h3 className="font-serif text-4xl text-white">{title}</h3>
      <div className="mt-8 space-y-4">
        {items.map((item, index) => (
          <div key={item} className="flex gap-4 rounded-2xl border border-white/10 bg-black/10 p-5">
            <span className="font-serif text-2xl text-blush/80">{String(index + 1).padStart(2, "0")}</span>
            <p className="leading-8 text-porcelain/66">{item}</p>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}

function FloatingControls({
  theme,
  isPlaying,
  onToggleTheme,
  onToggleMusic
}: {
  theme: Theme;
  isPlaying: boolean;
  onToggleTheme: () => void;
  onToggleMusic: () => void;
}) {
  return (
    <div className="fixed right-4 top-4 z-40 flex gap-2 rounded-full border border-white/10 bg-black/20 p-2 shadow-glass backdrop-blur-2xl md:right-8 md:top-8">
      <button aria-label="Toggle music" onClick={onToggleMusic} className="grid h-11 w-11 place-items-center rounded-full text-porcelain/80 transition hover:bg-white/10 hover:text-white">
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
      </button>
      <div className="grid h-11 w-11 place-items-center rounded-full text-blush/80">
        <Music2 size={18} />
      </div>
      <button aria-label="Toggle theme" onClick={onToggleTheme} className="grid h-11 w-11 place-items-center rounded-full text-porcelain/80 transition hover:bg-white/10 hover:text-white">
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </div>
  );
}

function NightSky() {
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }, (_, index) => ({
        id: index,
        left: `${(index * 47) % 100}%`,
        top: `${(index * 29) % 100}%`,
        size: index % 8 === 0 ? 2.4 : index % 3 === 0 ? 1.8 : 1.1,
        delay: (index % 12) * 0.45,
        duration: 7 + (index % 9)
      })),
    []
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(243,217,217,0.11),transparent_30%),radial-gradient(circle_at_80%_5%,rgba(248,245,242,0.08),transparent_25%),linear-gradient(180deg,#050505_0%,#0f172a_52%,#050505_100%)]" />
      <motion.div
        className="absolute inset-[-10%]"
        animate={{ x: [0, 24, 0], y: [0, -28, 0] }}
        transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
      >
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{ left: star.left, top: star.top, width: star.size, height: star.size }}
            animate={{ opacity: [0.18, 0.86, 0.22], scale: [1, 1.5, 1] }}
            transition={{ duration: star.duration, delay: star.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </motion.div>
      <motion.div
        className="absolute left-1/2 top-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-blush/10 blur-3xl"
        animate={{ scale: [1, 1.25, 1], opacity: [0.18, 0.32, 0.18] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function MouseGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-30 hidden h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blush/12 blur-3xl md:block"
      style={{ left: x, top: y }}
    />
  );
}

function LoadingVeil({ isLoaded }: { isLoaded: boolean }) {
  return (
    <motion.div
      aria-hidden
      initial={false}
      animate={{ opacity: isLoaded ? 0 : 1, pointerEvents: isLoaded ? "none" : "auto" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[60] grid place-items-center bg-night"
    >
      <motion.div
        animate={{ opacity: [0.45, 1, 0.45], scale: [0.98, 1, 0.98] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="text-center"
      >
        <p className="font-serif text-5xl text-white">For Aashi</p>
        <p className="mt-4 text-xs uppercase tracking-[0.42em] text-blush/70">opening softly</p>
      </motion.div>
    </motion.div>
  );
}
