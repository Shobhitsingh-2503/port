import { Linkedin, Mail, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center text-center space-y-6">
            {/* Name/Branding
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Shobhit Singh
              </h3>
              <p className="text-gray-400 text-sm md:text-base">
                Software Engineer
              </p>
            </div> */}
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://github.com/shobhitsingh-2503"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-[#6366F1] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/shobhitsingh25032003/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-[#2F81F7] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="mailto:shobhitsingh25032003@gmail.com"
                className="w-12 h-12 bg-[#FF6B7A] rounded-full flex items-center justify-center hover:opacity-80 transition-opacity"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
            </div>
            {/* Email */}
            <div className="text-gray-400 hover:text-white transition-colors text-sm md:text-base">
              Made with ❤️ by Shobhit Singh
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
