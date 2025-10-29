import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { Calendar, Clock, MapPin, DollarSign, X, ArrowLeft } from 'lucide-react';

export default function Appointments() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Load bookings from localStorage
    const saved = JSON.parse(localStorage.getItem('carrotly_bookings') || '[]');
    // Sort by date (newest first)
    const sorted = saved.sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));
    setBookings(sorted);
  }, []);

  const handleCancelBooking = (bookingId) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      const updated = bookings.filter(b => b.id !== bookingId);
      localStorage.setItem('carrotly_bookings', JSON.stringify(updated));
      setBookings(updated);
    }
  };

  const isUpcoming = (dateStr) => {
    return new Date(dateStr) >= new Date();
  };

  const upcomingBookings = bookings.filter(b => isUpcoming(b.date));
  const pastBookings = bookings.filter(b => !isUpcoming(b.date));

  return (
    <>
      <Head>
        <title>My Appointments - Carrotly</title>
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b shadow-sm">
          <div className="max-w-5xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Link href="/">
                  <a className="flex items-center gap-2 text-gray-600 hover:text-orange-500 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                    <span className="font-semibold">Back to Search</span>
                  </a>
                </Link>
                <div className="h-6 w-px bg-gray-300"></div>
                <h1 className="text-2xl font-bold">🥕 My Appointments</h1>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-5xl mx-auto px-6 py-8">
          
          {bookings.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md border p-12 text-center">
              <div className="text-6xl mb-4">📅</div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No Appointments Yet</h2>
              <p className="text-gray-600 mb-6">
                Book your first appointment to see it here!
              </p>
              <Link href="/">
                <a className="inline-block px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold">
                  Find Providers
                </a>
              </Link>
            </div>
          ) : (
            <>
              {/* Upcoming Appointments */}
              {upcomingBookings.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Upcoming Appointments ({upcomingBookings.length})
                  </h2>
                  <div className="space-y-4">
                    {upcomingBookings.map(booking => (
                      <div
                        key={booking.id}
                        className="bg-white rounded-lg shadow-md border-2 border-green-100 overflow-hidden"
                      >
                        <div className="bg-gradient-to-r from-green-50 to-white p-6 border-b">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h3 className="text-xl font-bold text-gray-900 mb-1">
                                {booking.provider.name}
                              </h3>
                              <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                                {booking.provider.category}
                              </span>
                            </div>
                            <button
                              onClick={() => handleCancelBooking(booking.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                              title="Cancel appointment"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>
                        </div>

                        <div className="p-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div className="flex items-start gap-3">
                              <Calendar className="w-5 h-5 text-orange-500 mt-0.5" />
                              <div>
                                <div className="text-sm text-gray-600">Date</div>
                                <div className="font-semibold text-gray-900">
                                  {new Date(booking.date).toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                  })}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-start gap-3">
                              <Clock className="w-5 h-5 text-orange-500 mt-0.5" />
                              <div>
                                <div className="text-sm text-gray-600">Time</div>
                                <div className="font-semibold text-gray-900">{booking.time}</div>
                              </div>
                            </div>

                            <div className="flex items-start gap-3">
                              <MapPin className="w-5 h-5 text-orange-500 mt-0.5" />
                              <div>
                                <div className="text-sm text-gray-600">Location</div>
                                <div className="font-semibold text-gray-900">
                                  {booking.provider.address}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-start gap-3">
                              <DollarSign className="w-5 h-5 text-orange-500 mt-0.5" />
                              <div>
                                <div className="text-sm text-gray-600">Service</div>
                                <div className="font-semibold text-gray-900">
                                  {booking.service.name} - ${booking.service.price}
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="pt-4 border-t">
                            <div className="flex gap-3">
                              <button className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold">
                                Get Directions
                              </button>
                              <button className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold">
                                Reschedule
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Past Appointments */}
              {pastBookings.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Past Appointments ({pastBookings.length})
                  </h2>
                  <div className="space-y-4">
                    {pastBookings.map(booking => (
                      <div
                        key={booking.id}
                        className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden opacity-75"
                      >
                        <div className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-lg font-bold text-gray-900">
                                {booking.provider.name}
                              </h3>
                              <span className="text-sm text-gray-600">
                                {booking.service.name}
                              </span>
                            </div>
                            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-semibold">
                              Completed
                            </span>
                          </div>
                          <div className="text-sm text-gray-600">
                            {new Date(booking.date).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric'
                            })} at {booking.time}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  );
}
