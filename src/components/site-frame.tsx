import { BackgroundPattern } from "@/components/background-pattern"
import { CustomCursor } from "@/components/custom-cursor"
import { SidebarMenu } from "@/components/sidebar-menu"
import { TopBar } from "@/components/top-bar"
import { profile } from "@/data/portfolio"

type SiteFrameProps = {
    children: React.ReactNode
}

// SiteFrame is the main layout of the portfolio.
// It creates the bordered app-like frame, top bar, sidebar, content area, and footer.
export function SiteFrame({ children }: SiteFrameProps) {
    return (
        <main className="site-page">
            <CustomCursor />

            <div className="site-shell">
                <TopBar />

                <div className="site-body">
                    <SidebarMenu />

                    <div className="content-panel">
                        <BackgroundPattern />

                        <div className="content-inner">{children}</div>

                        <footer className="bottom-strip">
                            <span>{profile.role}</span>
                            <span>automation / ai / data</span>
                            <span>@{profile.name.toLowerCase().replaceAll(" ", "")}</span>
                        </footer>
                    </div>
                </div>
            </div>
        </main>
    )
}