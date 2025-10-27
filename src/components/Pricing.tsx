import { Check, ArrowRight } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 bg-gradient-to-b from-[#0A0A0A] to-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Services & Pricing
          </h2>
          <p className="text-xl text-white/70">
            Transparent investment in your growth
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="group relative bg-gradient-to-br from-[#B30000]/10 to-transparent border-2 border-[#B30000]/30 hover:border-[#B30000] rounded-2xl p-8 transition-all duration-300 hover:transform hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-[#B30000]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="relative">
              <h3 className="text-2xl font-bold text-white mb-2">Lead System Setup</h3>
              <div className="text-5xl font-bold text-[#B30000] mb-6">
                $3,500
                <span className="text-lg text-white/60 font-normal"> one-time</span>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  'Full funnel setup',
                  'Paid advertising campaigns',
                  'CRM integration',
                  'Analytics dashboard',
                  'Initial optimization'
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-[#B30000] flex-shrink-0 mt-1" />
                    <span className="text-white/90">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="w-full py-4 bg-[#B30000] hover:bg-[#8B0000] text-white font-semibold rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group">
                Start My Lead System
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="group relative bg-gradient-to-br from-white/5 to-transparent border-2 border-white/20 hover:border-white/40 rounded-2xl p-8 transition-all duration-300 hover:transform hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="relative">
              <h3 className="text-2xl font-bold text-white mb-2">Growth Retainer</h3>
              <div className="text-5xl font-bold text-white mb-6">
                $1,750
                <span className="text-lg text-white/60 font-normal">/month</span>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  'SEO maintenance & optimization',
                  'Lead nurturing campaigns',
                  'Performance tracking',
                  'Monthly strategy calls',
                  'Ongoing support'
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-white flex-shrink-0 mt-1" />
                    <span className="text-white/90">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className="w-full py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-white/40 flex items-center justify-center gap-2 group">
                Subscribe Monthly
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
