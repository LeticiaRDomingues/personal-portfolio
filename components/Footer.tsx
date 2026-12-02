import Link from "next/link";
import Footlink from "./FootLink";
import { SiYoutube, SiGithub } from "react-icons/si";
import { ImLinkedin } from "react-icons/im";

const footerGroups = [
    {
        title: "Explore",
        links: [
            { label: "Projects", href: "/projects" },
            { label: "Lab", href: "/lab" },
            { label: "Tools", href: "/tools" },
            { label: "Journal", href: "/journal" }
        ]
    },
    {
        title: "Information",
        links: [
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" }
        ]
    },
    {
        title: "Legal",
        links: [
            { label: "Privacy Policy", href: "/privacy-policy" },
            { label: "Terms of Use", href: "/terms-of-use" }
        ]
    }
];

export default function Footer() {
    return (
        <footer className="border-t border-zinc-800 bg-zinc-950">

            <div className="w-full px-6 py-8 sm:px-8 lg:px-16">

                {/* Footer content */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">

                    {/* Brand and social links */}
                    <div className="flex flex-col items-start gap-3">

                        <Link
                            href="/"
                            className="text-2xl font-medium text-cyan-400"
                        >
                            LetzLab404.
                        </Link>

                        <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
                            An independent digital lab exploring
                            technology, creativity and problem-solving.
                        </p>

                        <div className="flex items-center gap-5 text-xl text-zinc-400">

                            <Footlink
                                href="https://www.youtube.com/@letzlab404"
                                ariaLabel="YouTube"
                                label={<SiYoutube />}
                            />

                            <Footlink
                                href="https://github.com/LeticiaRDomingues"
                                ariaLabel="GitHub"
                                label={<SiGithub />}
                            />

                            <Footlink
                                href="https://www.linkedin.com/in/leticiardomingues/"
                                ariaLabel="LinkedIn"
                                label={<ImLinkedin />}
                            />

                        </div>

                    </div>

                    {/* Navigation groups */}
                    {footerGroups.map((group) => (
                        <nav
                            key={group.title}
                            aria-label={`Footer ${group.title}`}
                            className="flex flex-col gap-3"
                        >

                            <h2 className="text-sm font-medium text-zinc-100">
                                {group.title}
                            </h2>

                            <ul className="flex flex-col gap-2">

                                {group.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-zinc-400 transition-colors hover:text-cyan-400"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}

                            </ul>

                        </nav>
                    ))}

                </div>

                {/* Footer bottom */}
                <div className="mt-6 flex flex-col gap-3 border-t border-zinc-800 pt-4 sm:flex-row sm:items-center sm:justify-between">

                    <p className="text-xs text-zinc-500">
                        © {new Date().getFullYear()} LetzLab404.
                        All rights reserved.
                    </p>

                    <div className="flex items-center gap-2">

                        <span
                            aria-hidden="true"
                            className="h-2 w-2 animate-pulse rounded-full bg-cyan-400"
                        />

                        <p className="font-mono text-xs text-zinc-400">
                            Currently building in public.
                        </p>

                    </div>

                </div>

            </div>

        </footer>
    );
}