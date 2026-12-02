import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";

type ProjectPageProps = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return projects.map((project) => ({
        slug: project.slug
    }));
}

export default async function ProjectPage({
    params
}: ProjectPageProps) {

    const { slug } = await params;

    const project = projects.find(
        (item) => item.slug === slug
    );

    if (!project) {
        notFound();
    }

    return (
        <article className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-16 lg:py-24">

            {/* Back navigation */}
            <Link
                href="/projects"
                className="text-sm text-zinc-400 transition-colors hover:text-cyan-400"
            >
                ← Back to projects
            </Link>

            {/* Project header */}
            <header className="my-10 flex flex-col items-start gap-5">

                <p className="text-xs font-medium uppercase tracking-widest text-cyan-400">
                    {project.category} / {String(project.id).padStart(3, "0")}
                </p>

                <h1 className="text-5xl text-zinc-100 sm:text-6xl lg:text-7xl">
                    {project.title}
                </h1>

                <p className="max-w-2xl font-mono text-base leading-relaxed text-zinc-400 sm:text-lg">
                    {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                        <span
                            key={technology}
                            className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-300"
                        >
                            {technology}
                        </span>
                    ))}
                </div>

                {/* External links */}
                <div className="mt-3 flex flex-wrap gap-3">

                    {project.demo && (
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl bg-cyan-600 px-5 py-3 text-zinc-100 transition-colors hover:bg-cyan-500"
                        >
                            Live demo ↗
                        </a>
                    )}

                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl border border-zinc-700 px-5 py-3 text-zinc-100 transition-colors hover:border-cyan-500"
                        >
                            Source code ↗
                        </a>
                    )}

                </div>

            </header>

            {/* Main screenshot */}
            {project.image && (
                <div className="relative my-12 aspect-video overflow-hidden rounded-xl border border-zinc-800">
                    <Image
                        src={project.image}
                        alt={`${project.title} interface`}
                        fill
                        sizes="(max-width: 768px) 100vw, 1152px"
                        className="object-contain"
                    />
                </div>
            )}

            {/* Project details */}
            <div className="my-12 grid grid-cols-1 gap-6 border-y border-zinc-800 py-8 sm:grid-cols-3">

                <div>
                    <p className="mb-2 text-xs uppercase tracking-widest text-zinc-500">
                        Type
                    </p>
                    <p className="text-zinc-200">
                        {project.category}
                    </p>
                </div>

                {project.role && (
                    <div>
                        <p className="mb-2 text-xs uppercase tracking-widest text-zinc-500">
                            Role
                        </p>
                        <p className="text-zinc-200">
                            {project.role}
                        </p>
                    </div>
                )}

                {project.status && (
                    <div>
                        <p className="mb-2 text-xs uppercase tracking-widest text-zinc-500">
                            Status
                        </p>
                        <p className="text-zinc-200">
                            {project.status}
                        </p>
                    </div>
                )}

            </div>

            {/* Case study content */}
            <div className="flex flex-col gap-12">

                {project.overview && (
                    <section>
                        <h2 className="mb-4 text-3xl text-zinc-100">
                            Overview
                        </h2>
                        <p className="max-w-3xl leading-relaxed text-zinc-400">
                            {project.overview}
                        </p>
                    </section>
                )}

                {project.problem && (
                    <section>
                        <h2 className="mb-4 text-3xl text-zinc-100">
                            The problem
                        </h2>
                        <p className="max-w-3xl leading-relaxed text-zinc-400">
                            {project.problem}
                        </p>
                    </section>
                )}

                {project.solution && (
                    <section>
                        <h2 className="mb-4 text-3xl text-zinc-100">
                            The solution
                        </h2>
                        <p className="max-w-3xl leading-relaxed text-zinc-400">
                            {project.solution}
                        </p>
                    </section>
                )}

                {project.features && (
                    <section>
                        <h2 className="mb-6 text-3xl text-zinc-100">
                            Key features
                        </h2>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {project.features.map((feature) => (
                                <div
                                    key={feature}
                                    className="rounded-xl border border-zinc-800 bg-zinc-950 p-5"
                                >
                                    <span className="mr-3 text-cyan-400">
                                        ✓
                                    </span>
                                    <span className="text-zinc-300">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

            </div>

        </article>
    );
}