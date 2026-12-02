import Link from "next/link";

export default function AboutCTA() {
    return (
        <section className="flex flex-col items-start gap-6 border-t border-zinc-800 py-16 lg:py-24">

            <h2 className="text-3xl text-zinc-100 sm:text-4xl lg:text-5xl">
                Always experimenting.
            </h2>

            <p className="max-w-2xl leading-relaxed text-zinc-400">
                This laboratory is an evolving collection
                of ideas, experiments, research and
                digital products.
            </p>

            <Link
                href="/lab"
                className="rounded-xl bg-cyan-600 px-6 py-3 text-zinc-100 transition-colors hover:bg-cyan-500"
            >
                Explore the lab →
            </Link>

        </section>
    );
}