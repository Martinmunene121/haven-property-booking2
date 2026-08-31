import React from 'react';
import { useApp } from '../context/AppContext.tsx';
import { TOWNS } from '../data/mockData.ts';
import { TownId } from '../types.ts';
import { MapPin, Sparkles, Home } from 'lucide-react';

export const TownFilter: React.FC = () => {
  const { selectedTownFilter, setSelectedTownFilter } = useApp();

  return (
    <section className="py-8 bg-stone-900 border-b border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Curated Destinations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
              Featured Stays Across 5 Premier Towns
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-400 max-w-md mt-2 md:mt-0">
            Select a town to filter verified luxury chalets, oceanfront villas, architectural lofts, and historic southern manors.
          </p>
        </div>

        {/* 5 Towns Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {/* "All Destinations" Card */}
          <button
            id="filter-town-all"
            onClick={() => setSelectedTownFilter('all')}
            className={`relative rounded-xl overflow-hidden text-left p-3.5 flex flex-col justify-between transition-all duration-300 group cursor-pointer border ${
              selectedTownFilter === 'all'
                ? 'border-amber-400 ring-2 ring-amber-400/40 bg-gradient-to-br from-stone-800 to-amber-950/60 shadow-lg'
                : 'border-stone-800 bg-stone-800/60 hover:border-stone-600 hover:bg-stone-800'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                selectedTownFilter === 'all' ? 'bg-amber-500 text-stone-950' : 'bg-stone-700 text-stone-300'
              }`}>
                <Home className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-stone-700/80 text-stone-300">
                27 Stays
              </span>
            </div>
            <div>
              <span className="block text-sm font-bold text-white group-hover:text-amber-300 transition-colors">
                All 5 Towns
              </span>
              <span className="block text-[11px] text-stone-400 mt-0.5">
                Every destination
              </span>
            </div>
          </button>

          {/* Individual Town Cards */}
          {TOWNS.map((town) => {
            const isSelected = selectedTownFilter === town.id;
            return (
              <button
                key={town.id}
                id={`filter-town-${town.id}`}
                onClick={() => setSelectedTownFilter(town.id)}
                className={`relative rounded-xl overflow-hidden text-left h-28 flex flex-col justify-end p-3 transition-all duration-300 group cursor-pointer border ${
                  isSelected
                    ? 'border-amber-400 ring-2 ring-amber-400/50 shadow-xl scale-[1.02]'
                    : 'border-stone-800 hover:border-stone-600 hover:scale-[1.01]'
                }`}
              >
                {/* Background Image with Overlay */}
                <img
                  src={town.coverImage}
                  alt={town.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 transition-opacity ${
                  isSelected ? 'bg-gradient-to-t from-stone-950 via-stone-950/70 to-transparent' : 'bg-gradient-to-t from-stone-950/90 via-stone-950/60 to-black/20 group-hover:opacity-80'
                }`} />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-xs font-bold text-white tracking-wide group-hover:text-amber-300 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-400 shrink-0" />
                      {town.name}
                    </span>
                    <span className="text-[10px] font-mono bg-black/60 text-amber-300 px-1.5 py-0.2 rounded border border-amber-500/30">
                      ${town.averagePrice}/n
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-stone-300">
                    <span className="truncate">{town.state}</span>
                    <span className="font-semibold text-amber-400/90">{town.propertyCount} properties</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
