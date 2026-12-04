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
        <div className="mx-auto w-full max-w-[1440px] px-4 pb-12 pt-32 sm:px-6 lg:px-12">

            {/* Introduction */}
            <section className="pb-16">

                <AboutHero />

                <AboutFounder />

            </section>

            <AboutFocus />

            <AboutCTA />

        </div>
    );
}