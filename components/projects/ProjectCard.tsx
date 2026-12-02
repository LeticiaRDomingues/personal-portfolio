import Image from "next/image";
import type { Project } from "@/data/projects";
import Link from "next/link";

type ProjectCardProps = {
    project: Project;
};

export default function ProjectCard({
    project
}: ProjectCardProps) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition-all duration-300 hover:border-cyan-500/50">

            {/* Project image */}
            <div className="relative aspect-video overflow-hidden bg-zinc-900">
                {project.image ? (
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <span className="font-mono text-4xl text-cyan-400">
                            {"</>"}
                        </span>
                    </div>
                )}
            </div>

            {/* Project information */}
            <div className="flex flex-1 flex-col gap-4 p-6">

                <p className="text-xs font-medium uppercase tracking-widest text-cyan-400">
                    {project.category}
                </p>

                <h2 className="text-2xl font-medium text-zinc-100">
                    {project.title}
                </h2>

                <p className="text-sm leading-relaxed text-zinc-400">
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

                {/* Project links */}
<div className="mt-auto flex flex-wrap items-center gap-4 border-t border-zinc-800 pt-4">
    <Link
        href={`/projects/${project.slug}`}
        className="text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
    >
        View project →
    </Link>
</div>

            </div>
        </article>
    );
}