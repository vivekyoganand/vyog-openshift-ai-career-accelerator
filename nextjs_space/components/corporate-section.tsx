'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Building2, Globe, Users, Youtube } from 'lucide-react';

const internationalClients = [
  {
    client: 'CISCO (Singapore)',
    topic: 'Advanced Kubernetes Networking',
    description: 'Comprehensive hands-on technical workshop covering advanced Kubernetes networking with Cilium, eBPF-based observability',
    icon: Building2
  },
  {
    client: 'UST Global (India)',
    topic: 'Docker, Kubernetes & OpenShift',
    description: '40 Hours extensive video training series covering Docker, Kubernetes, OpenShift, AWS, Git, and Ansible',
    icon: Youtube
  }
];

const notableClients = [
  'Salesforce', 'American Express', 'Palo Alto Networks', 'DXC Technology',
  'Sopra Steria', 'Cognizant', 'Visionary Schoolmen (Singapore)',
  'Valtech India', 'Amazech System', 'Progton Technologies'
];

const recentTrainings = [
  { topic: 'GenAI', company: 'Visionary Schoolmen (Singapore)' },
  { topic: 'MLOps', company: 'Salesforce (US)' },
  { topic: 'Advanced Kubernetes', company: 'DXC Technology' },
  { topic: 'Kubernetes', company: 'American Express (US)' },
  { topic: 'OpenShift', company: 'Palo Alto Networks (US)' },
  { topic: 'AIOps', company: 'DXC Technologies' },
  { topic: 'DevOps', company: 'Sopra Steria India' },
  { topic: 'Cybersecurity', company: 'Sopra Steria India' },
  { topic: 'Docker & Kubernetes', company: 'Amazech System' },
  { topic: 'Ansible', company: 'Progton Technologies' },
  { topic: 'OpenStack', company: 'To The New' },
  { topic: 'Agile & Scrum', company: 'Valtech India' }
];

export function CorporateSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="corporate" className="py-20 bg-gradient-to-b from-white to-blue-50">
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
            Corporate <span className="gradient-text">Training Experience</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Trusted by Fortune 500 companies and leading organizations worldwide
          </p>
        </motion.div>

        {/* International Highlights */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {internationalClients?.map?.((client, index) => {
            const Icon = client?.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="bg-white rounded-xl shadow-lg p-8 card-hover border border-gray-100"
              >
                <Icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{client?.client}</h3>
                <div className="text-sm text-blue-600 font-semibold mb-3">{client?.topic}</div>
                <p className="text-gray-700 text-sm">{client?.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Recent Corporate Trainings */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Recent Corporate Trainings</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentTrainings?.map?.((training, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.03 }}
                className="bg-gradient-to-br from-blue-50 to-orange-50 rounded-lg p-4 border border-blue-100 card-hover"
              >
                <div className="font-bold text-blue-600 mb-1">{training?.topic}</div>
                <div className="text-sm text-gray-700">{training?.company}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Notable Clients */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-br from-blue-600 to-orange-500 rounded-2xl shadow-2xl p-8 text-white"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Globe className="w-8 h-8" />
            <h3 className="text-2xl font-bold">Global Client Portfolio</h3>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {notableClients?.map?.((client, index) => (
              <div
                key={index}
                className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg text-sm font-medium"
              >
                {client}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Training Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { icon: Users, value: '10+', label: 'Years Training', color: 'text-blue-600' },
            { icon: Globe, value: '3+', label: 'Countries', color: 'text-orange-600' },
            { icon: Building2, value: '50+', label: 'Corporations', color: 'text-green-600' },
            { icon: Users, value: '1000+', label: 'Professionals', color: 'text-purple-600' }
          ]?.map?.((stat, index) => {
            const Icon = stat?.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center card-hover border border-gray-100">
                <Icon className={`w-10 h-10 mx-auto mb-3 ${stat?.color}`} />
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat?.value}</div>
                <div className="text-sm text-gray-600">{stat?.label}</div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
