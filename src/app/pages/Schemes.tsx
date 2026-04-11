import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSchemes, useStates } from '../hooks/useSchemes';
import { ExternalLink, GraduationCap, Banknote, Heart, Filter, Loader } from 'lucide-react';

export default function Schemes() {
  const [searchParams] = useSearchParams();
  const [selectedType, setSelectedType] = useState<'all' | 'government' | 'tamilnadu'>('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchText, setSearchText] = useState('');

  const states = useStates();
  const categoryParam = searchParams.get('category') || undefined;

  const { schemes: filteredSchemes, total, loading, error } = useSchemes({
    category: selectedCategory !== 'all' ? selectedCategory : categoryParam,
    type: selectedType !== 'all'
      ? (selectedType === 'government' ? 'central' : 'state')
      : undefined,
    search: searchText || undefined,
    page_size: 50,
  });

  const getIcon = (category: string) => {
    if (category === 'education') return <GraduationCap className="w-6 h-6" />;
    if (category === 'loans') return <Banknote className="w-6 h-6" />;
    if (category === 'healthcare') return <Heart className="w-6 h-6" />;
    return <div className="w-6 h-6" />;
  };

  return (
    <div className="min-h-screen bg-[#fdf8f5] px-4 md:px-8 py-12">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-14">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1c1b1a] mb-4">
            Government Schemes for Women
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl">
            Discover financial support, education grants, and healthcare benefits tailored for you.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-10">
          <div className="flex items-center gap-2 mb-6">
            <Filter className="w-5 h-5 text-gray-500" />
            <h2 className="font-semibold">Filter Schemes</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {/* Search */}
            <div>
              <p className="text-xs uppercase text-gray-500 mb-2">Search</p>
              <input
                type="text"
                placeholder="Search schemes..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-[#8a4d4e]"
              />
            </div>

            {/* Type */}
            <div>
              <p className="text-xs uppercase text-gray-500 mb-2">Scheme Type</p>
              <div className="bg-gray-100 p-1 rounded-full flex w-fit">
                {(['all', 'government', 'tamilnadu'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition ${
                      selectedType === type
                        ? 'bg-white shadow text-black'
                        : 'text-gray-500 hover:text-[#8a4d4e]'
                    }`}
                  >
                    {type === 'all' ? 'All' : type === 'government' ? 'Central' : 'State'}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            <div>
              <p className="text-xs uppercase text-gray-500 mb-2">Category</p>
              <div className="bg-gray-100 p-1 rounded-full flex flex-wrap w-fit">
                {(['all', 'education', 'loans', 'healthcare', 'housing', 'jobs', 'finance', 'savings', 'social'] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                      selectedCategory === cat
                        ? 'bg-white shadow text-black'
                        : 'text-gray-500 hover:text-[#8a4d4e]'
                    }`}
                  >
                    {cat === 'all'
                      ? 'All'
                      : cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <p className="mt-4 text-sm text-gray-500">
            Showing <span className="text-[#8a4d4e] font-semibold">{total}</span> schemes
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader className="w-8 h-8 text-[#8a4d4e] animate-spin" />
            <span className="ml-3 text-gray-500">Loading schemes...</span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center mb-8">
            <p className="text-red-600">{error}</p>
            <p className="text-sm text-gray-500 mt-2">
              Make sure your backend is running at http://localhost:8000
            </p>
          </div>
        )}

        {/* Schemes Grid */}
        {!loading && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSchemes.map((scheme) => (
              <div
                key={scheme.id}
                className="bg-white rounded-3xl p-6 flex flex-col border-b-4 border-transparent hover:border-[#d48c8c] transition-all shadow-sm"
              >
                <div className="flex justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#ffe5e5] flex items-center justify-center text-[#8a4d4e]">
                    {getIcon(scheme.category)}
                  </div>

                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs px-3 py-1 rounded-full bg-gray-100 text-gray-500 uppercase">
                      {scheme.type === 'central' ? 'Central Govt' : scheme.state}
                    </span>
                    {scheme.status === 'active' && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                        Active
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2">{scheme.name}</h3>
                <p className="text-gray-500 text-sm mb-4">
                  {scheme.short_description}
                </p>

                <div className="space-y-2 mb-6 flex-grow">
                  {(scheme.benefits || []).slice(0, 2).map((b, i) => (
                    <div key={i} className="flex gap-2 text-sm text-gray-600">
                      <span className="text-green-500">&#10003;</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>

                {scheme.ministry && (
                  <p className="text-xs text-gray-400 mb-3 italic">
                    {scheme.ministry}
                  </p>
                )}

                <div className="flex gap-2">
                  <Link to={`/scheme/${scheme.id}`} className="flex-1">
                    <button className="w-full bg-gradient-to-r from-[#8a4d4e] to-[#d48c8c] text-white py-3 rounded-full font-semibold hover:opacity-90">
                      View Details
                    </button>
                  </Link>

                  {scheme.source_url && (
                    <a
                      href={scheme.source_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-full bg-gray-100 hover:bg-[#ffe5e5]"
                    >
                      <ExternalLink className="w-5 h-5 text-[#8a4d4e]" />
                    </a>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && filteredSchemes.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">
              No schemes found for your filters.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedType('all');
                setSearchText('');
              }}
              className="mt-4 text-[#8a4d4e] underline text-sm"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* CTA */}
        <div className="mt-20 rounded-[2.5rem] p-10 bg-gradient-to-r from-[#8a4d4e] to-[#d48c8c] text-white">
          <h2 className="text-3xl font-bold mb-4">Need Help Choosing?</h2>
          <p className="mb-6 max-w-xl">
            Our digital mentor Sakhi can help you find the best schemes for your needs.
          </p>
          <Link to="/sakhi">
            <button className="bg-white text-[#8a4d4e] px-6 py-3 rounded-full font-semibold hover:opacity-90">
              Talk to Sakhi
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}