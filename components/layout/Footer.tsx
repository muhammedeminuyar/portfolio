import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-[#2a2a2a] mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[#737373] text-sm font-mono">
          © {new Date().getFullYear()} Muhammed Emin Uyar
        </p>
        <div className="flex items-center gap-5">
          <Link
            href="https://github.com/muhammedeminuyar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#737373] hover:text-[#e5e5e5] transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon size={17} />
          </Link>
          <Link
            href="https://www.linkedin.com/in/muhammed-emin-uyar-257779380/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#737373] hover:text-[#e5e5e5] transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={17} />
          </Link>
          <Link
            href="mailto:muhammedemin.uyar0@gmail.com"
            className="text-[#737373] hover:text-[#e5e5e5] transition-colors"
            aria-label="E-posta"
          >
            <Mail size={17} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
