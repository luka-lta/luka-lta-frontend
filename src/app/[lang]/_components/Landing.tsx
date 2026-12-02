"use client"

import Header from "@/components/layout/Header";
import Hero from "./Hero";
import Services from "./Services";
import Projects from "./Projects";
import About from "./About";
import Timeline from "./Timeline";
import Skills from "./Skills";
import ContactForm from "./ContactForm";
import Footer from "@/components/layout/Footer";
import type { Project } from "@/lib/projects/schema";

interface LandingProps {
    initialProjects?: Project[]
}

export default function Landing({ initialProjects }: LandingProps) {
    return (
        <>
            <Header/>
            <main>
                <Hero/>
                <Services/>
                <Projects initialProjects={initialProjects}/>
                <About/>
                <Timeline/>
                <Skills/>
                <ContactForm/>
            </main>
            <Footer/>
        </>
    )
}
