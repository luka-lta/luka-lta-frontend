import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "@/lib/projects/api";
import type { Project } from "@/lib/projects/schema";

export function useProjects(initialData?: Project[]) {
    return useQuery({
        queryKey: ["projects"],
        queryFn: fetchProjects,
        initialData,
        staleTime: 60_000,
    });
}
