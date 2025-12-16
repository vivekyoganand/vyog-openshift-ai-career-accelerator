import { Navigation } from '@/components/navigation';
import { HeroSection } from '@/components/hero-section';
import { AboutSection } from '@/components/about-section';
import { ExpertiseSection } from '@/components/expertise-section';
import { TrainingSection } from '@/components/training-section';
import { ScheduleSection } from '@/components/schedule-section';
import { CorporateSection } from '@/components/corporate-section';
import { AchievementsSection } from '@/components/achievements-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { RegistrationForm } from '@/components/registration-form';
import { ContactForm } from '@/components/contact-form';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <TrainingSection />
      <ScheduleSection />
      <CorporateSection />
      <AchievementsSection />
      <TestimonialsSection />
      
      {/* Registration and Contact Section */}
      <section id="register" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Ready to <span className="gradient-text">Get Started?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Register for the FREE demo session or get in touch with us
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <RegistrationForm />
            <div id="contact">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
