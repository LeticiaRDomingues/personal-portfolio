import type { Metadata } from "next";

import AboutHero from "@/components/about/AboutHero";
import AboutFounder from "@/components/about/AboutFounder";
import AboutFocus from "@/components/about/AboutFocus";
import AboutCTA from "@/components/about/AboutCTA";

export const metadata: Metadata = {
    title: "About | LetzLab404",
    description:
        "Discover the person and philosophy behind LetzLab404, an independent digital laboratory exploring technology, research and creativity."
};

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-16">

            <AboutHero />
            <AboutFounder />
            <AboutFocus />
            <AboutCTA />

        </div>
    );
}