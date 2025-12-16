'use client';

import { Linkedin, Mail, Phone, MapPin, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date()?.getFullYear?.();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Column */}
          <div>
            <h3 className="text-xl font-bold mb-4 gradient-text">Dr. Vivek Yoganand</h3>
            <p className="text-gray-300 text-sm mb-4">
              Ex-RedHat Principal Engineer with 15+ years of experience offering world-class 
              OpenShift Platform Engineer training.
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <MapPin size={16} className="text-blue-400" />
              <span>Bengaluru, Karnataka, India</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <div className="space-y-2">
              {[
                { name: 'About', href: '#about' },
                { name: 'Expertise', href: '#expertise' },
                { name: 'Training Program', href: '#training' },
                { name: 'Schedule', href: '#schedule' },
                { name: 'Testimonials', href: '#testimonials' },
                { name: 'Contact', href: '#contact' }
              ]?.map?.((link) => (
                <button
                  key={link?.href}
                  onClick={() => {
                    const element = document?.querySelector?.(link?.href ?? '#');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="block text-gray-300 hover:text-blue-400 transition-colors text-sm"
                >
                  {link?.name}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Information</h3>
            <div className="space-y-3">
              <a
                href="mailto:drvivekyoganand@gmail.com"
                className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition-colors text-sm"
              >
                <Mail size={16} className="text-blue-400" />
                <span>drvivekyoganand@gmail.com</span>
              </a>
              <a
                href="tel:+919786436525"
                className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition-colors text-sm"
              >
                <Phone size={16} className="text-blue-400" />
                <span>+91 9786436525</span>
              </a>
              <a
                href="https://www.linkedin.com/in/drvivekyoganand/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-300 hover:text-blue-400 transition-colors text-sm"
              >
                <Linkedin size={16} className="text-blue-400" />
                <span>Connect on LinkedIn</span>
              </a>
            </div>

            {/* Administrator Contact */}
            <div className="mt-6 pt-6 border-t border-gray-700">
              <p className="text-xs text-gray-400 mb-2">Course Administrator:</p>
              <div className="space-y-1">
                <p className="text-sm text-gray-300 font-medium">Naga Jothi</p>
                <a
                  href="tel:+918555022169"
                  className="flex items-center gap-2 text-gray-300 hover:text-blue-400 transition-colors text-sm"
                >
                  <Phone size={14} className="text-blue-400" />
                  <span>+91 85550 22169</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400 text-sm flex items-center justify-center gap-2">
            <span>© {currentYear} Dr. Vivek Yoganand. All rights reserved.</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              Made with <Heart size={14} className="text-red-500 fill-red-500" /> for aspiring DevOps professionals
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
