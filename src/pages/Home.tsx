import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import rugImg from '../assets/rug.png'
import stampImg from '../assets/stamp.jpg'

const df = { fontFamily: "'Cormorant Garamond', Georgia, serif" }
const uf = { fontFamily: "'Noto Nastaliq Urdu', serif" }

const fadeUp = {
  hidden: { opacity: 0, y: 44 },
  visible: (d = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 1, delay: d, ease: [0.16, 1, 0.3, 1] },
  }),
}

function AnimatedHeadline({ lines }: { lines: { text: string; italic?: boolean }[][] }) {
  return (
    <div className="flex flex-col gap-1">
      {lines.map((line, li) => (
        <div key={li} className="overflow-hidden">
          <motion.div
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-x-[0.22em]"
          >
            {line.map((segment, si) => (
              segment.text.split(' ').map((word, wi) => (
                <motion.span
                  key={`${si}-${wi}`}
                  variants={{
                    hidden: { y: '110%', opacity: 0 },
                    visible: {
                      y: 0, opacity: 1,
                      transition: {
                        duration: 0.9,
                        delay: li * 0.12 + si * 0.06 + wi * 0.06,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                  style={df}
                  className={`inline-block text-5xl md:text-6xl lg:text-7xl font-light leading-[1.08] tracking-tight text-ink ${segment.italic ? 'italic' : ''}`}
                >
                  {word}
                </motion.span>
              ))
            ))}
          </motion.div>
        </div>
      ))}
    </div>
  )
}

function ParallaxSection({ children, speed = 0.12 }: { children: React.ReactNode; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 120}px`, `-${speed * 120}px`])
  return (
    <div ref={ref} className="overflow-hidden">
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  )
}

const urduMarqueeWords = [
  'پاکستان', 'ثقافت', 'اتحاد', 'برادری', 'محبت', 'امید', 'خوش آمدید', 'رابطہ', 'گھر',
  'پاکستان', 'ثقافت', 'اتحاد', 'برادری', 'محبت', 'امید', 'خوش آمدید', 'رابطہ', 'گھر',
]

const pillars = [
  { urdu: 'ثقافت', en: 'Culture', body: 'Celebrating the richness of our heritage — our language, our art, our food, our stories — and sharing it proudly with the world.' },
  { urdu: 'برادری', en: 'Community', body: 'Building meaningful connections between young Pakistanis across New Zealand, so no one has to navigate this far from home alone.' },
  { urdu: 'اتحاد', en: 'Unity', body: 'Bringing together students, professionals, and families under one roof — regardless of city, background, or generation.' },
  { urdu: 'گھر', en: 'Home', body: 'Creating a home away from home. A space that feels familiar, warm, and unmistakably Pakistani.' },
]

export default function Home() {
  return (
    <main>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col border-b border-rule overflow-hidden">

        {/* Rug — full-bleed background, fading in from the right */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={rugImg}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-right opacity-40"
          />
          {/* Gradient: strong paper wash on the left, clears on the right */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to right, #f0e4ce 30%, rgba(240,228,206,0.82) 52%, rgba(240,228,206,0.3) 75%, rgba(240,228,206,0.1) 100%)',
            }}
          />
          {/* Subtle top/bottom vignette */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(240,228,206,0.6) 0%, transparent 20%, transparent 80%, rgba(240,228,206,0.6) 100%)',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto w-full px-8 flex flex-col justify-center flex-1 py-24 md:py-32">

          {/* Urdu welcome */}
          <motion.p
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            dir="rtl"
            style={uf}
            className="text-2xl text-crimson mb-6 tracking-wide"
          >
            خوش آمدید
          </motion.p>

          <AnimatedHeadline lines={[
            [{ text: 'Pakistan' }],
            [{ text: 'Youth', italic: true }],
            [{ text: 'Society' }],
          ]} />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-10 flex items-start gap-5 max-w-sm"
          >
            <div className="w-px h-10 bg-crimson opacity-50 mt-1 shrink-0" />
            <p className="text-sm leading-relaxed text-muted">
              Uniting young Pakistanis across New Zealand — celebrating culture, building community, and creating a home away from home.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/about"
              className="inline-block px-7 py-3.5 bg-crimson text-paper text-xs tracking-[0.2em] uppercase hover:opacity-80 transition-opacity"
            >
              Our Story
            </Link>
            <Link
              to="/team"
              className="inline-block px-7 py-3.5 border border-rule text-ink text-xs tracking-[0.2em] uppercase hover:border-crimson hover:text-crimson transition-colors"
            >
              The Team
            </Link>
          </motion.div>

          {/* Stamp */}
          <motion.div
            initial={{ opacity: 0, rotate: -6, scale: 0.9 }}
            animate={{ opacity: 1, rotate: -4, scale: 1 }}
            transition={{ duration: 1.2, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 w-28 md:w-36 shrink-0"
          >
            <img
              src={stampImg}
              alt="Pakistan postage stamp"
              className="w-full opacity-85 mix-blend-multiply"
            />
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="relative z-10 max-w-5xl mx-auto w-full px-8 pb-10 flex items-center gap-4"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="w-px h-7 bg-rule"
          />
          <span className="text-xs tracking-[0.22em] uppercase text-muted">Scroll</span>
        </motion.div>
      </section>

      {/* ── URDU MARQUEE ─────────────────────────────────── */}
      <section className="bg-crimson py-5 overflow-hidden border-b border-crimson">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, duration: 32, ease: 'linear' }}
          className="flex whitespace-nowrap gap-10"
        >
          {urduMarqueeWords.map((word, i) => (
            <span
              key={i}
              dir="rtl"
              style={uf}
              className="text-2xl md:text-3xl text-paper shrink-0 opacity-90"
            >
              {word} &nbsp;·&nbsp;
            </span>
          ))}
        </motion.div>
      </section>

      {/* ── MISSION ──────────────────────────────────────── */}
      <section className="border-b border-rule px-8 py-28 md:py-40">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="flex items-center gap-5 mb-16"
          >
            <div className="w-6 h-px bg-crimson opacity-60" />
            <p className="text-xs tracking-[0.25em] uppercase text-muted">ہمارا مقصد &nbsp;—&nbsp; Our Mission</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 md:gap-20">
            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <p dir="rtl" style={uf} className="text-4xl text-crimson leading-loose mb-4">
                اتحاد میں طاقت ہے
              </p>
              <p className="text-xs tracking-[0.15em] uppercase text-muted">There is strength in unity</p>
            </motion.div>

            <motion.div
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp} custom={0.15}
            >
              <p style={df} className="text-2xl md:text-3xl lg:text-4xl font-light leading-relaxed text-ink">
                'Our mission is to unite young Pakistanis across New Zealand by celebrating our culture, building meaningful connections, empowering our community, and creating a{' '}
                <em>home away from home.</em>'
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PILLARS ──────────────────────────────────────── */}
      <section className="border-b border-rule px-8 py-28 md:py-40">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }}
            variants={fadeUp}
            className="flex items-center gap-5 mb-20"
          >
            <div className="w-6 h-px bg-crimson opacity-60" />
            <p className="text-xs tracking-[0.25em] uppercase text-muted">What we stand for</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-rule">
            {pillars.map(({ urdu, en, body }, i) => (
              <motion.div
                key={en}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp} custom={i * 0.1}
                className={`py-12 sm:py-0 sm:px-10 first:sm:pl-0 last:sm:pr-0 flex flex-col gap-4
                  ${i >= 2 ? 'sm:pt-12 sm:border-t sm:border-rule' : 'sm:pb-12'}`}
              >
                <p dir="rtl" style={uf} className="text-3xl text-crimson">{urdu}</p>
                <h3 style={df} className="text-2xl font-light text-ink">{en}</h3>
                <p className="text-sm leading-[1.9] text-muted">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RUG VISUAL ───────────────────────────────────── */}
      <section className="border-b border-rule overflow-hidden">
        <ParallaxSection speed={0.1}>
          <div className="relative h-[60vh] md:h-[75vh]">
            <img
              src={rugImg}
              alt="Persian rug"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to bottom, rgba(26,20,16,0.45) 0%, rgba(26,20,16,0.7) 100%)' }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
              <motion.p
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp}
                dir="rtl"
                style={uf}
                className="text-5xl md:text-7xl text-paper mb-6 leading-loose"
              >
                پاکستان یوتھ سوسائٹی
              </motion.p>
              <motion.p
                initial="hidden" whileInView="visible" viewport={{ once: true }}
                variants={fadeUp} custom={0.2}
                style={df}
                className="text-lg md:text-xl font-light text-paper opacity-75 tracking-widest uppercase"
              >
                New Zealand
              </motion.p>
            </div>
          </div>
        </ParallaxSection>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="bg-navy px-8 py-36 md:py-52 overflow-hidden">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-14">

          <div>
            <motion.p
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              dir="rtl" style={uf}
              className="text-4xl text-gold mb-5 leading-loose"
            >
              آئیے مل کر بڑھیں
            </motion.p>
            <motion.h2
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp} custom={0.1}
              style={df}
              className="text-4xl md:text-6xl font-light leading-[1.1] text-paper"
            >
              Let's grow<br /><em>together.</em>
            </motion.h2>
          </div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp} custom={0.25}
            className="flex flex-col items-start gap-5 shrink-0"
          >
            <p className="text-xs tracking-[0.2em] uppercase text-paper opacity-40">
              Join the community
            </p>
            <button className="px-8 py-4 border border-paper border-opacity-30 text-paper text-xs tracking-[0.2em] uppercase hover:bg-paper hover:text-navy transition-colors duration-500">
              Get Involved
            </button>
          </motion.div>
        </div>
      </section>

    </main>
  )
}
