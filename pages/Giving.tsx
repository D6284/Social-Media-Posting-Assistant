
import React, { useState } from 'react';
import { Heart, CreditCard, Smartphone, ShieldCheck, DollarSign } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

const Giving: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [amount, setAmount] = useState<string>('50');
  const [method, setMethod] = useState<'card' | 'momo'>('card');

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you for your donation of $${amount} via ${method}! This is a demonstration.`);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-4 bg-church-gold/10 rounded-full mb-6">
            <Heart className="h-10 w-10 text-church-gold" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">{t.donate}</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Your generosity helps us continue our mission of spreading the gospel and supporting the needy in our community.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Donation Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8 md:p-12">
            <form onSubmit={handleDonate}>
              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 uppercase tracking-widest mb-4">Select Amount</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['10', '20', '50', '100', '250', '500'].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setAmount(val)}
                      className={`py-4 rounded-xl font-bold transition-all border-2 ${
                        amount === val 
                          ? 'bg-church-primary text-white border-church-primary' 
                          : 'bg-white text-slate-600 border-slate-100 hover:border-church-gold'
                      }`}
                    >
                      ${val}
                    </button>
                  ))}
                  <div className="col-span-2 relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
                    <input
                      type="number"
                      placeholder="Other Amount"
                      value={['10', '20', '50', '100', '250', '500'].includes(amount) ? '' : amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-slate-100 focus:border-church-gold outline-none font-bold"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-bold text-slate-700 uppercase tracking-widest mb-4">Payment Method</label>
                <div className="flex space-x-4">
                  <button
                    type="button"
                    onClick={() => setMethod('card')}
                    className={`flex-1 flex items-center justify-center py-4 rounded-xl border-2 transition-all ${
                      method === 'card' ? 'border-church-gold bg-church-gold/5 text-church-gold font-bold' : 'border-slate-100 text-slate-500'
                    }`}
                  >
                    <CreditCard className="h-5 w-5 mr-2" />
                    Debit/Credit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setMethod('momo')}
                    className={`flex-1 flex items-center justify-center py-4 rounded-xl border-2 transition-all ${
                      method === 'momo' ? 'border-church-gold bg-church-gold/5 text-church-gold font-bold' : 'border-slate-100 text-slate-500'
                    }`}
                  >
                    <Smartphone className="h-5 w-5 mr-2" />
                    Mobile Money
                  </button>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="p-4 rounded-xl border-2 border-slate-100 outline-none" required />
                  <input type="text" placeholder="Last Name" className="p-4 rounded-xl border-2 border-slate-100 outline-none" required />
                </div>
                <input type="email" placeholder="Email Address" className="w-full p-4 rounded-xl border-2 border-slate-100 outline-none" required />
              </div>

              <button className="w-full bg-church-primary text-white py-5 rounded-xl font-bold text-xl shadow-lg hover:bg-blue-900 transition-all">
                Complete Donation of ${amount}
              </button>
              
              <div className="flex items-center justify-center mt-6 text-slate-400 text-sm">
                <ShieldCheck className="h-4 w-4 mr-2 text-green-500" />
                Your payment is secure and encrypted.
              </div>
            </form>
          </div>

          {/* Impact Sidebar */}
          <div className="space-y-8">
            <div className="bg-church-primary text-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-xl font-bold mb-4">Where your gift goes:</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-church-gold mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-sm">Supporting world-wide missionary works and evangelism.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-church-gold mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-sm">Building and maintaining worship centers.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-church-gold mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-sm">Providing aid to the elderly, orphans, and less privileged.</p>
                </li>
                <li className="flex items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-church-gold mt-2 mr-3 flex-shrink-0"></div>
                  <p className="text-sm">Financing youth development programs.</p>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-md">
              <h3 className="font-bold text-slate-900 mb-4">Offline Donation</h3>
              <p className="text-sm text-slate-600 mb-4">If you prefer to give via bank transfer or mail, please use the details below:</p>
              <div className="bg-slate-50 p-4 rounded-xl text-xs font-mono space-y-2">
                <p>Bank: Celestial Trust Bank</p>
                <p>Acct Name: Glorious Church Global</p>
                <p>Acct No: 123-45678-90123</p>
                <p>Swift: GLORIOUS777</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Giving;
