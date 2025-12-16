'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { UserPlus, Loader2, CheckCircle, Mail, Phone, User, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RegistrationFormData } from '@/lib/types';

export function RegistrationForm() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState<RegistrationFormData>({
    name: '',
    email: '',
    phone: '',
    experience: '',
    sessionPreference: 'demo'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault?.();
    setIsLoading(true);
    setErrorMessage('');

    try {
      const response = await fetch('/api/register', {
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
          phone: '',
          experience: '',
          sessionPreference: 'demo'
        });
      } else {
        setErrorMessage(result?.message ?? 'Registration failed. Please try again.');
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
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
        <p className="text-gray-700 mb-6">
          Thank you for registering! You will receive confirmation details soon via email and WhatsApp.
        </p>
        <Button
          onClick={() => setIsSuccess(false)}
          variant="outline"
        >
          Register Another Person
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
        <UserPlus className="w-8 h-8 text-blue-600" />
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Register for Training</h3>
          <p className="text-sm text-gray-600">Secure your spot in the next session</p>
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
          <Label htmlFor="reg-name" className="text-gray-700 font-medium mb-2 flex items-center gap-2">
            <User size={16} className="text-blue-600" />
            Full Name *
          </Label>
          <Input
            id="reg-name"
            type="text"
            placeholder="Enter your full name"
            required
            value={formData?.name ?? ''}
            onChange={(e) => setFormData({ ...formData, name: e?.target?.value ?? '' })}
            className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="reg-email" className="text-gray-700 font-medium mb-2 flex items-center gap-2">
            <Mail size={16} className="text-blue-600" />
            Email Address *
          </Label>
          <Input
            id="reg-email"
            type="email"
            placeholder="your.email@example.com"
            required
            value={formData?.email ?? ''}
            onChange={(e) => setFormData({ ...formData, email: e?.target?.value ?? '' })}
            className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        {/* Phone */}
        <div>
          <Label htmlFor="reg-phone" className="text-gray-700 font-medium mb-2 flex items-center gap-2">
            <Phone size={16} className="text-blue-600" />
            Phone Number *
          </Label>
          <Input
            id="reg-phone"
            type="tel"
            placeholder="+91 1234567890"
            required
            value={formData?.phone ?? ''}
            onChange={(e) => setFormData({ ...formData, phone: e?.target?.value ?? '' })}
            className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>

        {/* Experience */}
        <div>
          <Label htmlFor="reg-experience" className="text-gray-700 font-medium mb-2 flex items-center gap-2">
            <Briefcase size={16} className="text-blue-600" />
            Experience Level
          </Label>
          <Select value={formData?.experience ?? ''} onValueChange={(value) => setFormData({ ...formData, experience: value })}>
            <SelectTrigger id="reg-experience" className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
              <SelectValue placeholder="Select your experience level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="fresher">Fresher / No Experience</SelectItem>
              <SelectItem value="0-2">0-2 Years</SelectItem>
              <SelectItem value="2-5">2-5 Years</SelectItem>
              <SelectItem value="5+">5+ Years</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Session Preference */}
        <div>
          <Label htmlFor="reg-session" className="text-gray-700 font-medium mb-2">
            Session Preference *
          </Label>
          <Select value={formData?.sessionPreference ?? 'demo'} onValueChange={(value) => setFormData({ ...formData, sessionPreference: value })}>
            <SelectTrigger id="reg-session" className="border-gray-300 focus:border-blue-500 focus:ring-blue-500">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="demo">FREE Demo Session (Dec 28, 2025)</SelectItem>
              <SelectItem value="regular">Regular Training Program</SelectItem>
              <SelectItem value="both">Both Demo & Regular Program</SelectItem>
            </SelectContent>
          </Select>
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
              Registering...
            </>
          ) : (
            'Complete Registration'
          )}
        </Button>

        <p className="text-xs text-center text-gray-500 mt-4">
          By registering, you agree to receive training updates via email and WhatsApp.
        </p>
      </div>
    </motion.form>
  );
}
