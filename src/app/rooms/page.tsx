'use client';

import Navigation from '@/components/Navigation';
import Image from 'next/image';

const rooms = [
  {
    id: 1,
    name: 'Deluxe Garden View',
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 120,
    description: 'Spacious room with beautiful garden views, featuring a comfortable king-size bed, modern en-suite bathroom, and a private balcony overlooking our artistic garden.',
    features: ['King-size bed', 'Garden view', 'Private balcony', 'En-suite bathroom', 'Air conditioning', 'Free Wi-Fi'],
    bonuses: ['Free breakfast', 'Pool access', 'Garden access', 'Welcome drink'],
    size: '35 m²',
    beds: '1 King bed',
    view: 'Garden view'
  },
  {
    id: 2,
    name: 'Classic Twin Room',
    image: 'https://images.unsplash.com/photo-1568495248636-6432b97bd949?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 95,
    description: 'Comfortable twin room perfect for friends or family, featuring two single beds, artistic décor, and all modern amenities for a pleasant stay.',
    features: ['Twin beds', 'Artistic décor', 'En-suite bathroom', 'Air conditioning', 'Free Wi-Fi', 'Work desk'],
    bonuses: ['Free breakfast', 'Pool access', 'Complimentary toiletries'],
    size: '28 m²',
    beds: '2 Single beds',
    view: 'Courtyard view'
  },
  {
    id: 3,
    name: 'Superior Suite',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 180,
    description: 'Luxurious suite with separate living area, featuring premium furnishings, artistic touches, and panoramic views. Perfect for special occasions or extended stays.',
    features: ['King-size bed', 'Separate living area', 'Premium furnishings', 'Panoramic views', 'Mini bar', 'Seating area'],
    bonuses: ['Free breakfast', 'Pool access', 'Welcome champagne', 'Late checkout', 'Room service discount'],
    size: '50 m²',
    beds: '1 King bed + Sofa bed',
    view: 'Panoramic view'
  },
  {
    id: 4,
    name: 'Artist\'s Loft',
    image: 'https://images.unsplash.com/photo-1560347876-aeef00ee58a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 150,
    description: 'Unique loft-style room with high ceilings and artistic inspiration throughout. Features creative workspace, cozy reading nook, and abundant natural light.',
    features: ['High ceilings', 'Creative workspace', 'Reading nook', 'Natural light', 'Artistic features', 'Kitchenette'],
    bonuses: ['Free breakfast', 'Pool access', 'Art supplies provided', 'Garden access'],
    size: '42 m²',
    beds: '1 Queen bed',
    view: 'Skylight view'
  },
  {
    id: 5,
    name: 'Family Room',
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 200,
    description: 'Spacious family room accommodating up to 4 guests, with connecting areas and family-friendly amenities. Perfect for creating lasting memories together.',
    features: ['Connects two areas', 'Family-friendly', 'Extra space', 'Child safety features', 'Entertainment area', 'Mini fridge'],
    bonuses: ['Free breakfast for all', 'Pool access', 'Children\'s welcome kit', 'Family games provided'],
    size: '60 m²',
    beds: '1 King + 2 Single beds',
    view: 'Garden & pool view'
  },
  {
    id: 6,
    name: 'Romantic Escape',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 160,
    description: 'Intimate room designed for couples, featuring romantic décor, soft lighting, and special touches to make your stay unforgettable.',
    features: ['Romantic décor', 'Soft lighting', 'Special touches', 'Private terrace', 'Jacuzzi tub', 'Rose petals'],
    bonuses: ['Free breakfast', 'Pool access', 'Champagne on arrival', 'Couple\'s spa discount'],
    size: '38 m²',
    beds: '1 King bed',
    view: 'Private terrace'
  }
];

const handleWhatsAppBooking = (roomName: string, price: number) => {
  const message = `Hello, I would like to reserve the ${roomName} room at Ouberge des Artistes (${price}€/night). Please confirm availability.`;
  const phoneNumber = '+212625784105';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, '_blank');
};

export default function RoomsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Navigation />
      
      {/* Header */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-800 mb-6 font-playfair">
            Our Rooms
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-inter">
            Discover our thoughtfully designed rooms, each offering unique character, 
            modern comfort, and artistic inspiration for your perfect stay.
          </p>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {rooms.map((room) => (
              <div key={room.id} className="card">
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={room.image}
                    alt={room.name}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-amber-600 text-white px-4 py-2 rounded-lg font-bold">
                    €{room.price}/night
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-3xl font-bold text-amber-800 mb-4 font-playfair">
                    {room.name}
                  </h3>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6 text-sm bg-amber-50 p-4 rounded-lg">
                    <div>
                      <span className="font-semibold text-amber-700">Size:</span>
                      <p className="text-gray-700">{room.size}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-amber-700">Beds:</span>
                      <p className="text-gray-700">{room.beds}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-amber-700">View:</span>
                      <p className="text-gray-700">{room.view}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6 font-inter leading-relaxed">
                    {room.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-amber-800 mb-3">Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {room.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <span className="w-2 h-2 bg-amber-600 rounded-full"></span>
                          <span className="text-sm text-gray-700 font-inter">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-amber-800 mb-3">Included Bonuses:</h4>
                    <div className="flex flex-wrap gap-2">
                      {room.bonuses.map((bonus, index) => (
                        <span
                          key={index}
                          className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          ✓ {bonus}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleWhatsAppBooking(room.name, room.price)}
                    className="w-full btn-primary text-lg font-semibold flex items-center justify-center space-x-2"
                  >
                    <span>📱</span>
                    <span>Reserve via WhatsApp</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-amber-800 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6 font-playfair">
            Need Help Choosing?
          </h2>
          <p className="text-xl mb-8 opacity-90 font-inter">
            Contact us directly and we'll help you find the perfect room for your stay.
          </p>
          <button
            onClick={() => handleWhatsAppBooking('a room', 0)}
            className="btn-secondary bg-white text-amber-800 hover:bg-amber-50"
          >
            Contact Us on WhatsApp
          </button>
        </div>
      </section>
    </div>
  );
}
