import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Muhammed Emin Uyar ile iletişime geçin — proje işbirliği, soru sormak veya merhaba demek için.",
};

const socials = [
  {
    icon: Mail,
    label: "E-posta",
    value: "muhammedemin.uyar0@gmail.com",
    href: "mailto:muhammedemin.uyar0@gmail.com",
    desc: "Doğrudan e-posta",
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/muhammedeminuyar",
    href: "https://github.com/muhammedeminuyar",
    desc: "Açık kaynak projeler",
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/muhammed-emin-uyar",
    href: "https://www.linkedin.com/in/muhammed-emin-uyar-257779380/",
    desc: "Profesyonel profil",
  },
] as const;

export default function ContactPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-24 pb-32">

      {/* ── Header ─────────────────────────────────────────────── */}
      <AnimatedSection>
        <p className="text-[11px] font-mono text-[#6366f1] uppercase tracking-[0.2em] mb-3">
          Contact
        </p>
        <h1
          className="font-semibold tracking-tight text-white leading-[1.08] mb-4"
          style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
        >
          İletişime Geçin
        </h1>
        <p className="text-white/40 text-base sm:text-lg max-w-xl mb-16 leading-relaxed">
          Proje işbirliği, soru sormak ya da sadece merhaba demek için
          formu kullanabilir ya da doğrudan yazabilirsiniz.
        </p>
      </AnimatedSection>

      {/* ── Two-column layout ──────────────────────────────────── */}
      <div className="grid lg:grid-cols-5 gap-12">

        {/* Form — left / wider */}
        <AnimatedSection delay={0.08} className="lg:col-span-3">
          <div className="p-7 rounded-2xl border border-white/[0.07] bg-white/[0.025]">
            <p className="text-[11px] font-mono text-white/28 uppercase tracking-[0.18em] mb-6">
              Mesaj Gönder
            </p>
            <ContactForm />
          </div>
        </AnimatedSection>

        {/* Sidebar — right */}
        <AnimatedSection delay={0.15} className="lg:col-span-2 flex flex-col gap-5">

          {/* Social cards */}
          <div>
            <p className="text-[11px] font-mono text-white/22 uppercase tracking-[0.18em] mb-4">
              Diğer Kanallar
            </p>
            <div className="space-y-2.5">
              {socials.map(({ icon: Icon, label, value, href, desc }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-4 p-4 rounded-xl
                             border border-white/[0.06] bg-white/[0.02]
                             hover:border-[#6366f1]/25 hover:bg-[#6366f1]/[0.03]
                             transition-all duration-200"
                >
                  <div className="size-9 rounded-xl bg-[#6366f1]/10 border border-[#6366f1]/15 flex items-center justify-center shrink-0 group-hover:bg-[#6366f1]/18 transition-colors duration-200">
                    <Icon size={15} className="text-[#818cf8]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-mono text-white/22 uppercase tracking-[0.18em] mb-0.5">
                      {label}
                    </p>
                    <p className="text-[13px] text-white/60 group-hover:text-white/80 transition-colors truncate">
                      {value}
                    </p>
                    <p className="text-[11px] text-white/22 mt-0.5">{desc}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Availability note */}
          <div className="p-5 rounded-2xl border border-white/[0.06] bg-white/[0.015]">
            <div className="flex items-center gap-2 mb-2">
              <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono text-white/35 uppercase tracking-[0.15em]">
                Uygunluk
              </span>
            </div>
            <p className="text-[13px] text-white/45 leading-relaxed">
              Doktora öncesi proje işbirlikleri ve staj fırsatlarına açığım.
              Genellikle 24–48 saat içinde geri dönüş yaparım.
            </p>
          </div>

          {/* Location */}
          <div className="flex items-center gap-2 text-[12px] font-mono text-white/18 px-1">
            <MapPin size={11} />
            Ankara, Türkiye
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
