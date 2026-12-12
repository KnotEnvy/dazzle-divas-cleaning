'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, X } from 'lucide-react';

const portfolioImages = [
  { src: "/images/livingroom_divas.jpg", title: "Luxury Living Spaces", category: "Living Areas", alt: "Spotless luxury living room after a Dazzle Divas vacation rental turnover in Volusia County" },
  { src: "/images/diningRoom_divas.jpg", title: "Elegant Dining Areas", category: "Dining", alt: "Elegant dining room cleaned and staged for guest arrival by Dazzle Divas Cleaning" },
  { src: "/images/bath2_divas.jpg", title: "Spa-Like Bathrooms", category: "Bathrooms", alt: "Sparkling spa-like bathroom deep cleaned by Dazzle Divas Cleaning in Daytona Beach" },
  { src: "/images/bath_divas.jpg", title: "Pristine Bathrooms", category: "Bathrooms", alt: "Pristine vacation rental bathroom with polished fixtures after professional cleaning" },
  { src: "/images/crabs_divas.jpg", title: "Coastal Bedrooms", category: "Bedrooms", alt: "Freshly made coastal-themed bedroom ready for Airbnb guests" },
  { src: "/images/swans2_divas.jpg", title: "Detail-Perfect Decor", category: "Decor", alt: "Hand-dusted decor and styled accents in a guest-ready vacation rental" },
  { src: "/images/backtard_divas.jpg", title: "Outdoor Spaces", category: "Exterior", alt: "Tidy outdoor patio and backyard of a Volusia County vacation rental" },
  { src: "/images/stairsOcean_divas.jpg", title: "Ocean Views", category: "Views", alt: "Clean oceanfront stairway with an Atlantic coast view in a Volusia County rental" },
  { src: "/images/elep_divas.jpg", title: "Styled Bedrooms", category: "Details", alt: "Styled guest bedroom with crisp linens, cleaned and staged for check-in" },
];

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <section id="portfolio" className="py-20 bg-diva-sand-50">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="section-title text-slate-900 mb-6">
              Our Dazzling Results
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              See why guests consistently rate these properties 5 stars. Every space is transformed into a welcoming, pristine environment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {portfolioImages.map((image, index) => {
              const isWide = index % 7 === 0 || index % 5 === 0;
              return (
                <motion.button
                  type="button"
                  key={image.src}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative group flex items-start text-left cursor-pointer rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ${
                    index % 7 === 0 ? 'md:col-span-2 md:row-span-2' :
                    index % 5 === 0 ? 'lg:col-span-2' : ''
                  }`}
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="relative w-full aspect-[4/3]">
                    <Image
                      src={image.src}
                      alt={image.alt || image.title}
                      fill
                      sizes={isWide
                        ? '(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 50vw'
                        : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw'}
                      className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-pink-500 text-xs px-2 py-1 rounded-full inline-block mb-2">{image.category}</div>
                    <span className="block font-bold text-lg">{image.title}</span>
                  </div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Portfolio CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <p className="text-slate-600 mb-6">Want your vacation rental to look this amazing?</p>
            <a href="#contact" className="quote-link">Transform My Property</a>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Expanded portfolio image"
            tabIndex={-1}
            onKeyDown={(e) => { if (e.key === 'Escape') setSelectedImage(null); }}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="relative max-w-4xl bg-white rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-[90vw] max-w-4xl h-[60vh]">
                <Image
                  src={selectedImage.src}
                  alt={selectedImage.alt || selectedImage.title}
                  fill
                  sizes="(min-width: 996px) 896px, 90vw"
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <div className="text-white">
                    <span className="bg-pink-500 px-2 py-1 rounded text-xs font-semibold">{selectedImage.category}</span>
                    <h3 className="text-2xl font-bold mt-2">{selectedImage.title}</h3>
                  </div>
                </div>
              </div>
              <button
                aria-label="Close image"
                autoFocus
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
