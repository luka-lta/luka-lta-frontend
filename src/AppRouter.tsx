import {createBrowserRouter} from "react-router-dom";
import LandingPage from "@/pages/LandingPage.tsx";
import ErrorPage from "@/pages/ErrorPage.tsx";
import LinksPage from "@/pages/LinksPage.tsx";
import RedirectPage from "@/pages/RedirectPage.tsx";
import PrivacyPage from "@/pages/PrivacyPage.tsx";
import ImpressumPage from "@/pages/ImpressumPage.tsx";
import Project from "@/feature/project";

export const appRouter = createBrowserRouter([
    {
        id: 'root',
        path: '/',
        element: <LandingPage />,
        errorElement: <ErrorPage />
    },
    {
        path: '/links',
        element: <LinksPage/>,
    },
    {
        path: '/redirect/:clickTag',
        element: <RedirectPage />,
    },
    {
        path: '/privacy',
        element: <PrivacyPage />,
    },
    {
        path: '/impressum',
        element: <ImpressumPage />,
    },
    {
        path: '/project/:projectId',
        element: <Project />
    },
    {
        path: '*',
        element: <ErrorPage />
    }
])