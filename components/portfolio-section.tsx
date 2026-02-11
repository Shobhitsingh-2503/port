import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function PortfolioSection() {
  const projects = [
    {
      title: "DMail - Decentralized Email Service",
      description:
        "Engineered a decentralized email platform using Solidity smart contracts on Ethereum testnet. Features wallet-to-wallet encrypted communication with MetaMask authentication, replacing traditional logins. Built with React.js, Solidity, Ethers.js, and IPFS.",
      tag: "React.js, Solidity, Ethers.js, IPFS, Hardhat, MetaMask ",
      logo: "/images/studio-logo.svg",
      bgColor: "bg-[#6366F1]",
      illustration: "/images/studio-workspace.svg",
      github: "https://github.com/shobhitsingh-2503",
      live: "#",
    },
    {
      title: "CreditFlow Advisor - AI Financial Platform",
      description:
        "Developed a secure financial product recommendation platform using Next.js and TypeScript. Features personalized loan recommendations based on income and credit score, with a Gemini-powered AI assistant for real-time queries. Improved decision accuracy by 35%.",
      tag: "Next.js, TypeScript, PostgreSQL (Supabase), Google Gemini API ",
      logo: "/images/venture-logo.svg",
      bgColor: "bg-[#2F81F7]",
      illustration: "/images/venture-workspace.svg",
      github: "https://github.com/shobhitsingh-2503",
      live: "#",
    },
    {
      title: "DupAlert - Cloud Storage with IPFS",
      description:
        "Led a team of 5 at a hackathon to develop a cloud-based storage system with IPFS-powered duplication detection. Engineered Pinata API integration for content-based hashing, reducing Firebase storage costs by 35% and cutting redundant storage by 40%.",
      tag: "React.js, Firebase (Auth/Firestore), IPFS (Pinata API), JavaScript",
      logo: "/images/studio-logo.svg",
      bgColor: "bg-[#FFC224]",
      illustration: "/images/studio-workspace.svg",
      github: "https://github.com/shobhitsingh-2503",
      live: "#",
    },
  ];

  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Take a look at my cool
            <br />
            <span className="bg-[#FFC224] text-black px-3 py-1 inline-block">
              projects
            </span>
          </h2>
        </div>

        <div className="space-y-8 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group grid md:grid-cols-2 bg-white border-[3px] border-black rounded-[32px] overflow-hidden hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              <div className="p-6 md:p-12 flex flex-col justify-center bg-white">
                <h3 className="text-xl md:text-[28px] font-bold mb-4 leading-tight md:leading-[40px] text-[#0B0B0B]">
                  {project.title}
                </h3>
                <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-6 w-fit">
                  {project.tag}
                </span>

                <p className="text-base md:text-[18px] text-[#393939] mb-8 leading-relaxed md:leading-[30px] font-medium">
                  {project.description}
                </p>

                <a
                  href="#"
                  className="flex items-center gap-2 font-semibold text-[#0B0B0B] hover:gap-3 transition-all text-sm md:text-base"
                >
                  View Project
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div
                className={`${project.bgColor} relative overflow-hidden min-h-[250px] md:min-h-[500px]`}
              >
                <Image
                  src={project.illustration || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a
            href="https://github.com/shobhitsingh-2503"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-black text-white px-6 md:px-8 py-4 md:py-5 rounded-[12px] font-semibold hover:bg-gray-900 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto text-sm md:text-base cursor-pointer"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            Browse all projects
          </a>
        </div>
      </div>
    </section>
  );
}
