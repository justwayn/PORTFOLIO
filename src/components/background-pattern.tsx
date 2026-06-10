// Decorative background only.
// aria-hidden means screen readers can ignore it.
export function BackgroundPattern() {
    return (
        <div className="background-pattern" aria-hidden="true">
            <div className="route-line route-line-one" />
            <div className="route-line route-line-two" />
            <div className="route-line route-line-three" />
        </div>
    )
}