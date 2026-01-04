
import React, { useState } from 'react';
import { Send, Lock, EyeOff, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

const Prayer: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
            <Send className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Request Sent</h2>
          <p className="text-slate-600 mb-8">Your prayer request has been received by our pastoral team. We are standing in faith with you.</p>
          <button 
            onClick={() => setSubmitted(false)}
            className="w-full bg-church-primary text-white py-4 rounded-xl font-bold"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <MessageSquare className="h-12 w-12 text-church-gold mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-slate-900 mb-4">{t.prayer} Requests</h1>
          <p className="text-slate-600 italic">"For where two or three are gathered together in my name, there am I in the midst of them." - Matthew 18:20</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-church-primary p-6 text-white flex items-center space-x-4">
            <Lock className="h-6 w-6 text-church-gold" />
            <p className="text-sm font-medium">All submissions are strictly confidential and shared only with our prayer warriors.</p>
          </div>
          <form onSubmit={handleSubmit} className="p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                <input type="text" className="w-full p-4 rounded-xl border-2 border-slate-100 outline-none focus:border-church-gold transition-colors" placeholder="John Doe" required />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                <input type="tel" className="w-full p-4 rounded-xl border-2 border-slate-100 outline-none focus:border-church-gold transition-colors" placeholder="+1 (234) 567-890" />
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
              <input type="email" className="w-full p-4 rounded-xl border-2 border-slate-100 outline-none focus:border-church-gold transition-colors" placeholder="john@example.com" required />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-slate-700 mb-2">Prayer Request Details</label>
              <textarea rows={5} className="w-full p-4 rounded-xl border-2 border-slate-100 outline-none focus:border-church-gold transition-colors" placeholder="How can we pray for you today?" required></textarea>
            </div>

            <div className="flex items-center mb-8">
              <input type="checkbox" id="confidential" className="w-5 h-5 accent-church-primary rounded mr-3" />
              <label htmlFor="confidential" className="text-sm text-slate-600 flex items-center">
                <EyeOff className="h-4 w-4 mr-2" /> Make this request highly confidential (Pastor only)
              </label>
            </div>

            <button type="submit" className="w-full bg-church-gold text-white py-5 rounded-xl font-bold text-xl shadow-lg hover:bg-yellow-600 transition-all flex items-center justify-center">
              Send Prayer Request <Send className="ml-2 h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Prayer;
