import { Link } from "react-router-dom";
import {
  BookOpen,
  TrendingUp,
  PiggyBank,
  Shield,
  ArrowRight,
  Heart,
} from "lucide-react";

import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

export default function Home() {
  const features = [
    {
      icon: BookOpen,
      title: "Financial Literacy",
      desc: "Learn budgeting, saving, and smart money habits.",
      link: "/financial-literacy",
    },
    {
      icon: TrendingUp,
      title: "Government Schemes",
      desc: "Discover central schemes for women empowerment.",
      link: "/schemes?type=government",
    },
    {
      icon: PiggyBank,
      title: "Tamil Nadu Schemes",
      desc: "Explore schemes available in Tamil Nadu.",
      link: "/schemes?type=tamilnadu",
    },
    {
      icon: Shield,
      title: "Browse Categories",
      desc: "Find schemes by your needs and goals.",
      link: "/categories",
    },
  ];

  return (
    <div className="bg-background text-on-background min-h-screen">

      {/* HERO SECTION */}
      <section className="relative px-6 py-24 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* TEXT */}
          <div className="space-y-8">
            <div className="inline-block bg-primary-container/30 px-4 py-2 rounded-full text-primary text-sm font-semibold">
              Empowering Women
            </div>

            <h1 className="text-5xl md:text-6xl font-headline font-bold leading-tight">
              Build Your{" "}
              <span className="text-primary italic">
                Financial Future
              </span>
            </h1>

            <p className="text-lg text-on-surface-variant max-w-xl">
              Arthika helps rural women understand savings, manage money, and
              access government schemes designed for empowerment.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/financial-literacy">
                <Button className="bg-primary text-white px-8 py-6 text-lg">
                  Start Learning
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>

              <Link to="/categories">
                <Button
                  variant="outline"
                  className="border-primary text-primary px-8 py-6 text-lg"
                >
                  Explore Categories
                </Button>
              </Link>
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative">
            <div className="rounded-[2rem] overflow-hidden shadow-xl border border-outline-variant">
              <img
                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
                alt="Empowered woman"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES GRID */}
      <section className="px-6 py-20 max-w-7xl mx-auto">
        <h2 className="text-3xl font-headline font-bold mb-12 text-center">
          What You Can Do
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <Link key={i} to={f.link}>
                <Card className="h-full bg-surface-container-low hover:bg-surface-container-high transition rounded-2xl border border-outline-variant">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary-container/30 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="text-primary" />
                    </div>
                    <CardTitle>{f.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-on-surface-variant text-sm">
                      {f.desc}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* STATS */}
      <section className="bg-surface-container-low py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-primary">25+</div>
            <p className="text-on-surface-variant">Government Schemes</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary">10K+</div>
            <p className="text-on-surface-variant">Women Empowered</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary">100%</div>
            <p className="text-on-surface-variant">Free Learning</p>
          </div>
        </div>
      </section>

      {/* WHY SECTION */}
      <section className="px-6 py-20 max-w-4xl mx-auto">
        <div className="bg-primary text-white rounded-3xl p-10 shadow-xl">
          <h2 className="text-3xl font-headline mb-6 flex items-center gap-3">
            <Heart />
            Why Financial Literacy Matters
          </h2>

          <p className="mb-6">
            Understanding money helps you make better decisions, support your
            family, and build a secure future.
          </p>

          <ul className="space-y-3">
            <li>✔ Manage expenses and savings</li>
            <li>✔ Access government benefits</li>
            <li>✔ Plan for children’s future</li>
            <li>✔ Start your own business</li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20 px-6">
        <h2 className="text-3xl font-bold mb-4">
          Start Your Journey Today
        </h2>
        <p className="text-on-surface-variant mb-6">
          Take the first step towards financial independence
        </p>

        <Link to="/financial-literacy">
          <Button className="bg-primary text-white px-10 py-6 text-lg">
            Get Started
          </Button>
        </Link>
      </section>
    </div>
  );
}