import { capabilities } from "@/data/portfolio"

// CapabilityMap recreates the horizontal technical card strip.
export function CapabilityMap() {
    return (
        <section className="capability-map">
            <div className="capability-intro">
                <p>Capability map</p>
                <h2>
                    These are the areas I combine inside projects. They are a quick
                    summary, not page shortcuts.
                </h2>
            </div>

            {capabilities.map((item) => (
                <article className="capability-card" key={item.title}>
                    <p>{item.label}</p>
                    <h3>{item.title}</h3>
                    <span>{item.description}</span>
                    <div className="card-diamond" />
                </article>
            ))}
        </section>
    )
}