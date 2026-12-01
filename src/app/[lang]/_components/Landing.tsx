"use client"

import Header from "@/components/layout/Header";
import Hero from "./Hero";
import About from "./About";
import Timeline from "./Timeline";
import Marquee from "./Marquee";
import ContactForm from "./ContactForm";
import Skills from "./Skills";
import Projects from "./Projects";
import Footer from "@/components/layout/Footer";
import Services from "./Services";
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
                <About/>
                <Projects initialProjects={initialProjects} />
                <Skills />
                <Services />
                <Timeline/>
                <Marquee/>
                <ContactForm/>
            </main>

            <Footer/>
        </>
    )
}
