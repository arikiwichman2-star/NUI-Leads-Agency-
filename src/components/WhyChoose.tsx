import { Hammer, Zap, Search, Handshake } from 'lucide-react';

const features = [
  {
    icon: Hammer,
    title: 'Built for Builders',
    description: 'We understand the construction market inside-out.'
  },
  {
    icon: Zap,
    title: 'Rapid ROI',
    description: 'Most clients see results within weeks.'
  },
  {
    icon: Search,
    title: 'SEO + Paid Strategy',
    description: 'Dual-channel growth for consistent visibility.'
  },
  {
    icon: Handshake,
    title: 'Long-Term Partnership',
    description: 'We grow with you, not just for you.'
  }
];

export default function WhyChoose() {
  return (
    <section className="py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose NUI Leads
          </h2>
          <p className="text-xl text-white/70">
            Built different, built better
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative bg-gradient-to-b from-[#B30000]/10 to-transparent border border-[#B30000]/30 hover:border-[#B30000] rounded-xl p-6 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-[#B30000]/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                <div className="relative">
                  <div className="w-14 h-14 bg-[#B30000]/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#B30000]/30 transition-colors">
                    <Icon className="w-7 h-7 text-[#B30000]" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-white/70 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
