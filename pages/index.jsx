import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Send, MapPin, Loader, Star, MessageSquare, Clock, DollarSign, ChevronDown, ChevronUp, Calendar } from 'lucide-react';
import BookingModal from '../components/BookingModal';

const MOCK_PROVIDERS = [
  {
    id: 'p1',
    name: 'Downtown Dental Center',
    category: 'Dental',
    address: '145 Broadway, New York',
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
      { 
        name: 'Exam & X-rays', 
        price: 120, 
        duration: 60,
        description: 'Comprehensive dental examination including digital X-rays and oral cancer screening.'
      },
      { 
        name: 'Cleaning', 
        price: 110, 
        duration: 50,
        description: 'Professional teeth cleaning to remove plaque, tartar, and stains.'
      },
      {
        name: 'Teeth Whitening',
        price: 350,
        duration: 90,
        description: 'Professional in-office whitening treatment for a brighter, whiter smile.'
      }
    ],
    reviews: [
      {
        author: 'Sarah M.',
        rating: 5,
        date: '2 weeks ago',
        text: 'Best dental experience I\'ve ever had! Dr. Chen and the staff were incredibly professional and made me feel comfortable throughout the entire visit.'
      },
      {
        author: 'Michael R.',
        rating: 5,
        date: '1 month ago',
        text: 'Very clean office, friendly staff, and they actually run on time. The transparent pricing is also a huge plus!'
      },
      {
        author: 'Jennifer L.',
        rating: 4,
        date: '2 months ago',
        text: 'Great service and thorough cleaning. The only downside was parking can be difficult in the area.'
      }
    ]
  },
  {
    id: 'p2',
    name: 'Midtown Primary Care',
    category: 'Primary Care',
    address: '612 5th Ave, New York',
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
      { 
        name: 'New Patient Visit', 
        price: 130, 
        duration: 45,
        description: 'Comprehensive physical examination and health assessment for new patients.'
      },
      { 
        name: 'Follow-up', 
        price: 90, 
        duration: 30,
        description: 'Follow-up visit for existing patients to review test results or ongoing treatment.'
      },
      {
        name: 'Annual Physical',
        price: 150,
        duration: 60,
        description: 'Complete annual physical examination including blood work and preventive screenings.'
      }
    ],
    reviews: [
      {
        author: 'David K.',
        rating: 5,
        date: '1 week ago',
        text: 'Dr. Patel is thorough, compassionate, and really listens. Highly recommend!'
      },
      {
        author: 'Emily W.',
        rating: 5,
        date: '3 weeks ago',
        text: 'Great experience! They were able to see me same-day when I was sick. Very responsive and caring staff.'
      },
      {
        author: 'Robert T.',
        rating: 4,
        date: '1 month ago',
        text: 'Good doctor and convenient location. Sometimes there\'s a bit of a wait, but the care is worth it.'
      }
    ]
  }
];

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [providers, setProviders] = useState([]);
  const [chatExpanded, setChatExpanded] = useState(false);
  const [bookingModal, setBookingModal] = useState({ isOpen: false, provider: null, service: null });

  useEffect(() => {
    setMessages([{
      role: 'assistant',
      content: "Hi! I'm Morgan, your AI health assistant. What do you need today?"
    }]);
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setLoading(true);

    const newMessages = [...messages, { role: 'user', content: userMessage }];
    setMessages(newMessages);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [
            {
              role: 'system',
              content: "You are Morgan, Carrotly's AI health assistant."
            },
            ...newMessages
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      });

      if (!response.ok) throw new Error('API error');

      const data = await response.json();
      const aiResponse = data.choices[0].message.content;

      const searchTerms = ['dentist', 'doctor', 'primary care', 'therapy'];
      if (searchTerms.some(term => userMessage.toLowerCase().includes(term))) {
        setProviders(MOCK_PROVIDERS);
      }

      setMessages([...newMessages, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      setMessages([...newMessages, {
        role: 'assistant',
        content: "I'm having trouble connecting."
      }]);
    } finally {
      setLoading(false);
    }
  };

  const latestMessage = messages[messages.length - 1];

  return (
    <>
      <Head>
        <title>Carrotly - Find Healthcare</title>
      </Head>

      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-5xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold">🥕 Carrotly</h1>
              <Link href="/appointments">
                <a className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold transition-colors">
                  <Calendar className="w-5 h-5" />
                  My Appointments
                </a>
              </Link>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              What can I help you with today?
            </h2>
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask me anything... (e.g., 'find a dentist')"
                className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 font-semibold flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader className="w-5 h-5 animate-spin" />
                    Searching
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Search
                  </>
                )}
              </button>
            </div>
          </div>

          {latestMessage && latestMessage.role === 'assistant' && (
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 mb-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  M
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-2">Morgan's Response</h3>
                  <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {latestMessage.content}
                  </div>
                </div>
              </div>
            </div>
          )}

          {providers.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Providers Near You
              </h2>
              <div className="space-y-4">
                {providers.map(provider => (
                  <div
                    key={provider.id}
                    className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="bg-gradient-to-r from-orange-50 to-white p-6 border-b">
                      <div className="flex justify-between items-start mb-3">
                        <div>
<Link href={`/provider/${provider.id}`}>
  <a className="text-xl font-bold text-gray-900 mb-1 hover:text-orange-500 transition-colors block">
    {provider.name}
  </a>
</Link>                          <span className="inline-block bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">
                            {provider.category}
                          </span>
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
                        {provider.services.map((service, idx) => (
                          <button
                            key={idx}
                            onClick={() => setBookingModal({ isOpen: true, provider: provider, service: service })}
                            className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-lg border-2 border-gray-200 hover:border-orange-300 hover:bg-orange-50 transition-all cursor-pointer text-left"
                          >
                            <div>
                              <div className="font-medium text-gray-900">{service.name}</div>
                              <div className="flex items-center gap-1 text-sm text-gray-600">
                                <Clock className="w-4 h-4" />
                                {service.duration} min
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-2xl font-bold text-green-600">
                                ${service.price}
                              </div>
                              <div className="text-xs text-orange-600 font-semibold mt-1">
                                Click to Book →
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {providers.length === 0 && messages.length === 1 && (
            <div className="bg-white rounded-lg shadow-md border p-12 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">
{/* Our Picks */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Our Picks</h2>
              <button className="text-orange-500 hover:text-orange-600 font-semibold text-sm">
                See All →
              </button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {[
                { id: 'p1', name: 'Elite Skin', category: 'Skincare', location: 'Brooklyn, NY', rating: 4.9, image: '✨' },
                { id: 'p2', name: 'Aspen Dental', category: 'Dental', location: 'Manhattan, NY', rating: 4.8, image: '🦷' },
                { id: 'p3', name: 'Yoga Studio', category: 'Wellness', location: 'Queens, NY', rating: 4.7, image: '🧘' },
                { id: 'p4', name: 'Botox Fillers', category: 'Cosmetic', location: 'Bronx, NY', rating: 4.9, image: '💉' }
              ].map(provider => (
                <Link key={provider.id} href={`/provider/${provider.id}`}>
                  <a className="flex-shrink-0 w-64 bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-lg transition-all">
                    <div className="h-32 bg-gradient-to-br from-orange-100 to-orange-200 flex items-center justify-center text-6xl">
                      {provider.image}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-gray-900">{provider.name}</h3>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          <span className="text-sm font-semibold">{provider.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-orange-600 font-semibold mb-1">{provider.category}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <MapPin className="w-3 h-3" />
                        {provider.location}
                      </div>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </div>

          {/* What's Popular */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">What's Popular</h2>
              <button className="text-orange-500 hover:text-orange-600 font-semibold text-sm">
                See All →
              </button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {[
                { id: 'p3', name: 'Aspen Dental', category: 'Dental', location: 'Brooklyn, NY', rating: 4.9, trending: '🔥', image: '🦷' },
                { id: 'p4', name: 'Radiology+', category: 'Imaging', location: 'Manhattan, NY', rating: 4.8, trending: '📈', image: '🏥' },
                { id: 'p5', name: 'Clear Vision', category: 'Eye Care', location: 'Queens, NY', rating: 4.7, trending: '⭐', image: '👁️' },
                { id: 'p2', name: 'Prime Care', category: 'Primary Care', location: 'Bronx, NY', rating: 4.9, trending: '💯', image: '❤️' }
              ].map(provider => (
                <Link key={provider.id} href={`/provider/${provider.id}`}>
                  <a className="flex-shrink-0 w-64 bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-lg transition-all relative">
                    <div className="absolute top-2 right-2 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-md text-lg">
                      {provider.trending}
                    </div>
                    <div className="h-32 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-6xl">
                      {provider.image}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-gray-900">{provider.name}</h3>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          <span className="text-sm font-semibold">{provider.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-blue-600 font-semibold mb-1">{provider.category}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <MapPin className="w-3 h-3" />
                        {provider.location}
                      </div>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </div>

          {/* Just Added */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Just Added</h2>
              <button className="text-orange-500 hover:text-orange-600 font-semibold text-sm">
                See All →
              </button>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {[
                { id: 'p6', name: 'Elite Skin', category: 'Skincare', location: 'Brooklyn, NY', rating: 4.9, badge: 'NEW', image: '✨' },
                { id: 'p7', name: 'Aspen Dental', category: 'Dental', location: 'Manhattan, NY', rating: 4.8, badge: 'NEW', image: '🦷' },
                { id: 'p8', name: 'Zen Wellness', category: 'Massage', location: 'Queens, NY', rating: 4.7, badge: 'NEW', image: '💆' },
                { id: 'p9', name: 'Sport Therapy', category: 'Physical Therapy', location: 'Bronx, NY', rating: 4.9, badge: 'NEW', image: '🏃' }
              ].map(provider => (
                <Link key={provider.id} href={`/provider/${provider.id}`}>
                  <a className="flex-shrink-0 w-64 bg-white rounded-xl border-2 border-gray-200 overflow-hidden hover:shadow-lg transition-all relative">
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                      {provider.badge}
                    </div>
                    <div className="h-32 bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center text-6xl">
                      {provider.image}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-gray-900">{provider.name}</h3>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          <span className="text-sm font-semibold">{provider.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-purple-600 font-semibold mb-1">{provider.category}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <MapPin className="w-3 h-3" />
                        {provider.location}
                      </div>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </div>
{/* Category Tiles */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Explore by Type</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: 'wellness', title: 'WELLNESS', color: 'from-green-50 to-green-100 border-green-200', icon: '💚' },
                { name: 'medical', title: 'MEDICAL', color: 'from-blue-50 to-blue-100 border-blue-200', icon: '❤️' },
                { name: 'dental', title: 'DENTAL', color: 'from-yellow-50 to-yellow-100 border-yellow-200', icon: '👍' },
                { name: 'skincare', title: 'SKINCARE', color: 'from-purple-50 to-purple-100 border-purple-200', icon: '😊' },
                { name: 'urgent', title: 'URGENT', color: 'from-red-50 to-red-100 border-red-200', icon: '➕' },
                { name: 'pharmacy', title: 'RX', color: 'from-teal-50 to-teal-100 border-teal-200', icon: '💊' }
              ].map(category => (
                <Link key={category.name} href={`/category/${category.name}`}>
                  <a className={`bg-gradient-to-br ${category.color} rounded-2xl p-8 hover:shadow-lg transition-all border-2 block`}>
                    <div className="flex flex-col items-center gap-3">
                      <div className="text-5xl">{category.icon}</div>
                      <span className="font-bold text-gray-900 text-center text-sm">{category.title}</span>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </div>
Ready to find care?</h3>
              <p className="text-gray-600 mb-6">Search for dentists, doctors, and more.</p>
            </div>
          )}
        </div>

        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
          <div className="max-w-5xl mx-auto">
            <button
              onClick={() => setChatExpanded(!chatExpanded)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-5 h-5 text-orange-500" />
                <span className="font-semibold">Conversation History</span>
              </div>
              {chatExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronUp className="w-5 h-5" />}
            </button>

            {chatExpanded && (
              <div className="max-h-80 overflow-y-auto p-6 border-t bg-gray-50">
                <div className="space-y-3">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] px-4 py-2 rounded-lg ${
                        msg.role === 'user'
                          ? 'bg-orange-500 text-white'
                          : 'bg-white border text-gray-800'
                      }`}>
                        <div className="text-sm">{msg.content}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <BookingModal
          isOpen={bookingModal.isOpen}
          onClose={() => setBookingModal({ isOpen: false, provider: null, service: null })}
          provider={bookingModal.provider}
          service={bookingModal.service}
        />

        <div className="h-20"></div>
      </div>
    </>
  );
}
