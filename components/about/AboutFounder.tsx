import Image from "next/image";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function AboutFounder() {
    return (
        <section className="grid items-center gap-8 border-t border-zinc-800 py-16 md:grid-cols-[minmax(0,448px)_minmax(0,1fr)] lg:gap-12">

            {/* Founder portrait */}
            <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                <Image
                    src="/about/founder.jpg"
                    alt="Founder of LetzLab404"
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 448px"
                    className="object-cover object-center"
                />
            </div>

            {/* Founder information */}
            <div className="flex flex-col items-start gap-5">

                <p className="text-xs font-medium uppercase tracking-widest text-cyan-400">
                    The person behind the lab
                </p>

                <h2 className="text-3xl text-zinc-100 sm:text-4xl lg:text-5xl">
                    Meet the founder.
                </h2>

                <h3 className="text-xl text-zinc-200">
                    Hi, I&apos;m Letícia.
                </h3>

                <p className="leading-relaxed text-zinc-400">
                    I&apos;m a software developer with a background
                    in Systems Analysis and Development,
                    driven by research, creativity and a passion
                    for understanding how things work.
                </p>

                <p className="leading-relaxed text-zinc-400">
                    LetzLab404 is where my interests come
                    together — a space to build, experiment
                    and share what I discover along the way.
                </p>

                <div className="mt-3 flex flex-wrap gap-5">

                    <a
                        href="https://github.com/LeticiaRDomingues"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-cyan-400 transition-colors hover:text-cyan-300"
                    >
                        <FaGithub size={18} />
                        GitHub ↗
                    </a>

                    <a
                        href="https://www.linkedin.com/in/leticiardomingues/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-cyan-400 transition-colors hover:text-cyan-300"
                    >
                        <FaLinkedin size={18} />
                        LinkedIn ↗
                    </a>

                </div>

            </div>

        </section>
    );
}