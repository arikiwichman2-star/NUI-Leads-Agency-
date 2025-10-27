import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "We started seeing high-quality construction leads in under 30 days. The system pays for itself.",
    author: "James P.",
    role: "Commercial Builder"
  },
  {
    quote: "It feels like we hired a full marketing team. The design, performance, and ROI are unmatched.",
    author: "Sarah L.",
    role: "Roofing Contractor"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-black to-[#0A0A0A]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-white/70">
            Real results from real builders
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="relative bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-all duration-300"
            >
              <Quote className="w-12 h-12 text-[#B30000] mb-6 opacity-50" />

              <p className="text-lg text-white/90 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#B30000] to-[#8B0000] rounded-full"></div>
                <div>
                  <div className="font-semibold text-white">{testimonial.author}</div>
                  <div className="text-sm text-white/60">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
