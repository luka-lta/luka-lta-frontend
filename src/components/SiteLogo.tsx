import Image from "next/image";

/** Eigene Größe des Logos in px; die angezeigte Größe kommt per className */
const LOGO_SIZE = 32;

export function LdsIcon({ className }: { className?: string }) {
    return (
        <Image
            src="/lds-icon.svg"
            alt="Luka Dev Studio"
            width={LOGO_SIZE}
            height={LOGO_SIZE}
            className={className}
        />
    )
}
