export default function ContactHero() {
    return (
        <section className="flex flex-col items-start gap-5">

            <p className="text-xs font-medium uppercase tracking-widest text-cyan-400">
                Open to possibilities
            </p>

            <h1 className="text-4xl leading-tight text-zinc-100 sm:text-5xl xl:text-6xl">
                Let&apos;s start a
                <span className="block text-cyan-400">
                    conversation.
                </span>
            </h1>

            <p className="max-w-xl font-mono text-sm leading-relaxed text-zinc-400 sm:text-base">
                Have an idea, a question or something
                interesting to share? I&apos;d love to hear
                from you.
            </p>

        </section>
    );
}