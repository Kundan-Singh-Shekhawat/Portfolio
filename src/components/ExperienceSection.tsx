import { CERTIFICATIONS, EDUCATION_ITEMS, EXPERIENCE_ITEMS } from '../data/portfolio';

/**
 * Deep oxblood ledger band covering internship experience, training, education, and certifications.
 */
export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="portfolio-section"
    >
      <div className="section-wrap">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/15">
          <div className="space-y-4">
            <h2
              id="experience-heading"
              className="font-heading text-4xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.025em] leading-[1.04]"
            >
              Experience &amp; Education
            </h2>
          </div>

          <p className="text-sm sm:text-base text-secondary leading-relaxed max-w-md lg:text-right">
            Practical training, engineering coursework, and certifications across machine learning, security, and core programming.
          </p>
        </div>

        {/* Experience & Training */}
        <div className="pt-12">
          <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-muted mb-4">
            Experience &amp; Training
          </h3>
          <div className="timeline">
            {EXPERIENCE_ITEMS.map((item) => (
              <div
                key={item.role}
                className="glass-card grid grid-cols-1 md:grid-cols-12 gap-4 p-6 sm:p-8"
              >
                <div className="md:col-span-3 font-mono-tech text-xs uppercase tracking-[0.1em] text-muted">
                  {item.period}
                </div>
                <div className="md:col-span-9 space-y-2.5">
                  <h4 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.015em] text-white">
                    {item.role}
                  </h4>
                  <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-muted">
                    {item.organization}
                  </p>
                  <ul className="space-y-1.5 text-sm text-secondary leading-relaxed pt-1">
                    {item.notes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="inline-block w-1.5 h-1.5 rounded-full bg-white/75 mt-[7px] shrink-0"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="pt-14">
          <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-muted mb-4">
            Education
          </h3>
          <div className="timeline">
            {EDUCATION_ITEMS.map((edu) => (
              <div
                key={edu.degree}
                className="glass-card grid grid-cols-1 md:grid-cols-12 gap-4 p-6 sm:p-8"
              >
                <div className="md:col-span-3 font-mono-tech text-xs uppercase tracking-[0.1em] text-muted">
                  {edu.period}
                </div>
                <div className="md:col-span-9 space-y-1.5">
                  <h4 className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.015em] text-white">
                    {edu.degree}
                  </h4>
                  <p className="font-mono-tech text-xs uppercase tracking-[0.08em] text-muted">
                    {edu.institution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications & Activities */}
        <div className="pt-14">
          <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-muted mb-4">
            Certifications &amp; Activities
          </h3>
          <div className="cert-grid">
            {CERTIFICATIONS.map((cert, index) => (
              <div
                key={cert}
                className="glass-card rounded-2xl p-5 sm:p-6 flex items-start gap-4 hover:bg-white/[0.08] transition-colors"
              >
                <span className="font-mono-tech text-xs text-muted shrink-0 tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-sm text-secondary leading-relaxed">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
