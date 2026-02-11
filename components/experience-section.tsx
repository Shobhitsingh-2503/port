import { FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ExperienceSection() {
  const experiences = [
    {
      period: "Sept 2025 - Present",
      title: "Software Engineer",
      company: "GRYFL by Frogleap Technologies",
      description:
        "Collaborating cross-functionally with founders to extend and optimize existing features, refine business logic, and lead end-to-end development iterations for scalable support and partner dashboards.",
      icon: "/images/agency.png",
    },
    {
      period: "June 2025 - Sept 2025",
      title: "Software Engineer Intern",
      company: "GRYFL by Frogleap Technologies",
      description:
        "Built responsive internal admin and partner dashboards using Next.js (React). Implemented frontend-backend integrations using Supabase, PostgreSQL, and RESTful APIs, reducing repetitive code by 30%.",
      icon: "/images/company.png",
    },
    {
      period: "Dec 2022 - Jan 2023",
      title: "Web Developer Intern",
      company: "MTAB Technology",
      description:
        "Collaborated to architect React.js apps and integrate RESTful APIs. Integrated JWT-based authentication and refactored 10+ React components, reducing bundle size by 15%.",
      icon: "/images/busines.png",
    },
  ];

  return (
    <section className="bg-black py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div className="text-white pt-0 md:pt-12 md:sticky md:top-12 self-start">
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold mb-6 md:mb-8 leading-[1.3]">
              Take a look at my{" "}
              <span className="bg-[#6366F1] text-white px-3 py-1 inline-block">
                work experience
              </span>
            </h2>
            <p className="text-gray-400 mb-8 md:mb-10 leading-relaxed text-base md:text-lg">
              From internships to full-time roles, I've been building
              production-ready applications and contributing to impactful
              projects across different domains.
            </p>
            <a
              href="https://drive.google.com/file/d/1Bkqz-0io08qO67C_JIlaq7IUOzaZwp6m/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button className="bg-white text-black hover:bg-gray-50 rounded-lg py-5 px-8 md:py-[22px] md:px-[62px] text-base md:text-lg font-semibold h-auto w-full sm:w-auto sm:min-w-[240px] cursor-pointer">
                <FileText className="w-5 h-5" />
                See full resume
              </Button>
            </a>
          </div>

          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="bg-white border-4 border-black rounded-3xl min-h-[220px] md:min-h-[240px]"
              >
                <div className="flex items-center justify-between mb-4 md:mb-6 pt-6 md:pt-8 px-6 md:px-8">
                  <div className="text-base md:text-[22px] leading-tight md:leading-[34px] font-bold text-[#0B0B0B]">
                    {exp.period}
                  </div>
                  <div className="rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-2">
                    {exp.company}
                  </div>
                </div>

                <div className="border-t-[3px] border-black mb-4 md:mb-6"></div>

                <div className="px-6 md:px-8 pb-6 md:pb-8">
                  <h3 className="text-xl md:text-[28px] leading-tight md:leading-[40px] font-bold text-[#0B0B0B] mb-2 md:mb-3">
                    {exp.title}
                  </h3>
                  <p className="text-[#393939] text-base md:text-[20px] leading-relaxed md:leading-[32px]">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
