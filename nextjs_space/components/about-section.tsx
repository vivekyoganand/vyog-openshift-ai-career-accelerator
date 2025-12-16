'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, FileText, FileCheck, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export function AboutSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const credentials = [
    { icon: GraduationCap, value: '5', label: 'Advanced Degrees', color: 'text-blue-600' },
    { icon: Award, value: '15+', label: 'Certifications', color: 'text-orange-600' },
    { icon: FileText, value: '25+', label: 'Publications', color: 'text-green-600' },
    { icon: FileCheck, value: '2', label: 'Patents', color: 'text-purple-600' }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            About <span className="gradient-text">Dr. Vivek Yoganand</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ex-RedHat Principal Engineer | AI/ML/GenAI Expert | DevOps & Cloud Architect
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto bg-gradient-to-br from-blue-100 to-orange-100 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://cdn.abacus.ai/images/99017dfc-6ebe-455f-bbe2-333f25488776.png"
                alt="Dr. Vivek Yoganand"
                fill
                className="object-cover"
              />
            </div>
            
            {/* Contact Info Card */}
            <div className="mt-6 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <MapPin size={18} className="text-blue-600" />
                  <span className="text-gray-700">Bengaluru, Karnataka, India</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail size={18} className="text-blue-600" />
                  <a href="mailto:drvivekyoganand@gmail.com" className="text-blue-600 hover:underline">
                    drvivekyoganand@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone size={18} className="text-blue-600" />
                  <a href="tel:+919786436525" className="text-gray-700">+91 9786436525</a>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Linkedin size={18} className="text-blue-600" />
                  <a 
                    href="https://www.linkedin.com/in/drvivekyoganand/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    9241 Connections | Creator | Premium
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Profile Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Professional Summary</h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              15+ years of comprehensive experience in AI/ML, GenAI, DevOps, Cloud Architecture, and 
              Enterprise Infrastructure. Highly accomplished technology leader with expertise spanning 
              Artificial Intelligence, Machine Learning, Generative AI, Kubernetes, OpenShift, and Cybersecurity.
            </p>
            <p className="text-gray-700 leading-relaxed mb-6">
              Proven track record of architecting enterprise-grade solutions, delivering international training 
              programs, and driving digital transformation across Fortune 500 companies. Passionate about 
              leveraging cutting-edge technologies to solve complex business challenges and empower professionals 
              through knowledge sharing.
            </p>

            {/* Languages */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Languages</h4>
              <div className="flex flex-wrap gap-2">
                {['English', 'Tamil', 'Kannada', 'Sanskrit']?.map?.((lang) => (
                  <span
                    key={lang}
                    className="px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <Button
              onClick={() => {
                const element = document?.querySelector?.('#contact');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600"
            >
              Get in Touch
            </Button>
          </motion.div>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {credentials?.map?.((item, index) => {
            const Icon = item?.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center card-hover border border-gray-100"
              >
                <Icon className={`w-10 h-10 mx-auto mb-3 ${item?.color}`} />
                <div className="text-3xl font-bold text-gray-900 mb-1">{item?.value}</div>
                <div className="text-sm text-gray-600">{item?.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Degrees Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12 bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Academic Excellence
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { degree: 'Ph.D. in AI & Computer Vision', institution: 'Anna University', grade: 'A+' },
              { degree: 'MBA in International Business', institution: 'Bharathiar University', grade: 'A' },
              { degree: 'M.Tech in Multimedia Technology', institution: 'SRM University', grade: 'A+' },
              { degree: 'Bachelor of General Law (BGL)', institution: 'Annamalai University', grade: '' },
              { degree: 'B.E. in Computer Science', institution: 'Jayam College', grade: '' }
            ]?.map?.((edu, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-lg p-4 border border-blue-100">
                <h4 className="font-semibold text-gray-900 mb-2 text-sm">{edu?.degree}</h4>
                <p className="text-xs text-gray-600 mb-1">{edu?.institution}</p>
                {edu?.grade && (
                  <span className="inline-block px-2 py-1 bg-blue-600 text-white text-xs rounded-full">
                    Grade: {edu?.grade}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
