'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

const productImages = {
  1: [
    '/images/products/solar-installation-africa.jpg',
    '/images/services/solar-panel-installation.jpg',
    '/images/services/energy-management.jpg'
  ],
  2: [
    '/images/products/solar-farm-kenya.jpg',
    '/images/services/solar-panel-installation.jpg',
    '/images/services/energy-management.jpg'
  ],
  3: [
    '/images/products/biometric-security-system.jpg',
    '/images/services/biometric-security.jpg',
    '/images/services/access-control.jpg'
  ],
  4: [
    '/images/products/cctv-control-room.jpg',
    '/images/services/surveillance-system.jpg',
    '/images/services/ai-monitoring.jpg'
  ],
  5: [
    '/images/products/software-development-team.jpg',
    '/images/services/software-development.jpg',
    '/images/services/cloud-architecture.jpg'
  ],
  6: [
    '/images/products/mobile-app-development.jpg',
    '/images/services/app-development.jpg',
    '/images/services/ui-ux-design.jpg'
  ],
  7: [
    '/images/products/data-analytics-dashboard.jpg',
    '/images/services/cloud-architecture.jpg',
    '/images/services/api-integration.jpg'
  ],
  8: [
    '/images/products/access-control-panel.jpg',
    '/images/services/network-setup.jpg',
    '/images/services/security-audit.jpg'
  ]
};

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!isOpen || !product) return null;

  const images = productImages[product.id as keyof typeof productImages] || [product.image];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement;
    target.src = '/images/services/tech-consulting-meeting.jpg';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="relative">
          <div className="relative h-64 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-2xl overflow-hidden">
            <img
              src={images[currentImageIndex]}
              alt={product.title}
              className="w-full h-full object-cover"
              onError={handleImageError}
            />
            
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

          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-800 rounded-full p-2 transition"
          >
            ✕
          </button>
        </div>

        <div className="p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">{product.title}</h2>
              <p className="text-xl text-blue-600 font-semibold">{product.category}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">${product.price}</div>
              <div className="text-sm text-gray-500">starting price</div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Product Overview</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Features</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <span className="text-green-500 text-lg mt-1">✓</span>
                  <span className="text-gray-700">Premium quality components</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-500 text-lg mt-1">✓</span>
                  <span className="text-gray-700">Professional installation support</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-500 text-lg mt-1">✓</span>
                  <span className="text-gray-700">Warranty included</span>
                </div>
                <div className="flex items-start space-x-3">
                  <span className="text-green-500 text-lg mt-1">✓</span>
                  <span className="text-gray-700">24/7 technical support</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Delivery Timeline</h4>
                <div className="bg-blue-50 text-blue-800 px-4 py-3 rounded-lg">
                  <span className="font-semibold">2-4 weeks</span> from order confirmation
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Perfect For</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Commercial businesses</li>
                  <li>Residential installations</li>
                  <li>Enterprise security</li>
                  <li>Energy optimization</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 pt-8 border-t border-gray-200">
            <a 
              href={`https://wa.me/254712345678?text=Hi! I'm interested in your ${product.title}. Can we discuss pricing and installation?`}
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
              📧 Request Quote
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