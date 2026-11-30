import {createBrowserRouter} from "react-router-dom";
import LandingPage from "@/pages/LandingPage.tsx";
import ErrorPage from "@/pages/ErrorPage.tsx";

// Unterseiten werden erst beim Aufruf geladen, damit die Startseite nur ihren eigenen Code lädt.
export const appRouter = createBrowserRouter([
    {
        id: 'root',
        path: '/',
        element: <LandingPage />,
        errorElement: <ErrorPage />
    },
    {
        path: '/links',
        lazy: async () => ({Component: (await import("@/pages/LinksPage")).default}),
    },
    {
        path: '/redirect/:clickTag',
        lazy: async () => ({Component: (await import("@/pages/RedirectPage")).default}),
    },
    {
        path: '/privacy',
        lazy: async () => ({Component: (await import("@/pages/PrivacyPage")).default}),
    },
    {
        path: '/impressum',
        lazy: async () => ({Component: (await import("@/pages/ImpressumPage")).default}),
    },
    {
        path: '/project/:projectId',
        lazy: async () => ({Component: (await import("@/feature/project")).default}),
    },
    {
        path: '*',
        element: <ErrorPage />
    }
])
