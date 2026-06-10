import { CapabilityMap } from "@/components/capability-map"
import { HeroSection } from "@/components/hero-section"
import { SectionBlock } from "@/components/section-block"
import { SiteFrame } from "@/components/site-frame"
import { projects, skills } from "@/data/portfolio"

export default function Home() {
  return (
    <SiteFrame>
      <HeroSection />
      <CapabilityMap />

      <SectionBlock
        id="about"
        eyebrow="About"
        title="I build practical web systems."
        description="I focus on clean interfaces, organized user flows, and real system features like dashboards, reports, admin pages, and database-backed modules."
      />

      <section id="projects" className="content-section">
        <p className="section-eyebrow">Projects</p>
        <h2 className="section-title">Selected works</h2>

        <div className="project-list">
          {projects.map((project, index) => (
            <article className="project-card reveal-card" key={project.title}>
              <p className="project-number">
                {String(index + 1).padStart(2, "0")}
              </p>
              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span>{project.stack}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="content-section">
        <p className="section-eyebrow">Skills</p>
        <h2 className="section-title">Tools and technologies</h2>

        <div className="skill-grid">
          {skills.map((skill) => (
            <span className="skill-chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <SectionBlock
        id="credentials"
        eyebrow="Credentials"
        title="Education and experience"
        description="BS Computer Science student, focused on web-based systems, frontend development, database-backed dashboards, and thesis-level applications."
      />

      <SectionBlock
        id="guestbook"
        eyebrow="Guestbook"
        title="Leave a message"
        description="This can later become a real guestbook using Supabase. For now, this section is a static placeholder so the portfolio layout is complete."
      />

      <SectionBlock
        id="contact"
        eyebrow="Contact"
        title="Let’s build something useful."
        description="Reach me through email, GitHub, or LinkedIn. Replace these links with your own contact details in the data file."
      />
    </SiteFrame>
  )
}