
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Music, Heart, ArrowRight, Play } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS, MOCK_EVENTS } from '../constants';
import { getDailyDevotional } from '../geminiService';

const Home: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [devotional, setDevotional] = useState<string | null>(null);
  const [isLoadingDevo, setIsLoadingDevo] = useState(true);

  useEffect(() => {
    const fetchDevo = async () => {
      setIsLoadingDevo(true);
      const content = await getDailyDevotional(lang);
      setDevotional(content || '');
      setIsLoadingDevo(false);
    };
    fetchDevo();
  }, [lang]);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/church-hero/1920/1080" 
            alt="Church Hero" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in brand-font tracking-tight">
            {t.welcome}
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            {t.tagline}
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link to="/about" className="bg-church-gold hover:bg-yellow-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg">
              {t.joinUs}
            </Link>
            <Link to="/live" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center">
              <Play className="h-5 w-5 mr-2 fill-current" />
              Watch Live
            </Link>
          </div>
        </div>
      </section>

      {/* Service Times Quick Access */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-center space-x-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <Calendar className="h-10 w-10 text-church-primary" />
            <div>
              <h3 className="font-bold text-lg">Sunday Service</h3>
              <p className="text-slate-600">8:00 AM & 10:30 AM</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <Users className="h-10 w-10 text-church-primary" />
            <div>
              <h3 className="font-bold text-lg">Mid-week Encounter</h3>
              <p className="text-slate-600">Wednesdays @ 6:30 PM</p>
            </div>
          </div>
          <div className="flex items-center space-x-4 p-6 rounded-2xl bg-slate-50 border border-slate-100">
            <Heart className="h-10 w-10 text-church-gold" />
            <div>
              <h3 className="font-bold text-lg">Online Giving</h3>
              <Link to="/giving" className="text-church-primary font-medium hover:underline flex items-center">
                Support Ministries <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Devotional (AI-Powered) */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-church-gold font-bold tracking-widest uppercase text-sm mb-4 block">Daily Bread</span>
          <h2 className="text-4xl font-bold mb-10 text-slate-900">Spiritual Nourishment</h2>
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden text-left border border-slate-100">
            <div className="absolute top-0 right-0 w-32 h-32 bg-church-gold/5 rounded-bl-full"></div>
            {isLoadingDevo ? (
              <div className="flex flex-col space-y-4 animate-pulse">
                <div className="h-4 bg-slate-200 rounded w-1/4"></div>
                <div className="h-8 bg-slate-200 rounded w-3/4"></div>
                <div className="h-20 bg-slate-200 rounded w-full"></div>
              </div>
            ) : (
              <div className="prose prose-slate max-w-none">
                <div className="whitespace-pre-line text-slate-700 leading-loose italic">
                  {devotional}
                </div>
              </div>
            )}
            <div className="mt-8 pt-8 border-t border-slate-100 flex justify-between items-center">
              <p className="text-xs text-slate-400">Refreshed daily by the Word of God</p>
              <button onClick={() => window.location.reload()} className="text-church-primary text-sm font-semibold hover:text-church-gold transition-colors">
                New Reflection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-2">Upcoming Events</h2>
              <p className="text-slate-500">Don't miss out on what God is doing in our midst.</p>
            </div>
            <Link to="/services" className="text-church-primary font-bold flex items-center hover:text-church-gold">
              All Events <ArrowRight className="h-5 w-5 ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {MOCK_EVENTS.map(event => (
              <div key={event.id} className="group cursor-pointer">
                <div className="relative h-64 overflow-hidden rounded-2xl mb-6 shadow-lg">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 left-4 bg-white px-4 py-2 rounded-lg shadow-md">
                    <span className="block text-church-primary font-bold text-center leading-tight">{event.date.split(',')[0]}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-church-primary transition-colors">{event.title}</h3>
                <div className="flex items-center text-slate-500 text-sm mb-4 space-x-4">
                  <span className="flex items-center"><Calendar className="h-4 w-4 mr-1" /> {event.time}</span>
                  <span className="flex items-center"><MapPinIcon className="h-4 w-4 mr-1" /> {event.location}</span>
                </div>
                <p className="text-slate-600 leading-relaxed mb-4">{event.description}</p>
                <button className="text-church-gold font-bold uppercase tracking-widest text-xs">Learn More</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pastor's Message */}
      <section className="py-20 bg-church-primary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-church-gold/20 rounded-full blur-3xl"></div>
              <img 
                src="https://picsum.photos/seed/pastor/600/800" 
                alt="Pastor John Doe" 
                className="rounded-3xl shadow-2xl relative z-10 w-full object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-8 -right-8 bg-church-gold p-8 rounded-2xl shadow-xl z-20 max-w-xs hidden md:block">
                <p className="text-church-primary font-bold italic mb-2">"We exist to spread the love of Christ to every corner of the earth."</p>
                <span className="text-white text-sm">- Pastor John Doe</span>
              </div>
            </div>
            <div>
              <span className="text-church-gold font-bold tracking-widest uppercase text-sm mb-4 block">{t.pastorMessage}</span>
              <h2 className="text-4xl font-bold mb-8 brand-font">Grace and Peace to you</h2>
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Welcome to our digital home. Glorious Church is a place where broken hearts find healing, the lost find direction, and the hungry find spiritual food.
              </p>
              <p className="text-slate-400 mb-10 leading-relaxed">
                Whether you are joining us for the first time or you have been part of our family for years, we want you to know that you are loved and valued. Our mission is simple: To know Christ and to make Him known.
              </p>
              <div className="flex space-x-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-church-gold">15+</p>
                  <p className="text-xs uppercase tracking-widest text-slate-400">Years of Service</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-church-gold">2k+</p>
                  <p className="text-xs uppercase tracking-widest text-slate-400">Members Worldwide</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-church-gold">50+</p>
                  <p className="text-xs uppercase tracking-widest text-slate-400">Ministries</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Internal Helper for Map Icon
const MapPinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);

export default Home;
