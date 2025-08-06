'use client';

import Navigation from '@/components/Navigation';
import Image from 'next/image';

export default function ContactPage() {
  const handleWhatsAppContact = () => {
    const message = "Hello, I would like to get in touch regarding Ouberge des Artistes. Please provide more information.";
    const phoneNumber = '+212625784105';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleEmailContact = () => {
    window.location.href = 'mailto:info@oubergedesartistes.com?subject=Inquiry about Ouberge des Artistes';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Navigation />
      
      {/* Header */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-800 mb-6 font-playfair">
            Contact Us
          </h1>
          <p className="text-xl text-gray-700 font-inter">
            We're here to help make your stay at Ouberge des Artistes unforgettable. 
            Reach out to us for reservations, questions, or special arrangements.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div className="space-y-8">
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-3xl font-bold text-amber-800 mb-8 font-playfair">
                  Get in Touch
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">📱</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-amber-800 mb-2">WhatsApp</h3>
                      <p className="text-gray-700 font-inter mb-3">+212 625 784 105</p>
                      <button
                        onClick={handleWhatsAppContact}
                        className="btn-primary text-sm"
                      >
                        Chat on WhatsApp
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">✉️</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-amber-800 mb-2">Email</h3>
                      <p className="text-gray-700 font-inter mb-3">info@oubergedesartistes.com</p>
                      <button
                        onClick={handleEmailContact}
                        className="btn-secondary text-sm"
                      >
                        Send Email
                      </button>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">📍</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-amber-800 mb-2">Address</h3>
                      <p className="text-gray-700 font-inter">
                        123 Rue des Artistes<br />
                        Marrakech, Morocco<br />
                        40000
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🕐</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-amber-800 mb-2">Reception Hours</h3>
                      <div className="text-gray-700 font-inter space-y-1">
                        <p><strong>Daily:</strong> 7:00 AM - 11:00 PM</p>
                        <p><strong>Check-in:</strong> From 3:00 PM</p>
                        <p><strong>Check-out:</strong> Until 11:00 AM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-green-800 mb-4 font-playfair">
                  Quick Response
                </h3>
                <p className="text-green-700 font-inter mb-4">
                  For the fastest response, contact us via WhatsApp. We typically respond within 30 minutes during business hours.
                </p>
                <div className="space-y-2 text-green-700 font-inter">
                  <p>✓ Instant booking confirmations</p>
                  <p>✓ Real-time availability updates</p>
                  <p>✓ Quick answers to your questions</p>
                  <p>✓ Special request handling</p>
                </div>
              </div>
            </div>

            {/* Image and Additional Info */}
            <div className="space-y-8">
              <div className="relative h-96 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Ouberge des Artistes exterior"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-2xl font-bold font-playfair mb-2">Ouberge des Artistes</h4>
                  <p className="font-inter">Your artistic escape in the heart of Morocco</p>
                </div>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold text-amber-800 mb-6 font-playfair">
                  Services We Offer
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-amber-50 rounded-lg">
                    <span className="text-3xl mb-2 block">🏨</span>
                    <h4 className="font-semibold text-amber-800">Accommodation</h4>
                    <p className="text-sm text-gray-600 font-inter">Comfortable rooms</p>
                  </div>
                  <div className="text-center p-4 bg-amber-50 rounded-lg">
                    <span className="text-3xl mb-2 block">🍽️</span>
                    <h4 className="font-semibold text-amber-800">Restaurant</h4>
                    <p className="text-sm text-gray-600 font-inter">Fine dining</p>
                  </div>
                  <div className="text-center p-4 bg-amber-50 rounded-lg">
                    <span className="text-3xl mb-2 block">🚗</span>
                    <h4 className="font-semibold text-amber-800">Transportation</h4>
                    <p className="text-sm text-gray-600 font-inter">Airport transfers</p>
                  </div>
                  <div className="text-center p-4 bg-amber-50 rounded-lg">
                    <span className="text-3xl mb-2 block">🎨</span>
                    <h4 className="font-semibold text-amber-800">Activities</h4>
                    <p className="text-sm text-gray-600 font-inter">Art workshops</p>
                  </div>
                </div>
              </div>

              <div className="bg-amber-50 p-8 rounded-xl">
                <h3 className="text-2xl font-bold text-amber-800 mb-4 font-playfair">
                  Languages Spoken
                </h3>
                <div className="grid grid-cols-2 gap-3 text-gray-700 font-inter">
                  <p>🇲🇦 Arabic</p>
                  <p>🇫🇷 French</p>
                  <p>🇬🇧 English</p>
                  <p>🇪🇸 Spanish</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-amber-800 mb-12 text-center font-playfair">
            Frequently Asked Questions
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-amber-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-amber-800 mb-3">What time is check-in?</h3>
                <p className="text-gray-700 font-inter">Check-in is from 3:00 PM. If you arrive earlier, we'll be happy to store your luggage.</p>
              </div>
              
              <div className="bg-amber-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-amber-800 mb-3">Is breakfast included?</h3>
                <p className="text-gray-700 font-inter">Yes! A delicious continental breakfast is included with all room bookings.</p>
              </div>
              
              <div className="bg-amber-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-amber-800 mb-3">Do you offer airport transfers?</h3>
                <p className="text-gray-700 font-inter">Yes, we can arrange airport transfers. Please contact us for pricing and scheduling.</p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-amber-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-amber-800 mb-3">Is the pool heated?</h3>
                <p className="text-gray-700 font-inter">Yes, our pool is heated year-round for your comfort in all seasons.</p>
              </div>
              
              <div className="bg-amber-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-amber-800 mb-3">Can I cancel my reservation?</h3>
                <p className="text-gray-700 font-inter">Free cancellation is available up to 24 hours before your arrival date.</p>
              </div>
              
              <div className="bg-amber-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-amber-800 mb-3">Do you accept credit cards?</h3>
                <p className="text-gray-700 font-inter">Yes, we accept major credit cards as well as cash payments.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-amber-800 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6 font-playfair">
            Ready to Book Your Stay?
          </h2>
          <p className="text-xl mb-8 opacity-90 font-inter">
            Contact us now to reserve your room and start planning your artistic escape.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleWhatsAppContact}
              className="btn-secondary bg-white text-amber-800 hover:bg-amber-50"
            >
              WhatsApp Us Now
            </button>
            <a href="/book" className="btn-secondary bg-white/20 border-white text-white hover:bg-white hover:text-amber-800">
              Book Online
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
