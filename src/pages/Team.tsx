const displayFont = { fontFamily: "'Cormorant Garamond', Georgia, serif" }

const members = [
  { initials: 'AR', name: 'Alex Rivera', role: 'Chief Executive', bio: 'Visionary leader with 15 years of experience building companies that endure.' },
  { initials: 'JC', name: 'Jamie Chen', role: 'Chief Technology', bio: 'Architect of systems that serve millions. Believes code is a form of prose.' },
  { initials: 'MB', name: 'Morgan Blake', role: 'Design', bio: 'Award-winning designer who finds beauty in restraint and clarity in complexity.' },
  { initials: 'SP', name: 'Sam Patel', role: 'Engineering', bio: 'Distributed systems expert. Writes code the way others write poetry — carefully.' },
  { initials: 'TN', name: 'Taylor Nguyen', role: 'Product', bio: 'User advocate and product thinker. Ships with empathy, not assumptions.' },
  { initials: 'JL', name: 'Jordan Lee', role: 'Brand & Story', bio: 'Turns features into movements. Believes every product has a story worth telling.' },
]

export default function Team() {
  return (
    <main>
      {/* Header */}
      <section className="border-b border-rule px-8 pt-24 pb-28 md:pt-36 md:pb-40">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-muted mb-10">The Team</p>
          <h1 style={displayFont} className="text-5xl md:text-7xl lg:text-8xl font-light leading-[1.1] tracking-tight text-ink max-w-3xl">
            The people<br /><em>behind the work.</em>
          </h1>
          <div className="mt-14 flex items-center gap-1">
            <div className="w-8 h-px bg-ink" />
            <p className="ml-4 text-sm leading-relaxed text-muted max-w-md">
              A small group of builders and thinkers united by a love of doing things properly.
            </p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="border-b border-rule px-8 py-20 md:py-28">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 divide-y sm:divide-y-0 sm:[&>*]:border-b sm:[&>*]:border-rule md:[&>*:nth-child(n+4)]:border-b-0">
            {members.map(({ initials, name, role, bio }, i) => (
              <div
                key={name}
                className={`py-10 sm:py-0 sm:pb-12 sm:pt-0
                  ${i % 2 === 0 && i % 3 !== 2 ? 'sm:pr-10 md:pr-10' : ''}
                  ${i % 2 !== 0 ? 'sm:pl-10' : ''}
                  ${i % 3 === 1 ? 'md:px-10' : ''}
                  ${i % 3 === 2 ? 'md:pl-10 md:pr-0' : ''}
                  ${i % 3 === 0 ? 'md:pl-0 md:pr-10' : ''}
                  ${i < 3 ? 'md:pb-12' : 'md:pt-12 md:pb-0'}
                  ${i >= 3 ? 'md:border-b-0' : ''}
                  ${i % 3 !== 2 ? 'md:border-r md:border-rule' : ''}
                `}
              >
                <div className="w-10 h-10 border border-ink flex items-center justify-center mb-7">
                  <span style={displayFont} className="text-sm font-light tracking-widest text-ink">{initials}</span>
                </div>
                <h3 style={displayFont} className="text-xl font-light text-ink">{name}</h3>
                <p className="text-xs tracking-[0.15em] uppercase text-muted mt-1 mb-4">{role}</p>
                <p className="text-sm leading-relaxed text-muted">{bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join */}
      <section className="px-8 py-20 md:py-28">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          <h2 style={displayFont} className="text-4xl md:text-5xl font-light leading-tight text-ink">
            <em>Want to join us?</em>
          </h2>
          <div className="flex flex-col items-start gap-4">
            <p className="text-xs tracking-[0.2em] uppercase text-muted">We value people over profiles</p>
            <button className="px-8 py-3.5 border border-ink text-ink text-xs tracking-[0.2em] uppercase hover:bg-ink hover:text-paper transition-colors">
              View Open Roles
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
