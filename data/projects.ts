export type Category = "Physics Simulation" | "Web" | "AI" | "Python";

export interface Project {
  id: string;
  slug?: string; // /projects/[slug] sayfası varsa bağlantı verilir
  title: string;
  description: string;
  category: Category;
  tech: string[];
  github?: string;
  demo?: string;
  gradient: readonly [string, string]; // görsel placeholder renk çifti
  featured: boolean;
  year: number;
  status: "completed" | "in-progress";
}

export const CATEGORIES = [
  { id: "all", label: "Tümü" },
  { id: "Physics Simulation", label: "Physics Sim" },
  { id: "Web", label: "Web" },
  { id: "AI", label: "AI / ML" },
  { id: "Python", label: "Python" },
] as const;

export type FilterId = (typeof CATEGORIES)[number]["id"];

// Yeni proje eklemek için bu diziye bir nesne ekleyin.
export const projects: Project[] = [
  {
    id: "quantum-oscillator",
    slug: "quantum-sim",
    title: "Kuantum Harmonik Osilatör Simülasyonu",
    description:
      "Dalga fonksiyonlarını Hermite polinomları ile hesaplayan, enerji özdeğerlerini ve olasılık yoğunluğunu görselleştiren Python simülasyonu.",
    category: "Physics Simulation",
    tech: ["Python", "NumPy", "SciPy", "Matplotlib"],
    github: "https://github.com/muhammedeminuyar",
    gradient: ["#6366f1", "#8b5cf6"],
    featured: true,
    year: 2025,
    status: "completed",
  },
  {
    id: "particle-tracker",
    slug: "particle-tracker",
    title: "Yüklü Parçacık Yörünge Simülatörü",
    description:
      "Lorentz kuvveti altında yüklü parçacıkların 3D yörüngelerini Runge-Kutta 4 yöntemiyle simüle eden ve interaktif görselleştirme sunan araç.",
    category: "Physics Simulation",
    tech: ["Python", "SciPy", "Plotly", "NumPy"],
    github: "https://github.com/muhammedeminuyar",
    gradient: ["#0ea5e9", "#6366f1"],
    featured: true,
    year: 2025,
    status: "completed",
  },
  {
    id: "portfolio-site",
    title: "Kişisel Portfolio Sitesi",
    description:
      "Next.js, TypeScript ve Tailwind CSS ile tasarlanmış minimalist kişisel web sitesi. MDX tabanlı blog ve proje sayfaları, Framer Motion animasyonları.",
    category: "Web",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "MDX"],
    github: "https://github.com/muhammedeminuyar",
    demo: "https://portfolio-nu-amber-r5qsnaw7eh.vercel.app",
    gradient: ["#10b981", "#0ea5e9"],
    featured: true,
    year: 2026,
    status: "completed",
  },
  {
    id: "ml-physics-classifier",
    title: "Parçacık Çarpışma Sınıflandırması",
    description:
      "Yüksek enerjili parçacık fiziği çarpışma verilerini PyTorch ve scikit-learn modelleriyle ikili sınıflandıran makine öğrenmesi araştırma projesi.",
    category: "AI",
    tech: ["Python", "PyTorch", "Scikit-learn", "Pandas", "NumPy"],
    github: "https://github.com/muhammedeminuyar",
    gradient: ["#f59e0b", "#ef4444"],
    featured: false,
    year: 2025,
    status: "in-progress",
  },
  {
    id: "ode-solver-lib",
    title: "ODE Çözücü Kütüphanesi",
    description:
      "Euler, Runge-Kutta 4 ve adaptif adım boyutu algoritmalarını içeren, adi diferansiyel denklemleri çözen Python paketi.",
    category: "Python",
    tech: ["Python", "NumPy", "Pytest"],
    github: "https://github.com/muhammedeminuyar",
    gradient: ["#8b5cf6", "#ec4899"],
    featured: false,
    year: 2025,
    status: "completed",
  },
  {
    id: "heat-diffusion-sim",
    title: "2D Isı Difüzyon Simülasyonu",
    description:
      "Sonlu farklar yöntemiyle iki boyutlu ısı denklemini çözen, farklı sınır koşulları altında gerçek zamanlı animasyonlu görselleştirme sunan simülasyon.",
    category: "Physics Simulation",
    tech: ["Python", "NumPy", "Matplotlib"],
    github: "https://github.com/muhammedeminuyar",
    gradient: ["#f97316", "#ef4444"],
    featured: false,
    year: 2024,
    status: "completed",
  },
];
