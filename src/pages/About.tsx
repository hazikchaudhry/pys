const displayFont = { fontFamily: "'Cormorant Garamond', Georgia, serif" }

const values = [
  { title: 'Precision', desc: 'We attend to every detail, knowing that excellence lives in what most people overlook.' },
  { title: 'Restraint', desc: 'We remove before we add. The best work is what remains after everything unnecessary is gone.' },
  { title: 'Honesty', desc: 'We say what we mean and do what we say — to our clients, our team, and ourselves.' },
  { title: 'Patience', desc: 'Good things take time. We resist urgency that trades quality for speed.' },
]

const milestones = [
  { year: '2018', event: 'Founded with a belief that good design and good engineering are inseparable.' },
  { year: '2020', event: 'Launched our first product. Reached 10,000 users in the first month.' },
  { year: '2022', event: 'Expanded internationally. Opened studios in three countries.' },
  { year: '2024', event: 'Surpassed one million users. Moved into our permanent home.' },
]

export default function About() {
  return (
    <main>
      {/* Header */}
      <section className="border-b border-rule px-8 pt-24 pb-28 md:pt-36 md:pb-40">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-muted mb-10">About Us</p>
          <h1 style={displayFont} className="text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] tracking-tight text-ink max-w-3xl">
            Built on clarity,<br /><em>craft, and care.</em>
          </h1>
          <div className="mt-14 flex items-center gap-1">
            <div className="w-8 h-px bg-ink" />
            <p className="ml-4 text-sm leading-relaxed text-muted max-w-md">
              A small team on a mission to make technology more human, more accessible, and more enduring.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="border-b border-rule px-8 py-20 md:py-28">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-16 md:gap-24">
          <div>
            <div className="flex items-center gap-4 mb-0">
              <div className="w-6 h-px bg-rule" />
              <p className="text-xs tracking-[0.25em] uppercase text-muted">Mission</p>
            </div>
          </div>
          <div>
            <p style={displayFont} className="text-2xl md:text-3xl font-light leading-relaxed text-ink">
              We believe technology should work for everyone. We craft tools and experiences that remove friction, spark creativity, and help people move with intention — not urgency.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-rule px-8 py-20 md:py-28">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-6 mb-16">
            <div className="w-6 h-px bg-rule" />
            <p className="text-xs tracking-[0.25em] uppercase text-muted">Values</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 divide-rule">
            {values.map(({ title, desc }, i) => (
              <div
                key={title}
                className={`py-10 sm:py-0 sm:pb-12 sm:pr-12 ${i % 2 === 0 ? 'sm:border-r border-rule' : 'sm:pl-12'} ${i < 2 ? 'sm:border-b border-rule sm:pb-12' : 'sm:pt-12'}`}
              >
                <h3 style={displayFont} className="text-2xl font-light text-ink mb-3">{title}</h3>
                <p className="text-sm leading-relaxed text-muted">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-8 py-20 md:py-28">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-6 mb-16">
            <div className="w-6 h-px bg-rule" />
            <p className="text-xs tracking-[0.25em] uppercase text-muted">Our Journey</p>
          </div>
          <div className="flex flex-col">
            {milestones.map(({ year, event }, i) => (
              <div
                key={year}
                className={`grid grid-cols-[80px_1fr] gap-12 py-8 ${i < milestones.length - 1 ? 'border-b border-rule' : ''}`}
              >
                <span style={displayFont} className="text-lg font-light text-muted pt-0.5">{year}</span>
                <span className="text-sm leading-relaxed text-ink">{event}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
