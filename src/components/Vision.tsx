import { Building2 } from 'lucide-react';

export default function Vision() {
  return (
    <section className="py-24 px-6 bg-[#0A0A0A]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#B30000] to-transparent opacity-20 blur-3xl"></div>
            <div className="relative aspect-square bg-gradient-to-br from-[#B30000]/20 to-[#8B0000]/10 rounded-2xl flex items-center justify-center border border-[#B30000]/30">
              <Building2 className="w-48 h-48 text-[#B30000]" strokeWidth={1} />
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              The Vision
            </h2>
            <p className="text-xl text-white/80 leading-relaxed mb-6">
              We don't just generate leads — we construct full-scale digital pipelines that drive growth.
            </p>
            <p className="text-lg text-white/70 leading-relaxed">
              Our systems are engineered for performance, consistency, and measurable success. Built specifically for the construction industry, we understand your challenges and deliver solutions that work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
