type SectionBlockProps = {
    id: string
    eyebrow: string
    title: string
    description: string
}

// Reusable section.
// Use this when a section only needs title + paragraph.
export function SectionBlock({
    id,
    eyebrow,
    title,
    description,
}: SectionBlockProps) {
    return (
        <section id={id} className="content-section">
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 className="section-title">{title}</h2>
            <p className="section-description">{description}</p>
        </section>
    )
}