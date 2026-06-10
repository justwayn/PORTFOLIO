import { languages, profile } from "@/data/portfolio"

// TopBar is the upper header.
// The select/buttons are visual for now. Later, you can make them functional.
export function TopBar() {
    return (
        <header className="top-bar">
            <a className="brand" href="#home" aria-label="Home">
                <span className="brand-mark">{profile.shortName}</span>
                <span>
                    {profile.name} / {profile.year}
                </span>
            </a>

            <div className="top-actions">
                <select className="language-select" defaultValue="English">
                    {languages.map((language) => (
                        <option key={language}>{language}</option>
                    ))}
                </select>

                <a className="icon-button" href={profile.githubUrl} aria-label="GitHub">
                    GH
                </a>

                <a
                    className="icon-button"
                    href={profile.linkedinUrl}
                    aria-label="LinkedIn"
                >
                    IN
                </a>
            </div>
        </header>
    )
}