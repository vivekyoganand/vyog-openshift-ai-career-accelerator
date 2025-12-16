'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Brain, Cloud, Shield, Container, Server, Zap } from 'lucide-react';

const expertiseData = [
  {
    icon: Brain,
    category: 'AI/ML & GenAI',
    color: 'from-purple-500 to-pink-500',
    skills: [
      'Artificial Intelligence & Machine Learning',
      'Generative AI & RAG',
      'MLOps & AI Pipeline Automation',
      'Neural Networks & Deep Learning',
      'Python Programming',
      'OpenShift AI & Tekton Pipelines'
    ]
  },
  {
    icon: Cloud,
    category: 'Cloud & DevOps',
    color: 'from-blue-500 to-cyan-500',
    skills: [
      'AWS, Azure, GCP, Oracle Cloud',
      'Infrastructure as Code (Terraform, Ansible)',
      'CI/CD Pipelines (Jenkins, GitOps, ArgoCD)',
      'Docker, Podman, Kubernetes',
      'Configuration Management'
    ]
  },
  {
    icon: Shield,
    category: 'Cybersecurity',
    color: 'from-red-500 to-orange-500',
    skills: [
      'Security Patch Management',
      'Vulnerability Assessment (Nessus, Qualys)',
      'Penetration Testing (Burp Suite)',
      'SIEM Implementation & Risk Management',
      'Security Hardening & Compliance'
    ]
  },
  {
    icon: Container,
    category: 'Container Orchestration',
    color: 'from-green-500 to-teal-500',
    skills: [
      'Red Hat OpenShift (OCP 4.x)',
      'Kubernetes (CKA, CKD Certified)',
      'OpenShift Data Foundation (ODF)',
      'Service Mesh, Cilium & eBPF',
      'Helm Charts & GitOps',
      'Microservices Architecture'
    ]
  },
  {
    icon: Server,
    category: 'Systems & Infrastructure',
    color: 'from-indigo-500 to-purple-500',
    skills: [
      'Linux Administration (RHEL, CentOS)',
      'Red Hat Satellite & Patch Management',
      'OpenStack (TripleO, Nova, Neutron)',
      'VMware, Hypervisor, Citrix Xen',
      'Storage Management (LVM, NFS, Cinder)'
    ]
  },
  {
    icon: Zap,
    category: 'Emerging Technologies',
    color: 'from-yellow-500 to-orange-500',
    skills: [
      'IoT Solutions (Raspberry Pi, NodeMCU)',
      'Robotic Process Automation (UiPath)',
      'Blockchain & Cryptocurrency',
      'Edge Computing & Edge Impulse'
    ]
  }
];

export function ExpertiseSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="expertise" className="py-20 bg-gradient-to-b from-blue-50 to-white">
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
            Core <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive technology expertise across multiple domains
          </p>
        </motion.div>

        {/* Expertise Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertiseData?.map?.((area, index) => {
            const Icon = area?.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden card-hover border border-gray-100"
              >
                {/* Card Header */}
                <div className={`bg-gradient-to-r ${area?.color} p-6`}>
                  <Icon className="w-12 h-12 text-white mb-3" />
                  <h3 className="text-xl font-bold text-white">{area?.category}</h3>
                </div>

                {/* Skills List */}
                <div className="p-6">
                  <ul className="space-y-3">
                    {area?.skills?.map?.((skill, skillIndex) => (
                      <li key={skillIndex} className="flex items-start gap-2 text-sm text-gray-700">
                        <div className="min-w-[6px] min-h-[6px] rounded-full bg-blue-500 mt-1.5" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Functional Expertise */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 bg-gradient-to-br from-blue-600 to-orange-500 rounded-2xl shadow-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Functional & Management Expertise</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              'Business Strategy',
              'Infrastructure',
              'Data Centre Operations',
              'IT Budgeting & Governance',
              'IT Audit',
              'Agile Project Management',
              'Effort & Cost Optimization',
              'ROI Analysis & Management'
            ]?.map?.((skill, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-white" />
                <span className="text-sm">{skill}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
