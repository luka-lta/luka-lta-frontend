import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

interface ProjectDescriptionProps {
    markdown: string;
}

const HEADING_CLASS = "mt-8 mb-3 text-xl font-semibold tracking-[-0.02em] text-foreground first:mt-0";

/**
 * Die Seite hat bereits h1 (Projektname) und h2 ("Über das Projekt"),
 * deshalb starten Überschriften aus der Beschreibung bei h3.
 */
const components: Components = {
    h1: ({ node: _node, ...props }) => <h3 className={HEADING_CLASS} {...props} />,
    h2: ({ node: _node, ...props }) => <h3 className={HEADING_CLASS} {...props} />,
    h3: ({ node: _node, ...props }) => <h4 className="mt-6 mb-2 text-lg font-semibold text-foreground" {...props} />,
    h4: ({ node: _node, ...props }) => <h4 className="mt-6 mb-2 text-lg font-semibold text-foreground" {...props} />,
    p: ({ node: _node, ...props }) => <p className="mb-4 last:mb-0" {...props} />,
    ul: ({ node: _node, ...props }) => <ul className="mb-4 list-disc space-y-1.5 pl-6 marker:text-muted-foreground" {...props} />,
    ol: ({ node: _node, ...props }) => <ol className="mb-4 list-decimal space-y-1.5 pl-6 marker:text-muted-foreground" {...props} />,
    a: ({ node: _node, ...props }) => (
        <a
            className="text-[hsl(var(--primary-ink))] underline underline-offset-4 hover:text-foreground"
            target="_blank"
            rel="noopener noreferrer"
            {...props}
        />
    ),
    strong: ({ node: _node, ...props }) => <strong className="font-semibold text-foreground" {...props} />,
    blockquote: ({ node: _node, ...props }) => (
        <blockquote className="mb-4 border-l-2 border-teal/60 pl-4 text-muted-foreground" {...props} />
    ),
    code: ({ node: _node, ...props }) => (
        <code className="rounded bg-[hsl(var(--case-strong))] px-1.5 py-0.5 font-mono text-[0.85em]" {...props} />
    ),
    pre: ({ node: _node, ...props }) => (
        <pre className="vitrine-plate mb-4 overflow-x-auto rounded-xl p-4 text-sm [&_code]:bg-transparent [&_code]:p-0" {...props} />
    ),
    hr: ({ node: _node, ...props }) => <hr className="my-8 border-border" {...props} />,
    table: ({ node: _node, ...props }) => (
        <div className="mb-4 overflow-x-auto">
            <table className="w-full border-collapse text-base" {...props} />
        </div>
    ),
    th: ({ node: _node, ...props }) => <th className="border-b border-border px-3 py-2 text-left font-semibold" {...props} />,
    td: ({ node: _node, ...props }) => <td className="border-b border-border/60 px-3 py-2" {...props} />,
    // Bilder gehören in die Screenshots, nicht in den Fließtext
    img: () => null,
};

/**
 * Rendert die Projektbeschreibung (Markdown) als Server Component —
 * react-markdown landet dadurch nicht im Client-Bundle. Roh-HTML wird
 * verworfen, unsichere URLs (z. B. javascript:) filtert react-markdown selbst.
 */
export default function ProjectDescription({ markdown }: ProjectDescriptionProps) {
    return (
        <div className="max-w-[68ch] text-lg leading-relaxed text-foreground/90">
            <Markdown remarkPlugins={[remarkGfm]} components={components} skipHtml>
                {markdown}
            </Markdown>
        </div>
    );
}
