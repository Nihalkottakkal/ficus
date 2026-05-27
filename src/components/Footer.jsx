import {
  Aperture,
  MapPin,
  Globe,
  Phone,
  Envelope,
} from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="bg-[#0d0d0d] border-t border-white/8 py-14">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 text-2xl font-bold tracking-tighter text-white mb-3">
              <img src="/logo.png" alt="Ficus Media" className="h-8 w-auto" />
            </div>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
              Premium media production, digital marketing, and brand
              storytelling studio based in Trivandrum, Kerala.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-xs font-bold text-gray-500 tracking-widest uppercase mb-4">
              Navigation
            </p>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <a href="#about" className="hover:text-white transition-colors">
                About
              </a>
              <a
                href="#services"
                className="hover:text-white transition-colors"
              >
                Services
              </a>
              <a
                href="#workflow"
                className="hover:text-white transition-colors"
              >
                Workflow
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold text-gray-500 tracking-widest uppercase mb-4">
              Contact
            </p>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-brand-accent shrink-0" />
                Kudappanakkunnu, Trivandrum
              </span>
              <a
                href="https://www.ficusmedia.in"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Globe size={14} className="text-brand-accent shrink-0" />
                www.ficusmedia.in
              </a>
              <a
                href="tel:+919995570836"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone size={14} className="text-brand-accent shrink-0" />
                +91 9995570836 | +91 9746610836
              </a>
              <a
                href="mailto:ficusartlab@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Envelope size={14} className="text-brand-accent shrink-0" />
                ficusartlab@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Ficus Media. All rights reserved.
          </p>
          <p className="text-xs text-gray-700">
            Crafted with precision. Delivered with purpose.
          </p>
        </div>
      </div>
    </footer>
  );
}
