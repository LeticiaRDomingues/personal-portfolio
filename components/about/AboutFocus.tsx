import {
    LuCodeXml,
    LuSearch,
    LuPalette,
    LuFlaskConical
} from "react-icons/lu";

const focusAreas = [
    {
        title: "Development",
        description:
            "Building functional digital solutions.",
        icon: LuCodeXml
    },
    {
        title: "Research",
        description:
            "Exploring questions beyond the obvious.",
        icon: LuSearch
    },
    {
        title: "Creativity",
        description:
            "Combining aesthetics and functionality.",
        icon: LuPalette
    },
    {
        title: "Experimentation",
        description:
            "Testing ideas through practical projects.",
        icon: LuFlaskConical
    }
];

export default function AboutFocus() {
    return (
        <section className="border-t border-zinc-800 py-16">

            <h2 className="mb-8 text-3xl text-zinc-100 sm:text-4xl">
                What drives the lab.
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">

                {focusAreas.map((area) => {
                    const Icon = area.icon;

                    return (
                        <article
                            key={area.title}
                            className="group flex flex-col items-start gap-5 rounded-xl border border-zinc-800 bg-zinc-950 p-8 transition-all duration-300 hover:border-cyan-500/50"
                        >
                            <Icon
                                size={32}
                                strokeWidth={1.5}
                                className="text-cyan-400 transition-transform duration-300 group-hover:scale-110"
                            />

                            <h3 className="text-xl font-medium text-zinc-100">
                                {area.title}
                            </h3>

                            <p className="text-sm leading-relaxed text-zinc-400">
                                {area.description}
                            </p>

                        </article>
                    );
                })}

            </div>

        </section>
    );
}