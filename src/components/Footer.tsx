import { Mail, Phone, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <img
              src="/image.png"
              alt="NUI Leads Agency Logo"
              className="w-24 h-24 object-contain mb-4"
            />
            <h3 className="text-2xl font-bold text-white mb-4">NUI Leads</h3>
            <p className="text-white/70 leading-relaxed">
              Luxury Digital Systems for Construction Companies
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href="mailto:tk.nuileadsagency@gmail.com"
                className="flex items-center gap-3 text-white/80 hover:text-[#B30000] transition-colors group"
              >
                <Mail className="w-5 h-5" />
                <span>tk.nuileadsagency@gmail.com</span>
              </a>
              <a
                href="tel:0210310995"
                className="flex items-center gap-3 text-white/80 hover:text-[#B30000] transition-colors group"
              >
                <Phone className="w-5 h-5" />
                <span>021 031 0995</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <div className="space-y-3">
              <a
                href="#pricing"
                className="flex items-center gap-2 text-white/80 hover:text-[#B30000] transition-colors group"
              >
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <span>Get Started</span>
              </a>
              <a
                href="#pricing"
                className="flex items-center gap-2 text-white/80 hover:text-[#B30000] transition-colors group"
              >
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <span>Monthly Retainer</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/60">
          <p>&copy; 2025 NUI Leads Agency — Luxury Digital Systems for Construction Companies</p>
        </div>
      </div>
    </footer>
  );
}
