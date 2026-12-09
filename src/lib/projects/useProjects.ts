import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "@/lib/projects/api";
import type { Project } from "@/lib/projects/schema";
import { useLocale } from "@/i18n/useLocale";

export function useProjects(initialData?: Project[]) {
    const locale = useLocale();

    return useQuery({
        queryKey: ["projects", locale],
        queryFn: () => fetchProjects(locale),
        initialData,
        staleTime: 60_000,
    });
}
