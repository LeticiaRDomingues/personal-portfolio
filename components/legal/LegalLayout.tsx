import Link from "next/link";
import type { ReactNode } from "react";
import { LuArrowLeft } from "react-icons/lu";

type LegalSection = {
    id: string;
    title: string;
    content: ReactNode;
};

type LegalLayoutProps = {
    title: string;
    category: string;
    description: string;
    lastUpdated: string;
    sections: LegalSection[];
};

export default function LegalLayout({
    title,
    category,
    description,
    lastUpdated,
    sections
}: LegalLayoutProps) {
    return (
        <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8 lg:px-16 lg:py-20">

            {/* Back navigation */}
            <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-cyan-400"
            >
                <LuArrowLeft size={16} />
                Back to home
            </Link>

            {/* Page header */}
            <header className="flex flex-col gap-5 border-b border-zinc-800 py-10">

                <p className="text-xs font-medium uppercase tracking-widest text-cyan-400">
                    Legal / {category}
                </p>

                <h1 className="text-4xl text-zinc-100 sm:text-5xl lg:text-6xl">
                    {title}
                </h1>

                <p className="font-mono text-xs text-zinc-500">
                    Last updated: {lastUpdated}
                </p>

                <p className="max-w-2xl leading-relaxed text-zinc-400">
                    {description}
                </p>

            </header>

            {/* Legal content */}
            <div className="grid items-start gap-10 py-12 lg:grid-cols-[220px_minmax(0,1fr)]">

                {/* Table of contents */}
                <aside className="lg:sticky lg:top-24">

                    <nav aria-label="Table of contents">

                        <p className="mb-5 text-xs font-medium uppercase tracking-widest text-zinc-500">
                            On this page
                        </p>

                        <ul className="flex flex-col gap-3">

                            {sections.map((section) => (
                                <li key={section.id}>
                                    <a
                                        href={`#${section.id}`}
                                        className="text-sm text-zinc-400 transition-colors hover:text-cyan-400"
                                    >
                                        {section.title}
                                    </a>
                                </li>
                            ))}

                        </ul>

                    </nav>

                </aside>

                {/* Document sections */}
                <article className="flex flex-col gap-10">

                    {sections.map((section, index) => (
                        <section
                            key={section.id}
                            id={section.id}
                            className="scroll-mt-28 border-b border-zinc-800 pb-10 last:border-0"
                        >

                            <h2 className="mb-5 text-2xl text-zinc-100">

                                <span className="mr-3 font-mono text-sm text-cyan-400">
                                    {String(index + 1).padStart(2, "0")}.
                                </span>

                                {section.title}

                            </h2>

                            <div className="flex flex-col gap-4 text-sm leading-7 text-zinc-400">
                                {section.content}
                            </div>

                        </section>
                    ))}

                </article>

            </div>

        </div>
    );
}