'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Send, Loader2, CheckCircle, Mail, User, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ContactFormData } from '@/lib/types';

export function ContactForm() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault?.();
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const result = await response?.json?.();

      if (result?.success) {
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      } else {
        setErrorMessage(result?.message ?? 'Failed to send message. Please try again.');
      }
    } catch (error) {
      setErrorMessage('Something went wrong. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-50 border border-green-200 rounded-xl p-8 text-center"
      >
        <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
        <p className="text-gray-700 mb-6">
          Thank you for reaching out! We will get back to you within 24 hours.
        </p>
        <Button
          onClick={() => setIsSuccess(false)}
          variant="outline"
        >
          Send Another Message
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.form
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow-lg p-8 border border-gray-100"
    >
      <div className="flex items-center gap-3 mb-6">
        <Mail className="w-8 h-8 text-blue-600" />
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Get in Touch</h3>
          <p className="text-sm text-gray-600">Have questions? We're here to help</p>
        </div>
      </div>

      {errorMessage && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-4 mb-6 text-sm">
          {errorMessage}
        </div>
      )}

      <div className="space-y-6">
        {/* Name */}
        <div>
          <Label htmlFor="contact-name" className="text-gray-700 font-medium mb-2 flex items-center gap-2">
            <User size={16} className="text-blue-600" />
            Your Name *
          </Label>
          <Input
            id="contact-name"
            type="text"
            placeholder="Enter your name"
            required
            value={formData?.name ?? ''}
            onChange={(e) => setFormData({ ...formData, name: e?.target?.value ?? '' })}
            className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="contact-email" className="text-gray-700 font-medium mb-2 flex items-center gap-2">
            <Mail size={16} className="text-blue-600" />
            Email Address *
          </Label>
          <Input
            id="contact-email"
            type="email"
            placeholder="your.email@example.com"
            required
            value={formData?.email ?? ''}
            onChange={(e) => setFormData({ ...formData, email: e?.target?.value ?? '' })}
            className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        {/* Subject */}
        <div>
          <Label htmlFor="contact-subject" className="text-gray-700 font-medium mb-2 flex items-center gap-2">
            <MessageSquare size={16} className="text-blue-600" />
            Subject
          </Label>
          <Input
            id="contact-subject"
            type="text"
            placeholder="What is this regarding?"
            value={formData?.subject ?? ''}
            onChange={(e) => setFormData({ ...formData, subject: e?.target?.value ?? '' })}
            className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        {/* Message */}
        <div>
          <Label htmlFor="contact-message" className="text-gray-700 font-medium mb-2">
            Your Message *
          </Label>
          <Textarea
            id="contact-message"
            placeholder="Tell us what you'd like to know..."
            required
            rows={5}
            value={formData?.message ?? ''}
            onChange={(e) => setFormData({ ...formData, message: e?.target?.value ?? '' })}
            className="border-gray-300 focus:border-blue-500 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-blue-600 to-orange-500 hover:from-blue-700 hover:to-orange-600 text-white py-6 text-lg font-semibold"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="mr-2 h-5 w-5" />
              Send Message
            </>
          )}
        </Button>
      </div>
    </motion.form>
  );
}
