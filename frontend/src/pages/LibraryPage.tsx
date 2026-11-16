import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Search, 
  Filter, 
  Tag, 
  CheckCircle, 
  AlertTriangle, 
  X,
  ArrowRight,
  Eye,
  Sprout
} from 'lucide-react';
import { initKnowledgeBase, getAllConditionsSync, getSupportedCrops, getCategories } from '../services/knowledgeBase';
import { ConditionDetail } from '../types';
import { ManagementTabs } from '../components/results/ManagementTabs';

export const LibraryPage: React.FC = () => {
  const [conditions, setConditions] = useState<ConditionDetail[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCondition, setSelectedCondition] = useState<ConditionDetail | null>(null);

  useEffect(() => {
    initKnowledgeBase().then((data) => {
      setConditions(data);
    });
  }, []);

  const crops = ['All', ...getSupportedCrops()];
  const categories = getCategories();

  const filteredConditions = conditions.filter((c) => {
    const matchesCrop = selectedCrop === 'All' || c.crop.toLowerCase() === selectedCrop.toLowerCase();
    const matchesCategory = selectedCategory === 'All' || c.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      searchQuery.trim() === '' ||
      c.condition_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.scientific_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.symptoms.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCrop && matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Page Title */}
      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-forest-700 font-bold text-xs uppercase tracking-wider">
          <BookOpen className="w-4 h-4" />
          <span>Scientific Plant Pathology Database</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
          Crop Health & Disease Library
        </h1>
        <p className="text-sm text-gray-500 max-w-3xl">
          Detailed diagnostic sheets, biological control options, cultural practices, and verified scientific references for all 17 supported plant conditions.
        </p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-forest-100 shadow-soft space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by disease name, pathogen, symptom (e.g. rust, blight, halo, spider mite)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-gray-50/70 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 focus:bg-white transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          {/* Crop Filters */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-1">Crop:</span>
            {crops.map((crop) => (
              <button
                key={crop}
                onClick={() => setSelectedCrop(crop)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedCrop === crop
                    ? 'bg-forest-700 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {crop}
              </button>
            ))}
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-1">Type:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-forest-800 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-gray-500 font-medium px-2">
        <span>Showing {filteredConditions.length} of {conditions.length} conditions</span>
        {selectedCrop !== 'All' && <span>Filtered by: {selectedCrop}</span>}
      </div>

      {/* Condition Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredConditions.map((cond) => {
          const isHealthy = cond.is_healthy;
          return (
            <div
              key={cond.id}
              className="bg-white rounded-3xl p-6 border border-forest-100 shadow-soft hover:shadow-card transition-all flex flex-col justify-between space-y-4 group hover:-translate-y-1"
            >
              <div className="space-y-3">
                {/* Header badges */}
                <div className="flex items-center justify-between">
                  <span className="bg-forest-100 text-forest-800 text-xs font-extrabold px-2.5 py-0.5 rounded-full border border-forest-200">
                    {cond.crop}
                  </span>
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded-full border flex items-center space-x-1 ${
                      isHealthy
                        ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                        : 'bg-rose-50 text-rose-800 border-rose-200'
                    }`}
                  >
                    {isHealthy ? <CheckCircle className="w-3 h-3 text-emerald-600" /> : <AlertTriangle className="w-3 h-3 text-rose-600" />}
                    <span>{cond.category}</span>
                  </span>
                </div>

                {/* Condition Title */}
                <div>
                  <h3 className="font-extrabold text-lg text-gray-900 group-hover:text-forest-800 transition-colors">
                    {cond.condition_name}
                  </h3>
                  <p className="text-xs text-gray-400 italic">
                    {cond.scientific_name}
                  </p>
                </div>

                <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                  {cond.description}
                </p>

                {/* Quick Symptoms Preview */}
                <div className="space-y-1 pt-1 border-t border-gray-100">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Key Symptom</span>
                  <p className="text-xs text-gray-700 line-clamp-2">
                    • {cond.symptoms[0]}
                  </p>
                </div>
              </div>

              {/* View Button */}
              <button
                onClick={() => setSelectedCondition(cond)}
                className="w-full mt-2 py-2.5 rounded-xl bg-forest-50 hover:bg-forest-100 text-forest-800 font-bold text-xs flex items-center justify-center space-x-2 border border-forest-200/80 transition"
              >
                <span>View Full Care Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      {/* DETAIL MODAL DRAWER */}
      {selectedCondition && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-100 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <span className="text-xs font-bold text-forest-700 bg-forest-50 px-2.5 py-0.5 rounded-md border border-forest-200">
                  {selectedCondition.crop}
                </span>
                <h2 className="text-2xl font-extrabold text-gray-900 mt-1">
                  {selectedCondition.condition_name}
                </h2>
                <p className="text-xs text-gray-400 italic">{selectedCondition.scientific_name}</p>
              </div>

              <button
                onClick={() => setSelectedCondition(null)}
                className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ManagementTabs condition={selectedCondition} />
          </div>
        </div>
      )}
    </div>
  );
};
