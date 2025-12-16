'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, Clock, Video, Gift, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ScheduleSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const openWhatsApp = () => {
    if (typeof window !== 'undefined') {
      window?.open?.('https://chat.whatsapp.com/GI8S6EIE63YFLa0O4rrBwS?mode=hqrt1', '_blank');
    }
  };

  return (
    <section id="schedule" className="py-20 bg-gradient-to-b from-gray-50 to-white">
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
            Training <span className="gradient-text">Schedule</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Flexible timings designed for working professionals
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Free Demo Session */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative overflow-hidden"
          >
            <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-2xl p-8 text-white h-full">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold mb-6">
                <Gift className="w-5 h-5" />
                100% FREE Demo Session
              </div>

              <h3 className="text-3xl font-bold mb-6">FREE Live Demo</h3>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <Calendar className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Sunday, December 28th, 2025</div>
                    <div className="text-orange-100 text-sm">Mark your calendar!</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-lg">10:30 AM - 12:30 PM IST</div>
                    <div className="text-orange-100 text-sm">2 Hours + 30 Minutes Q&A</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Video className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Online via Zoom</div>
                    <div className="text-orange-100 text-sm">Join from anywhere</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-6">
                <h4 className="font-semibold mb-3">What You'll Experience:</h4>
                <ul className="space-y-2 text-sm">
                  {[
                    'Hands-On Lab Access',
                    'Live OpenShift Deployments',
                    'Agentic AI Insights',
                    'Career Guidance',
                    'Free Learning Resources'
                  ]?.map?.((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                onClick={openWhatsApp}
                size="lg"
                className="w-full bg-white text-orange-600 hover:bg-orange-50 font-semibold group"
              >
                Register for FREE Demo
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>

              <p className="text-center text-orange-100 text-sm mt-4">
                ⚡ Limited seats available for quality interaction
              </p>
            </div>
          </motion.div>

          {/* Regular Sessions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative overflow-hidden"
          >
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-2xl p-8 text-white h-full">
              <h3 className="text-3xl font-bold mb-6">Regular Training Sessions</h3>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <Clock className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-lg">9:30 PM - 10:30 PM IST</div>
                    <div className="text-blue-100 text-sm">Perfect for working professionals</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Regular Weekday Sessions</div>
                    <div className="text-blue-100 text-sm">1 hour focused learning</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Video className="w-6 h-6 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-lg">Live Online Format</div>
                    <div className="text-blue-100 text-sm">Interactive sessions with Q&A</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 mb-6">
                <h4 className="font-semibold mb-3">Program Benefits:</h4>
                <ul className="space-y-2 text-sm">
                  {[
                    '13-Level Comprehensive Curriculum',
                    'Hands-on Labs & Practice',
                    'Real-world Project Experience',
                    'Interview Preparation',
                    'Profile Optimization Support',
                    'Lifetime Access to Resources'
                  ]?.map?.((item, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                onClick={() => {
                  const element = document?.querySelector?.('#register');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                size="lg"
                className="w-full bg-white text-blue-600 hover:bg-blue-50 font-semibold group"
              >
                Enroll in Regular Program
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Steps to Register */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">How to Register</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Join WhatsApp Group', icon: '💬' },
              { step: '2', title: 'Mark Your Calendar', icon: '📅' },
              { step: '3', title: 'Share with Friends', icon: '🤝' },
              { step: '4', title: 'Prepare Questions', icon: '❓' }
            ]?.map?.((item, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-3">{item?.icon}</div>
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-orange-500 rounded-full flex items-center justify-center text-white font-bold mx-auto mb-3">
                  {item?.step}
                </div>
                <h4 className="font-semibold text-gray-900">{item?.title}</h4>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
