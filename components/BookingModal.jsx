import React, { useState } from 'react';
import { X, Clock, DollarSign, Calendar, CheckCircle } from 'lucide-react';

export default function BookingModal({ isOpen, onClose, provider, service }) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [step, setStep] = useState(1); // 1 = select time, 2 = confirm

  if (!isOpen) return null;

  // Sample time slots
  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ];

  // Sample dates (next 7 days)
  const getNextDays = () => {
    const days = [];
    for (let i = 1; i <= 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push({
        date: date.toISOString().split('T')[0],
        display: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
      });
    }
    return days;
  };

  const dates = getNextDays();

  const handleBooking = () => {
  // Create booking object
  const booking = {
    id: Date.now().toString(),
    provider: provider,
    service: service,
    date: selectedDate,
    time: selectedTime,
    status: 'confirmed',
    bookedAt: new Date().toISOString()
  };

  // Save to localStorage
  const existingBookings = JSON.parse(localStorage.getItem('carrotly_bookings') || '[]');
  existingBookings.push(booking);
  localStorage.setItem('carrotly_bookings', JSON.stringify(existingBookings));

  // Show success message
  alert('Booking confirmed! View your appointments to see details.');
  onClose();
};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white">
          <h2 className="text-2xl font-bold text-gray-900">Book Appointment</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          
          {/* Provider & Service Info */}
          <div className="bg-gradient-to-r from-orange-50 to-white p-4 rounded-lg border border-orange-100 mb-6">
            <h3 className="font-bold text-lg text-gray-900 mb-1">{provider.name}</h3>
            <p className="text-orange-600 font-semibold mb-2">{service.name}</p>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {service.duration} min
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="w-4 h-4" />
                ${service.price}
              </span>
            </div>
          </div>

          {step === 1 ? (
            <>
              {/* Date Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-orange-500" />
                  Select Date
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {dates.map((day) => (
                    <button
                      key={day.date}
                      onClick={() => setSelectedDate(day.date)}
                      className={`p-3 rounded-lg border-2 transition-all text-center ${
                        selectedDate === day.date
                          ? 'border-orange-500 bg-orange-50 font-semibold'
                          : 'border-gray-200 hover:border-orange-200'
                      }`}
                    >
                      <div className="text-sm text-gray-600">{day.display.split(',')[0]}</div>
                      <div className="font-semibold text-gray-900">{day.display.split(',')[1]}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Selection */}
              {selectedDate && (
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-orange-500" />
                    Select Time
                  </h3>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-3 rounded-lg border-2 transition-all font-medium ${
                          selectedTime === time
                            ? 'border-orange-500 bg-orange-500 text-white'
                            : 'border-gray-200 hover:border-orange-300 text-gray-700'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Continue Button */}
              {selectedDate && selectedTime && (
                <button
                  onClick={() => setStep(2)}
                  className="w-full py-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold text-lg transition-colors"
                >
                  Continue to Review
                </button>
              )}
            </>
          ) : (
            <>
              {/* Confirmation Summary */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-center mb-6">
                  <CheckCircle className="w-16 h-16 text-green-500" />
                </div>
                
                <h3 className="text-xl font-bold text-center text-gray-900 mb-6">
                  Review Your Appointment
                </h3>

                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Provider</span>
                    <span className="font-semibold text-gray-900">{provider.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service</span>
                    <span className="font-semibold text-gray-900">{service.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date</span>
                    <span className="font-semibold text-gray-900">
                      {new Date(selectedDate).toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Time</span>
                    <span className="font-semibold text-gray-900">{selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Duration</span>
                    <span className="font-semibold text-gray-900">{service.duration} minutes</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t">
                    <span className="text-gray-600 font-semibold">Total</span>
                    <span className="font-bold text-green-600 text-xl">${service.price}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold transition-colors"
                >
                  Back
                </button>
                <button
                  onClick={handleBooking}
                  className="flex-1 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-semibold transition-colors"
                >
                  Confirm Booking
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
