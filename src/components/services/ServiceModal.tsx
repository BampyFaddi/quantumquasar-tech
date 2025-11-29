'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Service {
  id: string;
  icon: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  startingPrice?: number;
  deliveryTime: string;
  category: 'software' | 'security' | 'solar' | 'networking' | 'consulting';
  detailedDescription?: string;
  useCases?: string[];
  benefits?: string[];
  technologies?: string[];
}

interface ServiceModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
}

// USING YOUR NEW DOWNLOADED IMAGES + EXISTING ONES
const serviceImages = {
  'software-engineering': [
    '/images/services/software-development.jpg',
    '/images/services/cloud-architecture.jpg',  
    '/images/services/tech-consulting-meeting.jpg'
  ],
  'mobile-development': [
    '/images/services/app-development.jpg',
    '/images/services/ui-ux-design.jpg',
    '/images/services/african-mobile-developer.jpg'
  ],
  'api-architecture': [
    '/images/services/api-integration.jpg',
    '/images/services/cloud-architecture.jpg',
    '/images/services/tech-consulting-meeting.jpg'
  ],
  'biometric-security': [
    '/images/services/biometric-security.jpg',
    '/images/services/surveillance-system.jpg',  
    '/images/services/african-tech-team.jpg'
  ],
  'smart-surveillance': [
    '/images/services/surveillance-system.jpg',
    '/images/services/biometric-security.jpg',
    '/images/services/african-tech-team.jpg'
  ],
  'solar-energy': [
    '/images/services/tech-consulting-meeting.jpg',
    '/images/services/african-tech-team.jpg',
    '/images/services/african-software-developers.jpg'
  ],
  'network-infrastructure': [
    '/images/services/network-setup.jpg',
    '/images/services/cloud-architecture.jpg',
    '/images/services/african-tech-team.jpg'
  ],
  'system-architecture': [
    '/images/services/cloud-architecture.jpg',
    '/images/services/tech-consulting-meeting.jpg',
    '/images/services/african-tech-team.jpg'
  ]
};

export default function ServiceModal({ service, isOpen, onClose }: ServiceModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen || !service) return null;

  const images = serviceImages[service.id as keyof typeof serviceImages] || [
    '/images/services/tech-consulting-meeting.jpg',
    '/images/services/african-tech-team.jpg',
    '/images/services/african-software-developers.jpg'
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  // Fallback for any broken images
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = '/images/services/tech-consulting-meeting.jpg';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative">
          {/* Image Carousel */}
          <div className="relative h-64 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-2xl overflow-hidden">
            <img
              src={images[currentImageIndex]}
              alt={service.title}
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
            
            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 transition"
            >
              ←
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 transition"
            >
              →
            </button>
            
            {/* Image Indicators */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 transition"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-8">
          {/* Service Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center space-x-4">
              <div className="text-4xl">{service.icon}</div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">{service.title}</h2>
                <p className="text-xl text-blue-600 font-semibold">{service.tagline}</p>
              </div>
            </div>
            {service.startingPrice && (
              <div className="text-right">
                <div className="text-3xl font-bold text-blue-600">${service.startingPrice}</div>
                <div className="text-sm text-gray-500">starting price</div>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Service Overview</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              {service.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Features */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">What's Included</h3>
              <div className="space-y-3">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <span className="text-green-500 text-lg mt-1">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Service Details */}
            <div className="space-y-6">
              {/* Delivery Time */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Delivery Timeline</h4>
                <div className="bg-blue-50 text-blue-800 px-4 py-3 rounded-lg">
                  <span className="font-semibold">{service.deliveryTime}</span> from project start
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Technologies We Use</h4>
                <div className="flex flex-wrap gap-2">
                  {service.category === 'software' && (
                    <>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">React/Next.js</span>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">Node.js</span>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">AWS/Azure</span>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">PostgreSQL</span>
                    </>
                  )}
                  {service.category === 'security' && (
                    <>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">Biometric Sensors</span>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">AI Analytics</span>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">Cloud Monitoring</span>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">Mobile Access</span>
                    </>
                  )}
                  {service.category === 'solar' && (
                    <>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">Solar Panels</span>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">Battery Storage</span>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">Smart Inverters</span>
                      <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">Monitoring Systems</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons - FIXED QUOTE BUTTON */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-8 border-t border-gray-200">
            <a 
              href={`https://wa.me/254712345678?text=Hi! I'm interested in your ${service.title} service. Can we discuss?`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-green-600 text-white text-center py-4 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              💬 Chat on WhatsApp
            </a>
            <Link 
              href="/contact"
              className="flex-1 bg-blue-600 text-white text-center py-4 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              📧 Request Custom Quote
            </Link>
            <button 
              onClick={onClose}
              className="flex-1 border-2 border-gray-300 text-gray-700 py-4 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              Continue Browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}