import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { LinkItemTypeSchema } from "@/app/[lang]/links/_lib/linktreeSchema"
import { LINK_ICONS } from "./icons"

interface LinkItemProps {
    link: LinkItemTypeSchema
    index: number
}

const LinkIcon = ({ name }: { name: string | null }) => {
    if (name === null) return null
    const FaIcon = LINK_ICONS[name]
    if (!FaIcon) return null
    return <FaIcon className="h-4 w-4" />
}

function LinkItem({ link, index }: LinkItemProps) {
    if (!link.isActive) return null

    return (
        <motion.a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07, duration: 0.4 }}
            className="vitrine vitrine-interactive group flex w-full items-center gap-4 px-5 py-4"
        >
            <div className="vitrine-plate flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors group-hover:text-foreground">
                <LinkIcon name={link.iconName} />
            </div>
            <div className="flex-1 text-left">
                <p className="font-semibold text-foreground">{link.displayname}</p>
                {link.description && (
                    <p className="text-sm text-muted-foreground">{link.description}</p>
                )}
            </div>
            <ArrowRight className="h-4 w-4 translate-x-0 text-muted-foreground opacity-0 transition-[transform,opacity,color] duration-200 group-hover:translate-x-1 group-hover:text-teal group-hover:opacity-100" />
        </motion.a>
    )
}

export default LinkItem
