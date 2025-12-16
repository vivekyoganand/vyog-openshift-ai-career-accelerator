'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Award, FileText, Lightbulb, Trophy } from 'lucide-react';

export function AchievementsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const achievements = [
    {
      icon: FileText,
      title: '25+ International Publications',
      description: 'Published in prestigious Springer and Scopus indexed journals',
      color: 'from-blue-500 to-cyan-500',
      highlights: [
        'Face Detection with Neural Networks',
        'Vehicular Network Systems',
        'Mobile Image Mining',
        'Video Analytics & Tracking'
      ]
    },
    {
      icon: Lightbulb,
      title: '2 Patents',
      description: 'Innovative solutions in AI/ML and Healthcare domains',
      color: 'from-purple-500 to-pink-500',
      highlights: [
        'Real-time Healthcare System for Elderly',
        'AI/ML Patent under review'
      ]
    },
    {
      icon: FileText,
      title: '60+ Technical Articles',
      description: 'Red Hat Customer Portal expert contributor',
      color: 'from-orange-500 to-red-500',
      highlights: [
        'OpenShift Expert Guidance',
        'Container Platform Solutions',
        'Enterprise Architecture'
      ]
    },
    {
      icon: Trophy,
      title: 'IT Champions 2017',
      description: 'Technical Lead of the Quarter award',
      color: 'from-green-500 to-teal-500',
      highlights: [
        'Leadership Excellence',
        'Technical Innovation',
        'Team Development'
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-blue-50 to-white">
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
            Achievements & <span className="gradient-text">Recognition</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Recognized for technical excellence and innovation
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {achievements?.map?.((achievement, index) => {
            const Icon = achievement?.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover border border-gray-100"
              >
                <div className={`bg-gradient-to-r ${achievement?.color} p-6`}>
                  <Icon className="w-12 h-12 text-white mb-3" />
                  <h3 className="text-xl font-bold text-white mb-2">{achievement?.title}</h3>
                  <p className="text-white/90 text-sm">{achievement?.description}</p>
                </div>
                <div className="p-6">
                  <ul className="space-y-2">
                    {achievement?.highlights?.map?.((highlight, hIndex) => (
                      <li key={hIndex} className="flex items-start gap-2 text-sm text-gray-700">
                        <div className="min-w-[6px] min-h-[6px] rounded-full bg-blue-500 mt-1.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-br from-blue-600 to-orange-500 rounded-2xl shadow-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Professional Milestones</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Award className="w-5 h-5" />
                Professional Excellence
              </h4>
              <ul className="space-y-2 text-sm">
                {[
                  '10+ Years Freelance Training',
                  'Multi-Industry Expertise',
                  'International Delivery',
                  'Thought Leadership'
                ]?.map?.((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                Sports & Fitness
              </h4>
              <ul className="space-y-2 text-sm">
                {[
                  'National Level - Best Physique',
                  'Cross Country (FORM III Certified)',
                  'TCS World 10K Participant'
                ]?.map?.((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
