import type { Metadata } from "next";

import ContactHero from "@/components/contact/ContactHero";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
    title: "Contact | LetzLab404",
    description:
        "Get in touch with LetzLab404 for collaborations, project inquiries, feedback and suggestions."
};

export default function ContactPage() {
    return (
        <div className="mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col justify-center px-6 pb-12 pt-32 sm:px-8 lg:px-12">

            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">

                {/* Left column */}
                <div className="flex min-w-0 flex-col gap-8">

                    <ContactHero />

                    <div className="border-t border-zinc-800 pt-8">
                        <ContactInfo />
                    </div>

                </div>

                {/* Right column */}
                <div className="min-w-0">
                    <ContactForm />
                </div>

            </div>

        </div>
    );
}