'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    text: 'The demo session was eye-opening! I never knew OpenShift could be this powerful. The hands-on lab made all the difference.',
    author: 'Rajesh K.',
    designation: 'Previous Attendee',
    rating: 5
  },
  {
    text: "Dr. Vivek's teaching style is amazing. He makes complex concepts so easy to understand. Highly recommend!",
    author: 'Priya S.',
    designation: 'DevOps Engineer',
    rating: 5
  },
  {
    text: 'The hands-on labs and real-world scenarios helped me transition from non-IT to a DevOps role. Best decision ever!',
    author: 'Amit M.',
    designation: 'Cloud Engineer',
    rating: 5
  },
  {
    text: 'Excellent training program with comprehensive coverage. The 1:1 doubt clarification sessions are incredibly valuable.',
    author: 'Sneha R.',
    designation: 'Software Developer',
    rating: 5
  }
];

export function TestimonialsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-white to-gray-50">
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
            Student <span className="gradient-text">Testimonials</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from professionals who transformed their careers
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials?.map?.((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-8 card-hover border border-gray-100 relative"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-blue-200" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array?.from?.({ length: testimonial?.rating ?? 0 })?.map?.((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 mb-6 italic leading-relaxed">
                &quot;{testimonial?.text}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-orange-400 flex items-center justify-center text-white font-bold text-lg">
                  {testimonial?.author?.charAt?.(0)}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial?.author}</div>
                  <div className="text-sm text-gray-600">{testimonial?.designation}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
