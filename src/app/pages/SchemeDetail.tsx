import { useParams, Link } from 'react-router-dom';
import { schemes } from '../data/schemes';
import { ExternalLink, ArrowLeft, GraduationCap, Banknote, Heart } from 'lucide-react';

export default function SchemeDetails() {
  const { id } = useParams();
  const scheme = schemes.find((s) => s.id === id);

  if (!scheme) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdf8f5]">
        <p className="text-gray-600 text-lg">Scheme not found</p>
      </div>
    );
  }

  const getIcon = (category: string) => {
    switch (category) {
      case 'education':
        return <GraduationCap className="w-7 h-7" />;
      case 'loans':
        return <Banknote className="w-7 h-7" />;
      case 'healthcare':
        return <Heart className="w-7 h-7" />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf8f5] px-4 md:px-8 py-10">
      <div className="max-w-5xl mx-auto">

        {/* Back Button */}
        <Link
          to="/schemes"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-[#8a4d4e] mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Schemes
        </Link>

        {/* Header */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            {/* Left */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#ffe5e5] flex items-center justify-center text-[#8a4d4e]">
                {getIcon(scheme.category)}
              </div>

              <div>
                <h1 className="text-3xl font-bold text-[#1c1b1a] mb-2">
                  {scheme.name}
                </h1>

                <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500 uppercase">
                  {scheme.type === 'government'
                    ? 'Central Govt'
                    : 'Tamil Nadu'}
                </span>
              </div>
            </div>

            {/* External Link */}
            <a
              href={scheme.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#8a4d4e] to-[#d48c8c] text-white font-semibold hover:opacity-90"
            >
              Visit Official Site
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* ✅ FIXED HERE */}
          <p className="text-gray-600 mt-6 leading-relaxed text-[15px]">
            {scheme.description}
          </p>
        </div>

        {/* Benefits */}
        <div className="bg-white rounded-3xl p-6 mb-6 border border-gray-100">
          <h2 className="text-xl font-semibold mb-4">Key Benefits</h2>
          <ul className="space-y-3">
            {scheme.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-600">
                <span className="text-green-500 mt-1">✔</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        {/* Eligibility */}
        {scheme.eligibility && (
          <div className="bg-white rounded-3xl p-6 mb-6 border border-gray-100">
            <h2 className="text-xl font-semibold mb-4">Eligibility Criteria</h2>
            <ul className="space-y-3">
              {scheme.eligibility.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-600">
                  <span className="text-[#8a4d4e] mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Documents */}
        {scheme.documents && (
          <div className="bg-white rounded-3xl p-6 mb-6 border border-gray-100">
            <h2 className="text-xl font-semibold mb-4">Required Documents</h2>
            <ul className="space-y-3">
              {scheme.documents.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-600">
                  <span className="text-[#8a4d4e] mt-1">•</span>
                  {doc}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* CTA */}
        <div className="mt-10 rounded-[2rem] p-8 bg-gradient-to-r from-[#8a4d4e] to-[#d48c8c] text-white text-center">
          <h2 className="text-2xl font-bold mb-3">Need Guidance?</h2>
          <p className="mb-5">
            Get personalized help to apply for this scheme and others.
          </p>

          <button className="bg-white text-[#8a4d4e] px-6 py-3 rounded-full font-semibold">
            Talk to Sahana
          </button>
        </div>

      </div>
    </div>
  );
}
