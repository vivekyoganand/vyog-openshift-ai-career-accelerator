'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Award, BookOpen, Users, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document?.querySelector?.(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openWhatsApp = () => {
    if (typeof window !== 'undefined') {
      window?.open?.('https://chat.whatsapp.com/GI8S6EIE63YFLa0O4rrBwS?mode=hqrt1', '_blank');
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
          <Image
            src="https://cdn.abacus.ai/images/f0e1b2c7-feb7-4933-8af3-2d772e1d53fa.png"
            alt="OpenShift Training Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/95 via-blue-800/90 to-orange-900/85" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white text-sm font-medium mb-6">
            <CheckCircle size={16} className="text-green-400" />
            <span>Ex-RedHat Principal Engineer | 15+ Years Experience</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Transform Your Tech Career
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-300">
              with OpenShift
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl sm:text-2xl text-blue-100 mb-4 max-w-3xl mx-auto">
            Learn from an Ex-RedHat Principal Engineer
          </p>

          {/* Credentials */}
          <div className="flex flex-wrap justify-center gap-4 mb-10 text-white">
            <div className="flex items-center gap-2">
              <Award size={20} className="text-orange-400" />
              <span className="text-sm sm:text-base">5 Degrees</span>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen size={20} className="text-orange-400" />
              <span className="text-sm sm:text-base">15+ Certifications</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={20} className="text-orange-400" />
              <span className="text-sm sm:text-base">25+ Publications</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              onClick={openWhatsApp}
              size="lg"
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-6 text-lg font-semibold shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 group"
            >
              Join FREE Demo Session
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={() => scrollToSection('#training')}
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-md text-white border-white/30 hover:bg-white/20 px-8 py-6 text-lg font-semibold"
            >
              View Course Details
            </Button>
          </div>

          {/* Motto */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-lg sm:text-xl text-orange-300 font-semibold italic"
          >
            &quot;If not you then who, if not now then when&quot;
          </motion.p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: '15+', label: 'Years Experience' },
            { value: '1000+', label: 'Students Trained' },
            { value: '13', label: 'Training Levels' },
            { value: '100%', label: 'Hands-on Labs' }
          ]?.map?.((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20">
              <div className="text-3xl sm:text-4xl font-bold text-white mb-2">{stat?.value}</div>
              <div className="text-sm sm:text-base text-blue-200">{stat?.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
