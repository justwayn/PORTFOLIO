import { menuItems } from "@/data/portfolio"

// SidebarMenu is the left navigation.
// On small screens, this is hidden by CSS to keep the layout clean.
export function SidebarMenu() {
    return (
        <aside className="sidebar">
            <nav className="sidebar-nav" aria-label="Main navigation">
                {menuItems.map((item, index) => (
                    <a
                        className={index === 0 ? "sidebar-link active" : "sidebar-link"}
                        href={item.href}
                        key={item.href}
                    >
                        <span>—</span>
                        {item.label}
                    </a>
                ))}
            </nav>
        </aside>
    )
}