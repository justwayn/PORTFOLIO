"use client"

import { useEffect, useState } from "react"

type CursorState = {
    left: number
    top: number
    width: number
    height: number
    isVisible: boolean
    isHovering: boolean
}

export function CustomCursor() {
    const [cursor, setCursor] = useState<CursorState>({
        left: 0,
        top: 0,
        width: 42,
        height: 42,
        isVisible: false,
        isHovering: false,
    })

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            const target = event.target

            if (!(target instanceof Element)) return

            const isInsideSite = target.closest(".site-shell")

            if (!isInsideSite) {
                setCursor((current) => ({
                    ...current,
                    isVisible: false,
                }))
                return
            }

            const hoverTarget = target.closest(
                "a, button, select, input, textarea, [data-cursor='link']"
            )

            if (hoverTarget instanceof HTMLElement) {
                const rect = hoverTarget.getBoundingClientRect()

                setCursor({
                    left: rect.left + rect.width / 2,
                    top: rect.top + rect.height / 2,
                    width: rect.width + 16,
                    height: rect.height + 16,
                    isVisible: true,
                    isHovering: true,
                })

                return
            }

            setCursor({
                left: event.clientX,
                top: event.clientY,
                width: 42,
                height: 42,
                isVisible: true,
                isHovering: false,
            })
        }

        const handleMouseLeave = () => {
            setCursor((current) => ({
                ...current,
                isVisible: false,
            }))
        }

        window.addEventListener("mousemove", handleMouseMove)
        document.addEventListener("mouseleave", handleMouseLeave)

        return () => {
            window.removeEventListener("mousemove", handleMouseMove)
            document.removeEventListener("mouseleave", handleMouseLeave)
        }
    }, [])

    return (
        <div
            className={[
                "custom-cursor",
                cursor.isVisible ? "custom-cursor-visible" : "",
                cursor.isHovering ? "custom-cursor-hover" : "",
            ].join(" ")}
            style={{
                left: `${cursor.left}px`,
                top: `${cursor.top}px`,
                width: `${cursor.width}px`,
                height: `${cursor.height}px`,
            }}
            aria-hidden="true"
        >
            <span className="cursor-corner cursor-corner-tl" />
            <span className="cursor-corner cursor-corner-tr" />
            <span className="cursor-corner cursor-corner-bl" />
            <span className="cursor-corner cursor-corner-br" />
            <span className="cursor-center" />
        </div>
    )
}