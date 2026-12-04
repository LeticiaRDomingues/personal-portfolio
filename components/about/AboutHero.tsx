export default function AboutHero() {
    return (
        <section className="flex flex-col items-start gap-6 py-16 lg:py-24">

            <p className="text-xs font-medium uppercase tracking-widest text-cyan-400">
                Behind the experiments
            </p>

            <h1 className="max-w-4xl text-4xl leading-tight text-zinc-100 sm:text-5xl lg:text-7xl">
                Curiosity is where
                <span className="block text-cyan-400">
                    it all begins.
                </span>
            </h1>

            <p className="max-w-3xl font-mono text-base leading-relaxed text-zinc-400 sm:text-lg">
                LetzLab404 is an independent digital laboratory
                dedicated to exploring ideas, building useful tools
                and turning curiosity into meaningful digital
                experiences.
            </p>

        </section>
    );
}