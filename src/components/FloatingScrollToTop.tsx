import { useState, useEffect } from "react"
import { ArrowUp } from "lucide-react"
import { useTranslation } from "react-i18next"

/** Scrollweite in px, ab der der Button erscheint */
const SHOW_AFTER_SCROLL = 500

export default function FloatingScrollToTop() {
    const [visible, setVisible] = useState(false)
    const { t } = useTranslation()

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_SCROLL)
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    return (
        <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label={t('a11y.scroll_to_top')}
            aria-hidden={!visible}
            tabIndex={visible ? 0 : -1}
            className={`vitrine-plate fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground shadow-[0_24px_48px_-24px_hsl(var(--case-shadow))] backdrop-blur-md transition-[opacity,transform,color,border-color] duration-300 ease-out hover:border-teal/60 hover:text-foreground ${
                visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
            }`}
        >
            <ArrowUp className="h-4 w-4" aria-hidden />
        </button>
    )
}
