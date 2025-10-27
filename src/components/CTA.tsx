import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 px-6 bg-[#0A0A0A]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">
          Ready to build your digital foundation?
        </h2>

        <a
          href="#pricing"
          className="inline-flex items-center gap-3 px-12 py-5 bg-[#B30000] hover:bg-[#8B0000] text-white text-xl font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-900/50 group"
        >
          Get Started — $3,500 + $1,750/mo
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </section>
  );
}
