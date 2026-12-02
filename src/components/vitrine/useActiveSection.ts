import { useEffect, useState } from "react";

/**
 * Liefert den Index des Abschnitts, der gerade die Bildschirmmitte kreuzt,
 * oder null, wenn keiner der Abschnitte dort liegt.
 */
export function useActiveSection(sectionIds: readonly string[], isEnabled: boolean): number | null {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!isEnabled) return;

    const visible = new Map<string, boolean>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const index = sectionIds.findIndex((id) => visible.get(id));
        setActiveIndex(index === -1 ? null : index);
      },
      // Nur ein schmaler Streifen in der Bildschirmmitte zählt
      { rootMargin: "-45% 0px -45% 0px" },
    );

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [sectionIds, isEnabled]);

  return isEnabled ? activeIndex : null;
}
