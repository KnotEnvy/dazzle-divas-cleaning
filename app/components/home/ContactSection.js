import { Clock, MapPin, Phone, Shield } from 'lucide-react';
import ContactForm from '../ContactForm';

export default function ContactSection() {
  return (
    <section id="contact" className="bg-slate-900 py-20 text-white md:py-28">
      <div className="container mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="min-w-0">
          <h2 className="section-title">Ready to Transform Your Vacation Rental?</h2>
          <p className="mt-5 text-lead text-slate-200">
            Get your free quote within 24 hours. Same-day service available throughout Volusia County.
          </p>
          <div className="mt-10 space-y-6">
            <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>

            <a href="tel:+13863015775" className="flex items-center space-x-4 hover:text-diva-pink-200 transition-all duration-300">
              <div className="shrink-0">
                <Phone className="w-6 h-6 text-diva-pink-300" />
              </div>
              <div className="min-w-0 text-left">
                <p className="font-semibold">Call for Immediate Service</p>
                <p className="text-xl sm:text-2xl font-bold">(386) 301-5775</p>
                <p className="text-sm text-white/80">Available 7 days a week</p>
              </div>
            </a>

            <div className="flex items-center space-x-4">
              <div className="shrink-0">
                <MapPin className="w-6 h-6 text-diva-pink-300" />
              </div>
              <div className="min-w-0 text-left">
                <p className="font-semibold">Service Area</p>
                <p className="text-lg font-medium">All of Volusia County</p>
                <p className="text-sm text-white/80">Daytona Beach • Ormond Beach • New Smyrna Beach • Port Orange • Ormond-by-the-Sea • Plus More!</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="shrink-0">
                <Clock className="w-6 h-6 text-diva-pink-300" />
              </div>
              <div className="min-w-0 text-left">
                <p className="font-semibold">Response Time</p>
                <p className="text-lg font-medium">Same Day Service</p>
                <p className="text-sm text-white/80">Emergency turnovers in 2-4 hours</p>
              </div>
            </div>
          </div>
        </div>
        <div className="min-w-0 text-center">
          <ContactForm />
        </div>
        <div className="border-t border-white/20 pt-10 text-center lg:col-span-2">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <Shield className="w-8 h-8 text-diva-pink-300" />
            <h3 className="text-xl font-bold">100% Satisfaction Guarantee</h3>
          </div>
          <p className="mx-auto max-w-2xl text-white/90">
            If you&apos;re not completely satisfied with our service, we&apos;ll return the next day and re-clean for free.
            Your guest reviews are our priority.
          </p>
        </div>
      </div>
    </section>
  );
}
