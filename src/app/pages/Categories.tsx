import { Link } from "react-router-dom";  // ✅ Fixed: was "react-router"
import {
  Wallet, BookOpen, HeartPulse, Shield, Baby, Home,
  Briefcase, Landmark, Sprout, Users, Smartphone, PlusCircle,
} from "lucide-react";

export default function Categories() {
  const categories = [
    { id: "finance", title: "Financial Empowerment", icon: Wallet, desc: "Master your money and build a secure future.", bg: "bg-primary-container/30 text-primary" },
    { id: "education", title: "Education & Skills", icon: BookOpen, desc: "Lifelong learning for professional growth.", bg: "bg-tertiary-container/30 text-tertiary" },
    { id: "health", title: "Health & Nutrition", icon: HeartPulse, desc: "Nurturing yourself and your loved ones.", bg: "bg-error-container/40 text-error" },
    { id: "safety", title: "Safety & Legal Support", icon: Shield, desc: "Know your rights and stay protected.", special: true },
    { id: "mother", title: "Mother & Child Care", icon: Baby, desc: "Compassionate guidance for families.", bg: "bg-primary-container/30 text-primary" },
    { id: "housing", title: "Housing & Living", icon: Home, desc: "Building a safe place to call home.", bg: "bg-secondary-container text-on-secondary-container" },
    { id: "jobs", title: "Jobs & Employment", icon: Briefcase, desc: "Opportunities to grow your career.", bg: "bg-primary-container/30 text-primary" },
    { id: "savings", title: "Savings & Insurance", icon: Landmark, desc: "Protecting your hard-earned assets.", bg: "bg-tertiary-container/30 text-tertiary" },
    { id: "rural", title: "Rural & Farming", icon: Sprout, desc: "Sustainable practices for the land.", bg: "bg-tertiary/20 text-tertiary" },
    { id: "social", title: "Social Awareness", icon: Users, desc: "Connecting for a stronger community.", bg: "bg-secondary-fixed text-on-secondary-fixed-variant" },
    { id: "digital", title: "Digital Literacy", icon: Smartphone, desc: "Navigating the digital world safely.", bg: "bg-primary-container/30 text-primary" },
  ];

  return (
    <div className="bg-background text-on-background min-h-screen px-6 md:px-10 pt-24 pb-16 font-body">

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto mb-16">
        <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary leading-tight mb-6">
          Your Path to <br /> Empowerment
        </h1>
        <p className="text-on-surface-variant text-lg max-w-2xl">
          Explore curated categories designed to support every aspect of your
          journey — from financial growth to safety and community strength.
        </p>
      </div>

      {/* CATEGORY GRID */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat) => {
          const Icon = cat.icon;

          if (cat.special) {
            return (
              <Link key={cat.id} to={`/schemes?category=${cat.id}`}>
                <div className="bg-primary text-on-primary rounded-[2rem] p-8 shadow-xl hover:opacity-90 transition cursor-pointer flex flex-col justify-between min-h-[220px]">
                  <div className="bg-white/20 w-14 h-14 rounded-2xl flex items-center justify-center mb-6">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div>
                    <h3 className="font-headline text-xl font-bold mb-2">{cat.title}</h3>
                    <p className="text-sm opacity-90">{cat.desc}</p>
                  </div>
                </div>
              </Link>
            );
          }

          return (
            <Link key={cat.id} to={`/schemes?category=${cat.id}`}>
              <div className="bg-surface-container-low rounded-[2rem] p-8 border border-outline-variant/30 hover:bg-surface-container-high transition-all cursor-pointer flex flex-col justify-between min-h-[220px]">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${cat.bg}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-headline text-xl font-bold text-on-surface mb-2">{cat.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{cat.desc}</p>
                </div>
              </div>
            </Link>
          );
        })}

        {/* CTA CARD */}
        <div className="border-2 border-dashed border-outline-variant rounded-[2rem] p-8 flex flex-col items-center justify-center text-center min-h-[220px] bg-secondary-container/40">
          <PlusCircle className="h-10 w-10 text-primary mb-4" />
          <h3 className="font-headline text-lg font-bold">Need help?</h3>
          <p className="text-sm text-on-surface-variant mt-2">Request a new category or talk to a mentor.</p>
        </div>
      </div>

      {/* FEATURE SECTION */}
      <div className="max-w-7xl mx-auto mt-24 bg-surface-container-highest rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row">
        <div className="lg:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
            className="w-full h-[350px] lg:h-full object-cover"
          />
        </div>
        <div className="lg:w-1/2 p-10 lg:p-16">
          <span className="text-xs uppercase tracking-widest text-primary font-bold">Spotlight</span>
          <h2 className="font-headline text-3xl md:text-4xl font-bold mt-4 mb-6">
            Empowerment through collective knowledge
          </h2>
          <p className="text-on-surface-variant mb-8">
            "Arthika helps women understand money, schemes, and build a better
            future for their families with confidence."
          </p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center font-bold text-on-primary-container">
              SK
            </div>
            <div>
              <p className="font-semibold">Sarala K.</p>
              <p className="text-sm text-on-surface-variant">Community Member</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}