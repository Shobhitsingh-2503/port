import Image from "next/image";

export function AboutSection() {
  return (
    <section className="container mx-auto px-4 py-16 md:py-32">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="flex justify-center">
          <div className="relative w-full max-w-lg aspect-square border-[4px] border-black rounded-full overflow-hidden bg-[#FF6B6B] shadow-[-8px_8px_0px_0px_rgba(0,0,0,1)]">
            <Image
              src="/images/about-me.svg"
              alt="About me illustration"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-6 md:space-y-8">
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Who's behind all this{" "}
              <span className="bg-[#2F81F7] text-white px-3 py-1 inline-block">
                great work?
              </span>
            </h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              A passionate software engineer from IIT Dhanbad with expertise in
              building modern web applications. I love turning complex problems
              into elegant solutions.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#6366F1] border-2 border-black rounded-[5px] flex-shrink-0 mt-1"></div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">
                  ~1 years of experience
                </h3>
                <p className="text-gray-600 text-sm md:text-base">
                  Currently working at GRYFL by Frogleap Technologies, building
                  scalable dashboards and optimizing business logic with modern
                  tech stack.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-5 h-5 bg-[#FF6B7A] border-2 border-black rounded-[5px] flex-shrink-0 mt-1"></div>
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">
                  Multiple production projects
                </h3>
                <p className="text-gray-600 text-sm md:text-base">
                  From decentralized email platforms to AI-powered financial
                  advisors, I've delivered end-to-end solutions using React,
                  Next.js, and blockchain technologies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
