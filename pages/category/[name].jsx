import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArrowLeft, Star, MapPin, Clock, DollarSign } from 'lucide-react';
import BookingModal from '../../components/BookingModal';

const ALL_PROVIDERS = [
  {
    id: 'p1',
    name: 'Downtown Dental Center',
    category: 'Dental',
    categories: ['dental'],
    address: '145 Broadway, New York',
    rating: 4.8,
    reviewCount: 342,
    distance: 0.5,
    services: [
      { name: 'Exam & X-rays', price: 120, duration: 60, description: 'Comprehensive dental examination including digital X-rays.' },
      { name: 'Cleaning', price: 110, duration: 50, description: 'Professional teeth cleaning.' },
      { name: 'Teeth Whitening', price: 350, duration: 90, description: 'Professional whitening treatment.' }
    ]
  },
  {
    id: 'p2',
    name: 'Midtown Primary Care',
    category: 'Primary Care',
    categories: ['medical', 'urgent'],
    address: '612 5th Ave, New York',
    rating: 4.7,
    reviewCount: 218,
    distance: 1.2,
    services: [
      { name: 'New Patient Visit', price: 130, duration: 45, description: 'Comprehensive physical examination.' },
      { name: 'Follow-up', price: 90, duration: 30, description: 'Follow-up visit.' },
      { name: 'Annual Physical', price: 150, duration: 60, description: 'Complete annual physical.' }
    ]
  },
  {
    id: 'p3',
    name: 'Glow Dermatology',
    category: 'Dermatology',
    categories: ['skincare', 'medical'],
    address: '234 Park Ave, New York',
    rating: 4.9,
    reviewCount: 456,
    distance: 0.8,
    services: [
      { name: 'Skin Consultation', price: 150, duration: 45, description: 'Comprehensive skin assessment.' },
      { name: 'Acne Treatment', price: 200, duration: 60, description: 'Professional acne treatment.' },
      { name: 'Botox', price: 500, duration: 30, description: 'Cosmetic botox injections.' }
    ]
  },
  {
    id: 'p4',
    name: 'Zen Wellness Center',
    category: 'Wellness',
    categories: ['wellness'],
    address: '567 Madison Ave, New York',
    rating: 4.6,
    reviewCount: 189,
    distance: 1.5,
    services: [
      { name: 'Massage Therapy', price: 120, duration: 60, description: 'Relaxing full-body massage.' },
      { name: 'Acupuncture', price: 100, duration: 45, description: 'Traditional acupuncture treatment.' },
      { name: 'Yoga Class', price: 30, duration: 60, description: 'Group yoga session.' }
    ]
  },
  {
    id: 'p5',
    name: 'QuickCare Urgent Care',
    category: 'Urgent Care',
    categories: ['urgent', 'medical'],
    address: '890 3rd Ave, New York',
    rating: 4.5,
    reviewCount: 312,
    distance: 0.6,
    services: [
      { name: 'Urgent Visit', price: 150, duration: 30, description: 'Same-day urgent care visit.' },
      { name: 'X-Ray', price: 200, duration: 20, description: 'Diagnostic X-ray imaging.' },
      { name: 'Lab Tests', price: 80, duration: 15, description: 'Basic lab work.' }
    ]
  },
  {
    id: 'p6',
    name: 'HealthPlus Pharmacy',
    category: 'Pharmacy',
    categories: ['pharmacy'],
    address: '123 Broadway, New York',
    rating: 4.4,
    reviewCount: 267,
    distance: 0.3,
    services: [
      { name: 'Prescription Fill', price: 0, duration: 10, description: 'Standard prescription filling.' },
      { name: 'Flu Shot', price: 40, duration: 15, description: 'Annual flu vaccination.' },
      { name: 'Consultation', price: 50, duration: 20, description: 'Pharmacist consultation.' }
    ]
  }
];

const CATEGORY_INFO = {
  wellness: { title: 'Wellness Services', icon: '🧘', color: 'green' },
  medical: { title: 'Medical Care', icon: '❤️', color: 'blue' },
  dental: { title: 'Dental Services', icon: '🦷', color: 'yellow' },
  skincare: { title: 'Skincare & Dermatology', icon: '✨', color: 'purple' },
  urgent: { title: 'Urgent Care', icon: '⚕️', color: 'red' },
  pharmacy: { title: 'Pharmacy & Prescriptions', icon: '💊', color: 'teal' }
};

export default function CategoryPage() {
  const router = useRouter();
  const { name } = router.query;
  const [bookingModal, setBookingModal] = useState({ isOpen: false, provider: null, service: null });

  const categoryKey = name?.toLowerCase();
  const categoryInfo = CATEGORY_INFO[categoryKey] || { title: 'Providers', icon: '🏥', color: 'gray' };
  const filteredProviders = ALL_PROVIDERS.filter(p => p.categories.includes(categoryKey));

  return (
    <>
      <Head><title>{categoryInfo.title} - Carrotly</title></Head>

      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-5xl mx-auto px-6 py-4">
            <Link href="/"><a className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors"><ArrowLeft className="w-5 h-5" /><span className="font-semibold">Back to Home</span></a></Link>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-2">
              <span className="text-5xl">{categoryInfo.icon}</span>
              <h1 className="text-3xl font-bold text-gray-900">{categoryInfo.title}</h1>
            </div>
            <p className="text-gray-600">Found {filteredProviders.length} provider{filteredProviders.length !== 1 ? 's' : ''} in this category</p>
          </div>

          {filteredProviders.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md border p-12 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No Providers Found</h2>
              <p className="text-gray-600 mb-6">We're working on adding more providers in this category.</p>
              <Link href="/"><a className="inline-block px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold">Browse All Providers</a></Link>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredProviders.map(provider => (
                <div key={provider.id} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-gradient-to-r from-orange-50 to-white p-6 border-b">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <Link href={`/provider/${provider.id}`}>
                          <a className="text-xl font-bold text-gray-900 mb-1 hover:text-orange-500 transition-colors block">{provider.name}</a>
                        </Link>
                        <span className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">{provider.category}</span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-yellow-500">
                          <Star className="w-5 h-5 fill-yellow-500" />
                          <span className="font-bold text-gray-900">{provider.rating}</span>
                        </div>
                        <span className="text-sm text-gray-600">{provider.distance} mi</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{provider.address}</span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-green-600" />
                      Services & Pricing
                    </h4>
                    <div className="space-y-3">
                      {provider.services.slice(0, 3).map((service, idx) => (
                        <button key={idx} onClick={() => setBookingModal({ isOpen: true, provider, service })} className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all cursor-pointer text-left">
                          <div>
                            <div className="font-medium text-gray-900">{service.name}</div>
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <Clock className="w-4 h-4" />
                              {service.duration} min
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-green-600">${service.price}</div>
                            <div className="text-xs text-orange-600 font-semibold mt-1">Click to Book →</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <BookingModal isOpen={bookingModal.isOpen} onClose={() => setBookingModal({ isOpen: false, provider: null, service: null })} provider={bookingModal.provider} service={bookingModal.service} />
      </div>
    </>
  );
}
