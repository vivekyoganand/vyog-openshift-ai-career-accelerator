'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { CheckCircle, BookOpen, Users, Target, Laptop } from 'lucide-react';

const curriculumLevels = [
  { level: 'Level-0', title: 'OCP Install', description: 'OpenShift Container Platform Installation and Setup' },
  { level: 'Level-1', title: 'OCP Architecture', description: 'Understanding OpenShift Container Platform Architecture' },
  { level: 'Level-2', title: 'App Deployment', description: 'Application Deployment on OpenShift' },
  { level: 'Level-3', title: 'Health Monitoring', description: 'Health of Cluster and Applications' },
  { level: 'Troubleshooting', title: 'Troubleshooting', description: 'OpenShift Platform Troubleshooting Techniques' },
  { level: 'Level-4', title: 'User Management', description: 'User and Access Management in OpenShift' },
  { level: 'Level-5', title: 'Application Security', description: 'Securing Applications on OpenShift' },
  { level: 'Level-6', title: 'CI/CD', description: 'Continuous Integration and Continuous Deployment Pipelines' },
  { level: 'Level-7', title: 'Networking', description: 'OpenShift Networking and Service Mesh' },
  { level: 'Level-8', title: 'OCP Task', description: 'OpenShift Platform Engineering Tasks' },
  { level: 'Level-9', title: 'Cluster Security', description: 'Cluster-level Security and Hardening' },
  { level: 'Level-10', title: 'Storage', description: 'Storage Management and OpenShift Data Foundation' },
  { level: 'AI Agent', title: 'AI Agent Advance Level', description: 'Advanced AI and Agentic AI Integration with OpenShift' }
];

const features = [
  'Live Online Lab with Guidance',
  '1:1 Doubt Clarification',
  'LinkedIn/Naukri Profile Optimization',
  'Interview Drill and Preparation',
  'Google Trends and Market Insights',
  'Prerequisites and Learning Path'
];

const targetAudience = [
  { type: 'Freshers & Beginners', description: 'Start your tech career on the right foot', icon: BookOpen },
  { type: 'Working Professionals', description: 'Upskill for better opportunities', icon: Users },
  { type: 'Non-IT Background', description: 'Make a successful career switch', icon: Target },
  { type: 'DevOps Enthusiasts', description: 'Master in-demand technologies', icon: Laptop }
];

export function TrainingSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="training" className="py-20 bg-gradient-to-b from-white to-gray-50">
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
            OpenShift Platform Engineer <span className="gradient-text">Training</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master Container Orchestration & DevOps for High-Paying Career Opportunities
          </p>
        </motion.div>

        {/* Target Audience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Who Should Attend?</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {targetAudience?.map?.((audience, index) => {
              const Icon = audience?.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-lg p-6 card-hover border border-gray-100 text-center">
                  <Icon className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                  <h4 className="font-bold text-gray-900 mb-2">{audience?.type}</h4>
                  <p className="text-sm text-gray-600">{audience?.description}</p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Curriculum Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">13-Level Comprehensive Curriculum</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {curriculumLevels?.map?.((level, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
                className="bg-white rounded-xl shadow-lg p-6 card-hover border border-gray-100"
              >
                <div className="flex items-start gap-3">
                  <div className="min-w-[32px] h-8 bg-gradient-to-br from-blue-600 to-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-1">{level?.title}</h4>
                    <p className="text-xs text-blue-600 mb-2">{level?.level}</p>
                    <p className="text-sm text-gray-600">{level?.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Additional Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-br from-blue-600 to-orange-500 rounded-2xl shadow-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">What You Get</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features?.map?.((feature, index) => (
              <div key={index} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg p-4">
                <CheckCircle className="w-6 h-6 text-green-300 flex-shrink-0" />
                <span className="text-sm font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Teaching Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Teaching Approach</h3>
          <p className="text-gray-700 text-center mb-8 max-w-3xl mx-auto">
            Interactive & Practical-Oriented | 10+ Years Freelance Training Experience
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Hands-on Learning with Real-world Scenarios',
              'Interactive Sessions & Participation',
              'Technical Simplification',
              'Strong Presentation Skills',
              'Continuous Feedback',
              'Adaptive Teaching Methods'
            ]?.map?.((method, index) => (
              <div key={index} className="flex items-start gap-2">
                <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">{method}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
