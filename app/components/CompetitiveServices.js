// app/components/CompetitiveServices.js

"use client";

import { useState } from 'react';
import { REVIEW_GUARANTEE } from './home/guarantee';
import { MotionConfig, motion } from 'framer-motion';
import Image from 'next/image';
import { 
  ArrowRight, Star, Shield, Clock, CheckCircle, Phone, Award, Users, 
  TrendingUp, MapPin, Calendar, Sparkles, Home, Building, Zap, X,
  ChevronRight, Play, ExternalLink, MessageCircle, Mail, ChevronDown
} from 'lucide-react';

const CompetitiveServicesPage = ({ onClose, lastYear }) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Competitive positioning against others
  const competitorComparison = {
    "Regular House Cleaners": {
      approach: "One-size-fits-all cleaning",
      time: "4–6 hours",
      focus: "Basic cleaning tasks",
      guarantee: "Standard satisfaction",
      expertise: "General residential",
      pricing: "$80–100",
      availability: "Limited scheduling",
      icon: "❌",
      color: "text-red-500"
    },
    "Corporate Chains (Cleaning Authority)": {
      approach: "Rotation system for all homes",
      time: "3–5 hours",
      focus: "Checklist completion",
      guarantee: "Corporate policies",
      expertise: "Volume-based service",
      pricing: "$90–120",
      availability: "Standard business hours",
      icon: "⚠️",
      color: "text-yellow-500"
    },
    "Dazzle Divas": {
      approach: "Vacation rental specialization",
      time: "2–4 hours",
      focus: "Guest-ready standards",
      guarantee: "Your reviews guaranteed",
      expertise: "Hospitality industry experts",
      pricing: "$100–180",
      availability: "24/7 emergency service",
      icon: "✨",
      color: "text-green-500"
    }
  };

  const detailedServices = [
    {
      id: 'vacation-rental-turnover',
      icon: Calendar,
      title: "Vacation rental turnover",
      subtitle: "Our signature specialty",
      shortDescription: "2–4 hour guest-ready guarantee with hospitality standards",
      price: "Starting at $100",
      duration: "2–4 hours",
      guarantee: "Guest review protection",
      availability: "Same-day available",
      badge: "Most Popular",
      description: "While other cleaning services treat your vacation rental like a regular house, we understand that your guest reviews and booking success depend on hospitality-grade cleanliness. Every surface, every detail, every amenity is prepared to hospitality industry standards.",
      detailedFeatures: [
        {
          category: "Guest experience focus",
          items: [
            "Welcome area staging and presentation",
            "Guest amenity verification and restocking",
            "Bathroom spa-like preparation",
            "Kitchen fully stocked and sanitized",
            "Living areas arranged for comfort and photos"
          ]
        },
        {
          category: "Review protection",
          items: [
            "Photo documentation of completed work", 
            "Guest-ready checklist verification",
            "Issue identification and resolution",
            "Follow-up within 24 hours of guest arrival",
            "Re-clean guarantee if review mentions cleanliness"
          ]
        },
        {
          category: "Property management",
          items: [
            "Maintenance issue reporting",
            "Inventory tracking and alerts",
            "Damage assessment and documentation", 
            "Key management and security checks",
            "Utility and appliance functionality verification"
          ]
        }
      ],
      competitiveAdvantages: [
        "50% faster than traditional cleaning services",
        "Guest review protection guarantee (unique in market)",
        "Hospitality-trained staff vs house cleaning staff", 
        "Emergency same-day availability",
        "Photo verification of completed work",
        "Property management integration"
      ],
      idealFor: [
        "Airbnb and VRBO hosts",
        "Property management companies",
        "Luxury vacation rental owners",
        "High-turnover properties",
        "Properties with strict guest standards",
        "Hosts focused on 5-star reviews"
      ]
    },
    {
      id: 'emergency-service',
      icon: Zap,
      title: "Emergency same-day service",
      subtitle: "Unique to Volusia County",
      shortDescription: "Last-minute turnovers and disaster cleanup in 2–4 hours",
      price: "Standard rates apply",
      duration: "2–4 hours",
      guarantee: "Same response time",
      availability: "Around the clock, including holidays",
      badge: "Emergency Ready",
      description: "Unexpected checkout mess? Last-minute booking? Guest complaint about cleanliness? We're the only service in Volusia County with guaranteed same-day emergency turnovers. When your reviews and revenue are on the line, we respond immediately.",
      detailedFeatures: [
        {
          category: "Emergency response",
          items: [
            "2-hour response goal",
            "Any emergency fee quoted before dispatch",
            "Available 365 days per year",
            "Holiday and weekend availability",
            "Storm damage cleanup coordination",
            "Guest complaint immediate resolution"
          ]
        },
        {
          category: "Disaster recovery",
          items: [
            "Water damage cleanup and restoration prep",
            "Post-party intensive cleaning",
            "Pet damage remediation", 
            "Appliance malfunction cleanup",
            "HVAC and plumbing incident cleanup"
          ]
        },
        {
          category: "Last-minute bookings",
          items: [
            "Same-day booking preparation",
            "Rush turnover without quality compromise",
            "Immediate availability confirmation",
            "Real-time progress updates via text",
            "Photo confirmation upon completion"
          ]
        }
      ],
      competitiveAdvantages: [
        "Only round-the-clock emergency service in Volusia County",
        "No same-day surcharge",
        "2-hour response goal",
        "Disaster cleanup expertise",
        "Insurance claim support and documentation",
        "Direct communication with property managers"
      ],
      idealFor: [
        "High-volume rental managers",
        "Luxury properties with strict standards",
        "Properties in hurricane-prone areas",
        "Hosts with frequent last-minute bookings",
        "Property managers with multiple units",
        "Commercial vacation rental operations"
      ]
    },
    {
      id: 'property-management',
      icon: Building,
      title: "Property management packages",
      subtitle: "Multi-property specialists",
      shortDescription: "Bulk services and dedicated support for rental portfolios",
      price: "Volume pricing, quoted within 24 hours",
      duration: "Varies by portfolio",
      guarantee: "Portfolio performance tracking",
      availability: "Priority scheduling",
      badge: "Pro Service",
      description: "Managing multiple vacation rentals requires a different approach than single-property owners. We provide dedicated account management, volume pricing, priority scheduling, and performance tracking specifically designed for property management companies and multi-unit owners.",
      detailedFeatures: [
        {
          category: "Account management",
          items: [
            "Dedicated account manager assigned",
            "Direct communication line for urgent issues",
            "Monthly portfolio performance reviews",
            "Seasonal planning and preparation",
            "Custom service protocols per property"
          ]
        },
        {
          category: "Operational efficiency",
          items: [
            "Priority scheduling across all properties",
            "Volume discounts: 10% off at 3–5 properties, 15% off at 6–15",
            "Centralized billing and reporting",
            "Property-specific checklists and requirements",
            "Staff continuity - same teams per property"
          ]
        },
        {
          category: "Performance tracking",
          items: [
            "Monthly cleanliness and maintenance reports",
            "Guest satisfaction tracking by property",
            "Cost per booking and ROI analysis",
            "Maintenance issue trend identification",
            "Inventory management and restocking alerts"
          ]
        }
      ],
      competitiveAdvantages: [
        "Volume discounts of up to 15%, with custom pricing at 16+ properties",
        "Dedicated account management (competitors don't offer)",
        "Portfolio-wide performance tracking and reporting",
        "Priority scheduling guarantees",
        "Staff continuity and property familiarity",
        "Integration with property management software"
      ],
      idealFor: [
        "Property management companies",
        "Real estate investment firms",
        "Multi-unit vacation rental owners",
        "Corporate housing providers",
        "Hotel and resort partnerships",
        "Franchise vacation rental operators"
      ]
    },
    {
      id: 'deep-clean-reset',
      icon: Sparkles,
      title: "Deep clean & seasonal reset",
      subtitle: "Beyond basic deep cleaning",
      shortDescription: "Complete property refresh with staging and photography prep",
      price: "Starting at $200",
      duration: "4–6 hours",
      guarantee: "Move-in ready standard",
      availability: "Scheduled in advance",
      badge: "Seasonal Special",
      description: "More than deep cleaning - we completely reset and refresh your vacation rental for the new season. This includes deep cleaning, maintenance check, seasonal decor updates, guest amenity restocking, and photography-ready staging.",
      detailedFeatures: [
        {
          category: "Complete deep clean",
          items: [
            "Every surface cleaned and sanitized",
            "All appliances deep cleaned inside and out",
            "Windows, screens, and tracks detailed",
            "Baseboards, ceiling fans, light fixtures",
            "Carpet deep cleaning or floor refinishing prep"
          ]
        },
        {
          category: "Property reset & staging",
          items: [
            "Seasonal decor installation and arrangement",
            "Guest amenity complete restocking",
            "Linen and towel inventory refresh",
            "Kitchen and bathroom supply restocking",
            "Living area staging for optimal photos"
          ]
        },
        {
          category: "Maintenance integration",
          items: [
            "Comprehensive property condition assessment",
            "Maintenance issue identification and reporting",
            "Vendor coordination for repairs if needed",
            "Safety equipment check and replacement",
            "Utility and system functionality verification"
          ]
        }
      ],
      competitiveAdvantages: [
        "Staging and photography preparation included", 
        "Seasonal decor and amenity refresh",
        "Maintenance assessment and coordination",
        "Move-in ready guarantee",
        "Guest amenity restocking service",
        "Property value enhancement focus"
      ],
      idealFor: [
        "New vacation rental setups",
        "Seasonal property refreshes",
        "Properties needing photography updates",
        "Post-renovation cleanup and staging",
        "Properties returning from long-term rentals",
        "Annual deep clean and reset service"
      ]
    }
  ];

  const [selectedService, setSelectedService] = useState(detailedServices[0]);

  const whyChooseDazzleDivas = [
    {
      icon: Award,
      title: "Vacation rental specialists",
      description: "Unlike general cleaners, we understand guest expectations, hospitality standards, and what creates 5-star reviews.",
      stat: "98% guest satisfaction vs 78% industry average"
    },
    {
      icon: Clock,
      title: "Fastest turnovers in market",
      description: "2–4 hour guaranteed turnovers vs 4–8 hours from competitors. Your property is ready when guests arrive.",
      stat: "50% faster than traditional services"
    },
    {
      icon: Shield,
      title: "Review protection guarantee",
      description: REVIEW_GUARANTEE,
      stat: `Zero negative cleanliness reviews in ${lastYear}`
    },
    {
      icon: Zap,
      title: "Emergency availability",
      description: "Last-minute booking? Checkout disaster? We're the only service with true emergency availability in Volusia County.",
      stat: "2-hour emergency response time"
    },
    {
      icon: TrendingUp,
      title: "Proven revenue impact",
      description: "Clean, well-maintained properties book for 15–20% higher rates and get more bookings. We're an investment, not an expense.",
      stat: "~20% average revenue increase reported by hosts"
    },
    {
      icon: Users,
      title: "Hospitality industry training",
      description: "Our team is trained in hospitality standards, not just house cleaning. We think like hotel housekeepers, not house cleaners.",
      stat: "500+ hours of specialized training per team member"
    }
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="h-full overflow-y-auto overscroll-contain bg-white">
      <div className="min-h-screen bg-white">
        
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md shadow-lg z-40">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Image src="/images/Divas_logo-pink.jpg" alt="Dazzle Divas" width={40} height={40} className="h-10 w-10 rounded-full" />
                <div>
                  <h2 className="font-display text-xl font-normal text-slate-900">Our services</h2>
                  <p className="hidden text-xs text-slate-600 sm:block">Vacation Rental Cleaning Specialists</p>
                </div>
              </div>
              
              <div className="flex items-center gap-1 sm:gap-4">
                <a href="tel:+13863015775" className="inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-diva-pink-700 px-4 text-sm font-semibold text-white">
                  Call<span className="hidden sm:inline">&nbsp;(386) 301-5775</span>
                </a>
                <button 
                  onClick={onClose}
                  aria-label="Close service comparison"
                  className="p-3 hover:bg-slate-100 rounded-full transition-colors duration-200"
                >
                  <X className="w-5 h-5 text-slate-600" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-50 border-b border-slate-200">
          <div className="container mx-auto px-6">
            <div className="flex space-x-8 overflow-x-auto">
              <button
                onClick={() => setActiveTab('overview')}
                className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 ${
                  activeTab === 'overview' 
                    ? 'border-pink-600 text-pink-700'
                    : 'border-transparent text-slate-600 hover:text-slate-700'
                }`}
              >
                Service Overview
              </button>
              <button
                onClick={() => setActiveTab('comparison')}
                className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 ${
                  activeTab === 'comparison' 
                    ? 'border-pink-600 text-pink-700'
                    : 'border-transparent text-slate-600 hover:text-slate-700'
                }`}
              >
                vs Competition
              </button>
              <button
                onClick={() => setActiveTab('details')}
                className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 ${
                  activeTab === 'details' 
                    ? 'border-pink-600 text-pink-700'
                    : 'border-transparent text-slate-600 hover:text-slate-700'
                }`}
              >
                Service Details
              </button>
              <button
                onClick={() => setActiveTab('why-us')}
                className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 ${
                  activeTab === 'why-us' 
                    ? 'border-pink-600 text-pink-700'
                    : 'border-transparent text-slate-600 hover:text-slate-700'
                }`}
              >
                Why Choose Us
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 py-12">
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h2 className="section-title text-slate-900 mb-6">
                  Vacation rental cleaning done right
                </h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  While other services treat your rental like a regular house, we understand that <strong>your guest reviews depend on perfection.</strong>
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                {detailedServices.map((service, index) => (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6"
                  >
                    <div className="eyebrow mb-4">
                      {service.badge}
                    </div>

                    <div className="mb-4 flex items-start space-x-3 md:min-h-24">
                      <service.icon className="size-5 shrink-0 text-diva-pink-700" aria-hidden />
                      <div>
                        <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
                        <p className="text-sm text-slate-600">{service.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-slate-600 mb-4 text-sm leading-relaxed">{service.shortDescription}</p>

                    <div className="mb-3 mt-auto space-y-2">
                      <div className="flex justify-between gap-2 text-sm [&>span:last-child]:text-right">
                        <span className="text-slate-600">Price:</span>
                        <span className="font-semibold text-slate-900">{service.price}</span>
                      </div>
                      <div className="flex justify-between gap-2 text-sm [&>span:last-child]:text-right">
                        <span className="text-slate-600">Duration:</span>
                        <span className="font-semibold text-slate-900">{service.duration}</span>
                      </div>
                      <div className="flex justify-between gap-2 text-sm [&>span:last-child]:text-right">
                        <span className="text-slate-600">Availability:</span>
                        <span className="font-semibold text-slate-900">{service.availability}</span>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        setSelectedService(service);
                        setActiveTab('details');
                      }}
                      className="inline-flex min-h-11 items-center gap-2 self-start font-semibold text-diva-pink-700 hover:underline"
                    >
                      View details <ArrowRight size={17} aria-hidden />
                    </button>
                  </motion.div>
                ))}
              </div>

              {/* CTA Section */}
              <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white text-center">
                <h3 className="section-title mb-4">
                  Let&apos;s get your rental guest-ready
                </h3>
                <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                  Join the Volusia County hosts who trust Dazzle Divas for guest-ready properties.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="#contact" onClick={onClose} className="quote-link">Get a free quote</a>
                  <a
                    href="tel:+13863015775"
                    className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-5 font-semibold hover:bg-white/10"
                  >
                    Call (386) 301-5775
                  </a>
                </div>
              </div>
            </motion.div>
          )}

          {/* Comparison Tab */}
          {activeTab === 'comparison' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h2 className="section-title text-slate-900 mb-6">
                  How we compare to other cleaning services
                </h2>
                <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                  See why vacation rental owners choose Dazzle Divas over house cleaners and corporate chains.
                </p>
              </div>

              {/* Comparison table */}
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden mb-12">
                <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Cleaning service comparison">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Service Type</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Approach</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Time</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Pricing</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Availability</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Expertise</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {Object.entries(competitorComparison).map(([type, details]) => (
                        <tr key={type} className={type === "Dazzle Divas" ? "bg-green-50" : ""}>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg" aria-hidden="true">{type === 'Dazzle Divas' ? '✓' : (type.startsWith('Corporate') ? '△' : '✗')}</span>
                              <span className={`font-semibold ${type === "Dazzle Divas" ? "text-slate-900" : "text-slate-700"}`}>
                                {type}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{details.approach}</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{details.time}</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{details.pricing}</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{details.availability}</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{details.expertise}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Key differentiators */}
              <div className="grid md:grid-cols-3 gap-8">
                <div className="rounded-2xl border border-diva-sand-200 bg-diva-sand-100 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Compared with house cleaners</h3>
                  <ul className="space-y-2">
                    {[
                      "Vacation rental specialization vs general cleaning",
                      "Guest experience focus vs basic cleaning",
                      "Hospitality standards vs residential standards",
                      "Review protection guarantee vs standard service",
                      "Emergency availability vs scheduled only"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-pink-600 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-900">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-diva-sand-200 bg-diva-sand-100 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Compared with corporate chains</h3>
                  <ul className="space-y-2">
                    {[
                      "Local ownership and accountability",
                      "Flexible service vs rigid corporate policies",
                      "Personal relationships vs call centers", 
                      "Emergency response vs standard scheduling",
                      "Competitive pricing vs corporate overhead"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-900">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-diva-sand-200 bg-diva-sand-100 p-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-4">Unique advantages</h3>
                  <ul className="space-y-2">
                    {[
                      "Only round-the-clock emergency service in Volusia County",
                      "Guest review protection guarantee",
                      "Property management integration",
                      "Photo verification of completed work",
                      "Revenue impact focus vs cost focus"
                    ].map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-green-700 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-900">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {/* Service Details Tab */}
          {activeTab === 'details' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Service selector */}
                <div className="lg:col-span-1">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Select service</h3>
                  <div className="space-y-2">
                    {detailedServices.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => setSelectedService(service)}
                        className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                          selectedService.id === service.id
                            ? 'border-pink-300 bg-pink-50 text-slate-900'
                            : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <service.icon className="size-5 shrink-0 text-diva-pink-700" aria-hidden />
                          <div>
                            <p className="font-semibold text-sm">{service.title}</p>
                            <p className="text-xs text-slate-600">{service.price}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Service details */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <selectedService.icon className="size-5 shrink-0 text-diva-pink-700" aria-hidden />
                      <div>
                        <h2 className="section-title text-slate-900">{selectedService.title}</h2>
                        <p className="text-slate-600">{selectedService.subtitle}</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-8">
                      <div className="bg-slate-50 rounded-lg p-4">
                        <p className="text-sm text-slate-600">Starting Price</p>
                        <p className="text-lg font-semibold text-slate-900">{selectedService.price}</p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-4">
                        <p className="text-sm text-slate-600">Duration</p>
                        <p className="text-lg font-semibold text-slate-900">{selectedService.duration}</p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-4">
                        <p className="text-sm text-slate-600">Availability</p>
                        <p className="text-lg font-semibold text-slate-900">{selectedService.availability}</p>
                      </div>
                    </div>

                    <div className="prose max-w-none mb-8">
                      <p className="text-slate-600 leading-relaxed">{selectedService.description}</p>
                    </div>

                    {/* Detailed features */}
                    <div className="space-y-6 mb-8">
                      <h3 className="text-lg font-semibold text-slate-900">What&apos;s included</h3>
                      {selectedService.detailedFeatures.map((category, index) => (
                        <div key={index} className="border border-slate-200 rounded-lg p-4">
                          <h4 className="font-semibold text-slate-900 mb-3">{category.category}</h4>
                          <ul className="grid md:grid-cols-2 gap-2">
                            {category.items.map((item, itemIndex) => (
                              <li key={itemIndex} className="flex items-start space-x-2 text-sm">
                                <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                                <span className="text-slate-700">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {/* Competitive advantages */}
                    <div className="bg-diva-sand-100 rounded-xl p-6 mb-8">
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">What sets this service apart</h3>
                      <div className="grid md:grid-cols-2 gap-3">
                        {selectedService.competitiveAdvantages.map((advantage, index) => (
                          <div key={index} className="flex items-start space-x-2">
                            <Star className="w-4 h-4 text-pink-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-slate-700">{advantage}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Ideal for */}
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-4">Ideal for</h3>
                      <div className="grid md:grid-cols-3 gap-2">
                        {selectedService.idealFor.map((type, index) => (
                          <div key={index} className="bg-slate-100 rounded-lg px-3 py-2">
                            <span className="text-sm font-medium text-slate-700">{type}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Why Choose Us Tab */}
          {activeTab === 'why-us' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-12">
                <h2 className="section-title text-slate-900 mb-6">
                  Why hosts switch to Dazzle Divas
                </h2>
                  <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                    We&apos;re not just cleaners - we&apos;re vacation rental success partners who understand the hospitality business.
                  </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {whyChooseDazzleDivas.map((benefit, index) => (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="mb-4 inline-flex size-12 items-center justify-center rounded-full bg-diva-sand-100">
                      <benefit.icon className="size-6 text-diva-pink-700" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">{benefit.title}</h3>
                    <p className="text-slate-600 mb-4 leading-relaxed">{benefit.description}</p>
                    <div className="rounded-lg border-l-4 border-diva-pink-600 bg-slate-50 p-3">
                      <p className="text-sm font-semibold text-slate-800">{benefit.stat}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Final CTA */}
              <div className="mt-16 text-center">
                <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white">
                  <h3 className="section-title mb-4">
                    Experience the Dazzle Divas difference
                  </h3>
                  <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
                    Join the Volusia County hosts who&apos;ve transformed their properties and increased their revenue with our specialized services.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="#contact" onClick={onClose} className="quote-link">Get a free quote</a>
                    <a
                      href="tel:+13863015775"
                      className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-5 font-semibold hover:bg-white/10"
                    >
                      Call (386) 301-5775
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>
      </div>
    </MotionConfig>
  );
};

export default CompetitiveServicesPage;
