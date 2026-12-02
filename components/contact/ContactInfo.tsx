import {
    LuBriefcase,
    LuLightbulb,
    LuMessageSquare,
    LuShield
} from "react-icons/lu";

import { SiGithub, SiYoutube } from "react-icons/si";
import { ImLinkedin } from "react-icons/im";

const contactTopics = [
    {
        title: "Work & Collaboration",
        description:
            "Projects, partnerships and professional opportunities.",
        icon: LuBriefcase
    },
    {
        title: "Ideas & Suggestions",
        description:
            "New tools, experiments and interesting problems.",
        icon: LuLightbulb
    },
    {
        title: "Feedback & Support",
        description:
            "Questions, feedback and technical issues.",
        icon: LuMessageSquare
    },
    {
        title: "Privacy & Legal",
        description:
            "Data protection and legal inquiries.",
        icon: LuShield
    }
];

const socialLinks = [
    {
        name: "GitHub",
        href: "https://github.com/LeticiaRDomingues",
        icon: SiGithub
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/in/leticiardomingues/",
        icon: ImLinkedin
    },
    {
        name: "YouTube",
        href: "https://www.youtube.com/@letzlab404",
        icon: SiYoutube
    }
];

export default function ContactInfo() {
    return (
        <section className="flex flex-col gap-6">

            <h2 className="text-2xl text-zinc-100">
                Get in touch.
            </h2>

            <div className="flex flex-col gap-5">

                {contactTopics.map((topic) => {
                    const Icon = topic.icon;

                    return (
                        <div
                            key={topic.title}
                            className="flex items-start gap-4"
                        >

                            <div className="flex shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 p-3">

                                <Icon
                                    size={22}
                                    className="text-cyan-400"
                                />

                            </div>

                            <div className="flex flex-col gap-1">

                                <h3 className="font-medium text-zinc-100">
                                    {topic.title}
                                </h3>

                                <p className="text-sm leading-relaxed text-zinc-400">
                                    {topic.description}
                                </p>

                            </div>

                        </div>
                    );
                })}

            </div>

            {/* Social links */}
            <div className="flex flex-col gap-4 border-t border-zinc-800 pt-5">

                <p className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                    Find me elsewhere
                </p>

                <div className="flex items-center gap-5">

                    {socialLinks.map((social) => {
                        const Icon = social.icon;

                        return (
                            <a
                                key={social.name}
                                href={social.href}
                                aria-label={social.name}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-zinc-400 transition-colors hover:text-cyan-400"
                            >
                                <Icon size={22} />
                            </a>
                        );
                    })}

                </div>

            </div>

        </section>
    );
}