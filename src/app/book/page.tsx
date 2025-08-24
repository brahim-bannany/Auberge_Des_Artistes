'use client';

import Navigation from '@/components/Navigation';
import Image from 'next/image';
import { useState } from 'react';

export default function BookPage() {
  const [selectedRoom, setSelectedRoom] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');

  const roomOptions = [
    { value: 'deluxe-garden', label: 'Deluxe Garden View - €120/night', price: 120 },
    { value: 'classic-twin', label: 'Classic Twin Room - €95/night', price: 95 },
    { value: 'superior-suite', label: 'Superior Suite - €180/night', price: 180 },
    { value: 'artist-loft', label: 'Artist\'s Loft - €150/night', price: 150 },
    { value: 'family-room', label: 'Family Room - €200/night', price: 200 },
    { value: 'romantic-escape', label: 'Romantic Escape - €160/night', price: 160 }
  ];

  const handleBooking = () => {
    if (!selectedRoom || !checkIn || !checkOut) {
      alert('Please fill in all required fields');
      return;
    }

    const selectedRoomData = roomOptions.find(room => room.value === selectedRoom);
    const roomName = selectedRoomData?.label.split(' - ')[0] || selectedRoom;
    const roomPrice = selectedRoomData?.price || 0;

    let message = `Hello, I would like to make a reservation at Auberge des Artistes:\n\n`;
    message += `🏨 Room: ${roomName}\n`;
    message += `💰 Price: €${roomPrice}/night\n`;
    message += `📅 Check-in: ${checkIn}\n`;
    message += `📅 Check-out: ${checkOut}\n`;
    message += `👥 Guests: ${guests}\n`;
    
    if (specialRequests) {
      message += `📝 Special Requests: ${specialRequests}\n`;
    }
    
    message += `\nPlease confirm availability and total cost. Thank you!`;

    const phoneNumber = '+212625784105';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Navigation />
      
      {/* Header */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-800 mb-6 font-playfair">
            Book Your Stay
          </h1>
          <p className="text-xl text-gray-700 font-inter">
            Reserve your perfect room at Auberge des Artistes. 
            Fill out the form below and we'll confirm your booking via WhatsApp.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-3xl font-bold text-amber-800 mb-8 font-playfair">
                Reservation Details
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-lg font-semibold text-amber-800 mb-3">
                    Select Room *
                  </label>
                  <select
                    value={selectedRoom}
                    onChange={(e) => setSelectedRoom(e.target.value)}
                    className="w-full p-4 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 font-inter"
                    required
                  >
                    <option value="">Choose a room...</option>
                    {roomOptions.map((room) => (
                      <option key={room.value} value={room.value}>
                        {room.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-lg font-semibold text-amber-800 mb-3">
                      Check-in Date *
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full p-4 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 font-inter"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-lg font-semibold text-amber-800 mb-3">
                      Check-out Date *
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full p-4 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 font-inter"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-amber-800 mb-3">
                    Number of Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full p-4 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 font-inter"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-amber-800 mb-3">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Any special requirements, dietary restrictions, celebration details, etc."
                    rows={4}
                    className="w-full p-4 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 font-inter resize-none"
                  />
                </div>

                <button
                  onClick={handleBooking}
                  className="w-full btn-primary text-lg font-semibold flex items-center justify-center space-x-3"
                >
                  <span>📱</span>
                  <span>Send Booking Request via WhatsApp</span>
                </button>

                <p className="text-sm text-gray-600 text-center font-inter">
                  * Required fields. You'll be redirected to WhatsApp to complete your booking.
                </p>
              </div>
            </div>

            {/* Info & Preview */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-amber-800 mb-6 font-playfair">
                  What's Included
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                    <span className="font-inter">Free daily breakfast</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                    <span className="font-inter">Pool and garden access</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                    <span className="font-inter">Free Wi-Fi throughout</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                    <span className="font-inter">Access to all common areas</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">✓</span>
                    <span className="font-inter">24/7 guest support</span>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-amber-800 mb-6 font-playfair">
                  Booking Information
                </h3>
                <div className="space-y-4 text-gray-700 font-inter">
                  <p><strong>Check-in:</strong> From 3:00 PM</p>
                  <p><strong>Check-out:</strong> Until 11:00 AM</p>
                  <p><strong>Cancellation:</strong> Free cancellation up to 24 hours before arrival</p>
                  <p><strong>Payment:</strong> Cash or card accepted on arrival</p>
                  <p><strong>Confirmation:</strong> Instant confirmation via WhatsApp</p>
                </div>
              </div>

              <div className="relative h-64 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Auberge des Artistes exterior"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <h4 className="text-xl font-bold font-playfair">Auberge des Artistes</h4>
                  <p className="font-inter">Your artistic escape awaits</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-amber-800 mb-6 font-playfair">
            Questions About Your Booking?
          </h2>
          <p className="text-lg text-gray-700 mb-8 font-inter">
            Our team is ready to help you plan the perfect stay. Contact us directly for any questions or special arrangements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                const message = "Hello, I have questions about booking a room at Auberge des Artistes. Can you help me?";
                const phoneNumber = '+212625784105';
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, '_blank');
              }}
              className="btn-primary"
            >
              Chat on WhatsApp
            </button>
            <a href="/contact" className="btn-secondary">
              View Contact Information
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
