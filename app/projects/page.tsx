import { projects } from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";

export default function ProjectsPage() {
    return (
        <section className="mx-auto min-h-screen max-w-7xl px-4 py-16 sm:px-6 lg:px-16 lg:py-24">

            {/* Page header */}
            <header className="mb-12 flex flex-col items-start gap-5">

                <p className="text-xs font-medium uppercase tracking-widest text-cyan-400">
                    Selected Work
                </p>

                <h1 className="text-5xl text-zinc-100 sm:text-6xl lg:text-7xl">
                    Projects.
                </h1>

                <p className="max-w-2xl font-mono text-base leading-relaxed text-zinc-400">
                    From ideas to functional solutions. A collection
                    of software, experiments and digital experiences.
                </p>

            </header>

            {/* Projects grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                    />
                ))}
            </div>

        </section>
    );
}