import {
  PiggyBank,
  TrendingUp,
  Calculator,
  Shield,
  BookOpen,
  Lightbulb,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function FinancialLiteracy() {
  const topics = [
    {
      icon: PiggyBank,
      title: "Understanding Savings",
      description:
        "Learn how to keep what you earn safely and effectively.",
    },
    {
      icon: Calculator,
      title: "Managing Expenses",
      description:
        "Master budgeting and control your spending habits.",
    },
    {
      icon: TrendingUp,
      title: "Growing Your Money",
      description:
        "Simple ways to grow your wealth over time.",
    },
    {
      icon: Shield,
      title: "Emergency Planning",
      description:
        "Build a safety net for unexpected situations.",
    },
  ];

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* HERO */}
        <div className="text-center mb-20">
          <span className="text-primary uppercase tracking-widest text-xs font-label">
            Knowledge is Strength
          </span>

          <h1 className="font-headline text-5xl md:text-6xl font-bold mt-4 leading-tight">
            Empower Yourself Through <br />
            <span className="text-primary italic">
              Financial Knowledge
            </span>
          </h1>

          <p className="text-on-surface-variant mt-6 max-w-2xl mx-auto text-lg">
            Take control of your finances and build a secure future for yourself
            and your family.
          </p>
        </div>

        {/* TOPICS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {topics.map((topic, i) => {
            const Icon = topic.icon;
            return (
              <div
                key={i}
                className="bg-surface-container-low p-6 rounded-2xl hover:bg-surface-container transition cursor-pointer"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="text-primary w-6 h-6" />
                </div>

                <h3 className="font-headline text-xl font-bold mb-2">
                  {topic.title}
                </h3>
                <p className="text-sm text-on-surface-variant">
                  {topic.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* SAVINGS SECTION */}
        <div className="bg-surface-container-low rounded-3xl p-10 mb-16">
          <div className="flex items-center gap-3 mb-6">
            <PiggyBank className="text-primary" />
            <h2 className="font-headline text-3xl font-bold">
              Understanding Savings
            </h2>
          </div>

          <p className="text-on-surface-variant mb-8 max-w-3xl">
            Saving money is the foundation of financial independence. Even small
            amounts saved regularly can grow into something powerful over time.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface rounded-xl p-6">
              <h4 className="font-semibold mb-2">🎯 Set Goals</h4>
              <p className="text-sm text-on-surface-variant">
                Define what you're saving for.
              </p>
            </div>

            <div className="bg-surface rounded-xl p-6">
              <h4 className="font-semibold mb-2">📅 Be Consistent</h4>
              <p className="text-sm text-on-surface-variant">
                Save monthly, no matter how small.
              </p>
            </div>

            <div className="bg-surface rounded-xl p-6">
              <h4 className="font-semibold mb-2">🏦 Stay Safe</h4>
              <p className="text-sm text-on-surface-variant">
                Use banks or post office schemes.
              </p>
            </div>
          </div>

          {/* Tips */}
          <div className="mt-10 bg-primary/10 p-6 rounded-xl">
            <h4 className="flex items-center gap-2 font-semibold mb-3">
              <Lightbulb className="text-primary" />
              Tips for Women
            </h4>

            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>• Start with even ₹50/month</li>
              <li>• Join Self Help Groups (SHGs)</li>
              <li>• Open a savings account in your name</li>
              <li>• Use government schemes for benefits</li>
            </ul>
          </div>
        </div>

        {/* BUDGET SECTION */}
        <div className="bg-surface-container-highest rounded-3xl p-10 mb-16">
          <h2 className="font-headline text-3xl font-bold mb-6">
            Mastering Your Budget
          </h2>

          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-primary">50%</div>
              <p className="text-sm mt-2">Needs</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-secondary">30%</div>
              <p className="text-sm mt-2">Wants</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-tertiary">20%</div>
              <p className="text-sm mt-2">Savings</p>
            </div>
          </div>
        </div>

        {/* INVESTMENTS */}
        <div className="mb-20">
          <h2 className="font-headline text-3xl font-bold mb-8">
            Safe Ways to Grow
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h4 className="font-bold mb-2">Fixed Deposits</h4>
              <p className="text-sm text-on-surface-variant">
                Safe and guaranteed returns.
              </p>
            </div>

            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h4 className="font-bold mb-2">Post Office</h4>
              <p className="text-sm text-on-surface-variant">
                Government-backed savings schemes.
              </p>
            </div>

            <div className="bg-surface-container-low p-6 rounded-2xl">
              <h4 className="font-bold mb-2">SIP</h4>
              <p className="text-sm text-on-surface-variant">
                Small monthly investments.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-primary text-white rounded-3xl p-10">
          <Wallet className="mx-auto mb-4" size={40} />

          <h2 className="text-3xl font-bold mb-4">
            Ready to Take Action?
          </h2>

          <p className="mb-6">
            Explore government schemes to grow your financial future.
          </p>

          <Link to="/schemes">
            <button className="bg-white text-primary px-6 py-3 rounded-full font-semibold">
              Explore Schemes
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
