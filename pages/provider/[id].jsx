import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Clock, 
  DollarSign, 
  Shield, 
  Award,
  Phone
} from 'lucide-react';
import BookingModal from '../../components/BookingModal';

const PROVIDERS = [
  {
    id: 'p1',
    name: 'Downtown Dental Center',
    category: 'Dental',
    address: '145 Broadway, New York, NY 10013',
    rating: 4.8,
    reviewCount: 342,
    distance: 0.5,
    bio: 'Downtown Dental Center has been serving the New York community for over 15 years. We specialize in comprehensive dental care with a focus on patient comfort and cutting-edge technology.',
    credentials: ['DDS from NYU College of Dentistry', '15+ years experience', 'Member of American Dental Association'],
    insurance: ['Aetna', 'Blue Cross Blue Shield', 'Cigna', 'UnitedHealthcare', 'MetLife'],
    hours: {
      'Monday': '8:00 AM - 6:00 PM',
      'Tuesday': '8:00 AM - 6:00 PM',
      'Wednesday': '8:00 AM - 6:00 PM',
      'Thursday': '8:00 AM - 6:00 PM',
      'Friday': '8:00 AM - 4:00 PM',
      'Saturday': '9:00 AM - 2:00 PM',
      'Sunday': 'Closed'
    },
    services: [
      { name: 'Exam & X-rays', price: 120, duration: 60, description: 'Comprehensive dental examination including digital X-rays and oral cancer screening.' },
      { name: 'Cleaning', price: 110, duration: 50, description: 'Professional teeth cleaning to remove plaque, tartar, and stains.' },
      { name: 'Teeth Whitening', price: 350, duration: 90, description: 'Professional in-office whitening treatment for a brighter, whiter smile.' }
    ],
    reviews: [
      { author: 'Sarah M.', rating: 5, date: '2 weeks ago', text: 'Best dental experience I\'ve ever had! Dr. Chen and the staff were incredibly professional and made me feel comfortable throughout the entire visit.' },
      { author: 'Michael R.', rating: 5, date: '1 month ago', text: 'Very clean office, friendly staff, and they actually run on time. The transparent pricing is also a huge plus!' },
      { author: 'Jennifer L.', rating: 4, date: '2 months ago', text: 'Great service and thorough cleaning. The only downside was parking can be difficult in the area.' }
    ]
  },
  {
    id: 'p2',
    name: 'Midtown Primary Care',
    category: 'Primary Care',
    address: '612 5th Ave, New York, NY 10020',
    rating: 4.7,
    reviewCount: 218,
    distance: 1.2,
    bio: 'Midtown Primary Care provides comprehensive healthcare services for adults and families. Our experienced physicians focus on preventive care and building long-term relationships with patients.',
    credentials: ['MD from Columbia University', 'Board Certified in Internal Medicine', '12+ years experience'],
    insurance: ['Aetna', 'Blue Cross Blue Shield', 'Cigna', 'Oscar', 'Empire'],
    hours: {
      'Monday': '7:00 AM - 7:00 PM',
      'Tuesday': '7:00 AM - 7:00 PM',
      'Wednesday': '7:00 AM - 7:00 PM',
      'Thursday': '7:00 AM - 7:00 PM',
      'Friday': '7:00 AM - 5:00 PM',
      'Saturday': 'Closed',
      'Sunday': 'Closed'
    },
    services: [
      { name: 'New Patient Visit', price: 130, duration: 45, description: 'Comprehensive physical examination and health assessment for new patients.' },
      { name: 'Follow-up', price: 90, duration: 30, description: 'Follow-up visit for existing patients to review test results or ongoing treatment.' },
      { name: 'Annual Physical', price: 150, duration: 60, description: 'Complete annual physical examination including blood work and preventive screenings.' }
    ],
    reviews: [
      { author: 'David K.', rating: 5, date: '1 week ago', text: 'Dr. Patel is thorough, compassionate, and really listens. Highly recommend!' },
      { author: 'Emily W.', rating: 5, date: '3 weeks ago', text: 'Great experience! They were able to see me same-day when I was sick. Very responsive and caring staff.' },
      { author: 'Robert T.', rating: 4, date: '1 month ago', text: 'Good doctor and convenient location. Sometimes there\'s a bit of a wait, but the care is worth it.' }
    ]
  }
];

export default function ProviderProfile() {
  const router = useRouter();
  const { id } = router.query;
  const [bookingModal, setBookingModal] = useState({ isOpen: false, provider: null, service: null });

  const provider = PROVIDERS.find(p => p.id === id);

  if (!provider) {
    return <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Provider not found</h1>
        <Link href="/"><a className="text-orange-500 hover:text-orange-600">Return to search</a></Link>
      </div>
    </div>;
  }

  return (
    <>
      <Head><title>{provider.name} - Carrotly</title></Head>

      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-5xl mx-auto px-6 py-4">
            <Link href="/"><a className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors"><ArrowLeft className="w-5 h-5" /><span className="font-semibold">Back to Search</span></a></Link>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="bg-white rounded-lg shadow-lg border overflow-hidden mb-6">
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 h-32"></div>
            <div className="px-8 pb-8">
              <div className="flex items-start gap-6 -mt-16">
                <div className="w-32 h-32 bg-white rounded-lg border-4 border-white shadow-lg flex items-center justify-center text-4xl font-bold text-orange-500">{provider.name.charAt(0)}</div>
                <div className="flex-1 pt-20">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{provider.name}</h1>
                  <span className="inline-block bg-orange-100 text-orange-700 px-4 py-1 rounded-full text-sm font-semibold mb-3">{provider.category}</span>
                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="flex items-center gap-1"><Star className="w-5 h-5 fill-yellow-500 text-yellow-500" /><span className="font-bold text-gray-900">{provider.rating}</span><span className="text-sm">({provider.reviewCount} reviews)</span></div>
                    <div className="flex items-center gap-1"><MapPin className="w-4 h-4" /><span className="text-sm">{provider.distance} mi away</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg shadow-md border p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
                <p className="text-gray-700 leading-relaxed mb-4">{provider.bio}</p>
                <div className="space-y-2">{provider.credentials.map((cred, idx) => (<div key={idx} className="flex items-start gap-2"><Award className="w-5 h-5 text-orange-500 mt-0.5" /><span className="text-gray-700">{cred}</span></div>))}</div>
              </div>

              <div className="bg-white rounded-lg shadow-md border p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"><DollarSign className="w-6 h-6 text-green-600" />Services & Transparent Pricing</h2>
                <div className="space-y-4">{provider.services.map((service, idx) => (<div key={idx} className="border-2 border-gray-200 rounded-lg overflow-hidden hover:border-orange-300 transition-all"><div className="p-5"><div className="flex justify-between items-start mb-3"><div className="flex-1"><h3 className="font-bold text-lg text-gray-900 mb-1">{service.name}</h3><p className="text-gray-600 text-sm mb-2">{service.description}</p><div className="flex items-center gap-1 text-sm text-gray-600"><Clock className="w-4 h-4" />{service.duration} minutes</div></div><div className="text-right ml-4"><div className="text-3xl font-bold text-green-600">${service.price}</div><div className="text-xs text-gray-500">HSA/FSA eligible</div></div></div><button onClick={() => setBookingModal({ isOpen: true, provider, service })} className="w-full py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold transition-colors">Book This Service</button></div></div>))}</div>
              </div>

              <div className="bg-white rounded-lg shadow-md border p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Patient Reviews</h2>
                <div className="space-y-4">{provider.reviews.map((review, idx) => (<div key={idx} className="border-b last:border-b-0 pb-4 last:pb-0"><div className="flex items-center justify-between mb-2"><div className="flex items-center gap-2"><span className="font-semibold text-gray-900">{review.author}</span><div className="flex">{[...Array(5)].map((_, i) => (<Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`} />))}</div></div><span className="text-sm text-gray-500">{review.date}</span></div><p className="text-gray-700">{review.text}</p></div>))}</div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md border p-6">
                <h3 className="font-bold text-gray-900 mb-4">Location & Contact</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3"><MapPin className="w-5 h-5 text-orange-500 mt-0.5" /><div><div className="font-medium text-gray-900">Address</div><div className="text-sm text-gray-600">{provider.address}</div></div></div>
                  <div className="flex items-start gap-3"><Phone className="w-5 h-5 text-orange-500 mt-0.5" /><div><div className="font-medium text-gray-900">Phone</div><div className="text-sm text-gray-600">(555) 123-4567</div></div></div>
                  <button className="w-full py-2 border-2 border-orange-500 text-orange-500 rounded-lg hover:bg-orange-50 font-semibold transition-colors">Get Directions</button>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md border p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-orange-500" />Office Hours</h3>
                <div className="space-y-2">{Object.entries(provider.hours).map(([day, hours]) => (<div key={day} className="flex justify-between text-sm"><span className="font-medium text-gray-700">{day}</span><span className={hours === 'Closed' ? 'text-red-600' : 'text-gray-600'}>{hours}</span></div>))}</div>
              </div>

              <div className="bg-white rounded-lg shadow-md border p-6">
                <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2"><Shield className="w-5 h-5 text-orange-500" />Insurance Accepted</h3>
                <div className="flex flex-wrap gap-2">{provider.insurance.map((ins, idx) => (<span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">{ins}</span>))}</div>
              </div>
            </div>
          </div>
        </div>

        <BookingModal isOpen={bookingModal.isOpen} onClose={() => setBookingModal({ isOpen: false, provider: null, service: null })} provider={bookingModal.provider} service={bookingModal.service} />
      </div>
    </>
  );
}
