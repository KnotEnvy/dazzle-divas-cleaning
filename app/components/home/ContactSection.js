import { Clock, MapPin, Phone, Shield } from 'lucide-react';
import ContactForm from '../ContactForm';

export default function ContactSection() {
  return (
    <section id="contact" className="bg-slate-900 py-12 text-white md:py-28">
      <div className="container mx-auto grid max-w-6xl gap-7 md:gap-10 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="min-w-0">
          <h2 className="section-title">Let&apos;s get your rental guest-ready</h2>
          <p className="mt-4 text-sm leading-relaxed sm:text-lead text-slate-200">
            Get your free quote within 24 hours. Same-day service available throughout Volusia County.
          </p>
          <div className="mt-5 space-y-3 md:mt-10 md:space-y-6">
            <h3 className="text-xl font-semibold mb-4">Get in touch</h3>

            <a href="tel:+13863015775" className="flex items-center space-x-4 hover:text-diva-pink-200 transition-all duration-300">
              <div className="shrink-0">
                <Phone className="w-6 h-6 text-diva-pink-300" />
              </div>
              <div className="min-w-0 text-left">
                <p className="font-semibold">For immediate service</p>
                <p className="text-xl sm:text-2xl font-semibold">Call (386) 301-5775</p>
                <p className="text-sm text-white/80">Available 7 days a week</p>
              </div>
            </a>

            <div className="flex items-center space-x-4">
              <div className="shrink-0">
                <MapPin className="w-6 h-6 text-diva-pink-300" />
              </div>
              <div className="min-w-0 text-left">
                <p className="font-semibold">Service area</p>
                <p className="text-lg font-medium">All of Volusia County</p>
                <p className="text-sm text-white/80">Daytona Beach · Ormond Beach · New Smyrna Beach · Port Orange · Ormond-by-the-Sea</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="shrink-0">
                <Clock className="w-6 h-6 text-diva-pink-300" />
              </div>
              <div className="min-w-0 text-left">
                <p className="font-semibold">Response time</p>
                <p className="text-lg font-medium">Same-day service</p>
                <p className="text-sm text-white/80">Emergency turnovers in 2–4 hours</p>
              </div>
            </div>
          </div>
          <div className="mt-6 border-t border-white/20 pt-5">
            <div className="flex items-center space-x-4 mb-4">
              <Shield className="w-8 h-8 text-diva-pink-300" />
              <h3 className="text-xl font-semibold">100% satisfaction guarantee</h3>
            </div>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
              If you&apos;re not completely satisfied with our service, we&apos;ll return the next day and re-clean for free.
              Your guest reviews are our priority.
            </p>
          </div>
        </div>
        <div className="min-w-0">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
