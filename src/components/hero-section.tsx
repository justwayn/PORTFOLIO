import { profile, rotatingWords } from "@/data/portfolio"

// HeroSection is the first section.
// The rotating word is CSS-only, so no JavaScript state is needed.
export function HeroSection() {
    return (
        <section id="home" className="hero-section">
            <p className="hero-eyebrow">
                Portfolio {profile.year} / web app + AI chatbot
            </p>

            <h1>{profile.name}</h1>

            <h2>
                I build{" "}
                <span className="word-rotator">
                    {rotatingWords.map((word) => (
                        <span key={word}>{word}</span>
                    ))}
                </span>
            </h2>

            <p className="hero-description">
                I build full-stack web products from interface to database, then add
                automation, AI, data, or reports when needed.
            </p>

            <div className="hero-actions">
                <a className="button-primary" href="#projects">
                    View Projects ↗
                </a>

                <a className="button-secondary" href={profile.cvUrl}>
                    Open CV ↗
                </a>
            </div>
        </section>
    )
}