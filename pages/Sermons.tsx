
import React, { useState } from 'react';
import { Search, Filter, Play, Download, Headphones, Calendar, User } from 'lucide-react';
import { MOCK_SERMONS, TRANSLATIONS } from '../constants';
import { Language } from '../types';

const Sermons: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Grace', 'Prophecy', 'Healing', 'Worship', 'Evangelism'];

  const filteredSermons = MOCK_SERMONS.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.speaker.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">{t.sermons}</h1>
          <p className="text-slate-600">Explore our library of messages to grow your faith and knowledge of God.</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-md flex flex-col md:flex-row gap-4 items-center mb-12">
          <div className="relative flex-grow w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
            <input 
              type="text" 
              placeholder={t.search}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 rounded-xl border-transparent focus:bg-white focus:border-church-gold transition-all outline-none"
            />
          </div>
          <div className="flex items-center space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${
                  selectedCategory === cat ? 'bg-church-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Sermon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredSermons.map(sermon => (
            <div key={sermon.id} className="bg-white rounded-2xl overflow-hidden shadow-lg group hover:shadow-2xl transition-all border border-slate-100">
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={sermon.thumbnail} 
                  alt={sermon.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <button className="bg-white text-church-primary p-4 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <Play className="h-6 w-6 fill-current" />
                  </button>
                </div>
                <div className="absolute top-4 right-4 bg-church-gold text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full">
                  {sermon.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-church-primary transition-colors">
                  {sermon.title}
                </h3>
                <div className="flex items-center text-sm text-slate-500 mb-6 space-x-4">
                  <span className="flex items-center"><User className="h-4 w-4 mr-1" /> {sermon.speaker}</span>
                  <span className="flex items-center"><Calendar className="h-4 w-4 mr-1" /> {sermon.date}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button className="flex items-center justify-center p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-church-gold hover:text-white transition-colors">
                    <Headphones className="h-4 w-4" />
                  </button>
                  <button className="flex items-center justify-center p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-church-gold hover:text-white transition-colors">
                    <Play className="h-4 w-4" />
                  </button>
                  <button className="flex items-center justify-center p-2 rounded-lg bg-slate-50 text-slate-600 hover:bg-church-gold hover:text-white transition-colors">
                    <Download className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sermons;
