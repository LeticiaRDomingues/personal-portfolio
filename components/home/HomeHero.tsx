import AnimationCube from "@/components/home/AnimationCube"
import CTAButton from "@/components/CTAButton"



export default function HomeHero() {
    return (
        <section className="grid min-h-[calc(100svh-5rem)] grid-cols-1 gap-10 px-4 pt-16 pb-10 sm:px-6 sm:pt-20 lg:min-h-[calc(100svh+10rem)] md:grid-cols-2 md:px-10 md:pt-0 lg:px-16">
            <div className="flex flex-col justify-center">
                <div className="flex flex-col items-start gap-5 text-left">
        <p className="text-xs text-cyan-400 uppercase tracking-widest font-medium">
        Independent Digital Lab
        </p>

         <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-[0.95] text-zinc-100">
             Breaking ideas
                <br className="hidden sm:block" /> one experiment
                <br className="hidden sm:block" /> at a time.
        </h1>

        <p className="max-w-xl text-base sm:text-lg text-zinc-300 leading-relaxed font-mono">
             Exploring the intersection of technology, creativity and problem-solving through software, research and digital tools.
        </p>
        </div>

                <div className="my-8">
                    <div className="my-8 flex flex-wrap items-center gap-3">
    <CTAButton
        className="inline-flex items-center justify-center
        text-base sm:text-lg py-3 px-5 rounded-xl
        bg-cyan-600 text-zinc-100 font-medium
        hover:bg-cyan-500 hover:-translate-y-1
        transition-all duration-300"
        href="/projects"
        label="Explore Projects"
    />

    <CTAButton
        className="inline-flex items-center justify-center
        text-base sm:text-lg py-3 px-5 rounded-xl
        bg-transparent border border-zinc-700
        text-zinc-100 font-medium
        hover:bg-zinc-900 hover:border-cyan-500
        hover:-translate-y-1 transition-all duration-300"
        href="/tools"
        label="Discover Tools"
    />
</div>
                </div>
            </div>

            <div className="hidden md:flex justify-center items-center">
                <AnimationCube />
            </div>
        </section>
    )
}