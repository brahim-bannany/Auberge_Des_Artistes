import Navigation from '@/components/Navigation';
import Image from 'next/image';
import Link from 'next/link';

const spaces = [
  {
    id: 1,
    name: '🏊 Swimming Pool',
    title: 'Refreshing Pool Area',
    description: 'Dive into relaxation at our beautiful swimming pool, surrounded by comfortable lounge chairs and tropical plants. The perfect place to cool off during warm days or enjoy a peaceful morning swim.',
    features: [
      'Crystal clear heated pool',
      'Comfortable sun loungers',
      'Poolside service available',
      'Towels provided',
      'Changing facilities',
      'Safety equipment'
    ],
    images: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    hours: 'Open daily: 7:00 AM - 9:00 PM',
    amenities: [
      'Poolside bar service',
      'Fresh towels available',
      'Umbrella shade',
      'Pool toys for children'
    ]
  },
  {
    id: 2,
    name: '🌳 Artistic Garden',
    title: 'Tranquil Garden Oasis',
    description: 'Wander through our enchanting garden spaces, where art meets nature. Discover hidden sculptures, peaceful meditation spots, and vibrant flower displays that inspire creativity and serenity.',
    features: [
      'Artistic sculptures and installations',
      'Meditation and reading nooks',
      'Seasonal flower displays',
      'Shaded walkways',
      'Photography spots',
      'Herb and vegetable garden'
    ],
    images: [
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    hours: 'Open 24/7 for guests',
    amenities: [
      'Benches and seating areas',
      'Garden lighting for evening walks',
      'Art installations',
      'Bird watching opportunities'
    ]
  },
  {
    id: 3,
    name: '🎨 Art Studio',
    title: 'Creative Workshop Space',
    description: 'Unleash your creativity in our dedicated art studio, equipped with professional supplies and natural lighting. Perfect for painting, sketching, or simply finding artistic inspiration.',
    features: [
      'Professional art supplies',
      'Natural lighting',
      'Easels and work stations',
      'Pottery wheel',
      'Drying and storage space',
      'Artist guidance available'
    ],
    images: [
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    hours: 'Daily: 9:00 AM - 6:00 PM',
    amenities: [
      'Art supply rental',
      'Workshop sessions',
      'Take-home artwork storage',
      'Cleaning facilities'
    ]
  },
  {
    id: 4,
    name: '📚 Library Lounge',
    title: 'Peaceful Reading Retreat',
    description: 'Escape into our cozy library lounge, filled with books, comfortable seating, and quiet corners perfect for reading, writing, or contemplation.',
    features: [
      'Extensive book collection',
      'Comfortable reading chairs',
      'Quiet atmosphere',
      'Natural lighting',
      'Writing desks',
      'Coffee and tea station'
    ],
    images: [
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    hours: 'Daily: 7:00 AM - 10:00 PM',
    amenities: [
      'Book borrowing service',
      'Board games available',
      'Free Wi-Fi',
      'Quiet zones'
    ]
  }
];

export default function SpacesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Navigation />
      
      {/* Header */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-800 mb-6 font-playfair">
            Common Spaces
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-inter">
            Explore our beautiful common areas designed to inspire, relax, and connect. 
            Each space offers its own unique atmosphere and purpose for your enjoyment.
          </p>
        </div>
      </section>

      {/* Spaces */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto space-y-20">
          {spaces.map((space, index) => (
            <div key={space.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
              {/* Images */}
              <div className="lg:w-1/2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <Image
                      src={space.images[0]}
                      alt={space.title}
                      width={400}
                      height={300}
                      className="rounded-lg shadow-lg object-cover h-48 w-full"
                    />
                    {space.images[2] && (
                      <Image
                        src={space.images[2]}
                        alt={space.title}
                        width={400}
                        height={200}
                        className="rounded-lg shadow-lg object-cover h-32 w-full"
                      />
                    )}
                  </div>
                  <div className="pt-8">
                    <Image
                      src={space.images[1]}
                      alt={space.title}
                      width={400}
                      height={400}
                      className="rounded-lg shadow-lg object-cover h-64 w-full"
                    />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="lg:w-1/2 space-y-6">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold text-amber-800 mb-4 font-playfair">
                    {space.name}
                  </h2>
                  <h3 className="text-2xl text-amber-600 mb-6 font-inter">
                    {space.title}
                  </h3>
                </div>

                <p className="text-lg text-gray-700 leading-relaxed font-inter">
                  {space.description}
                </p>

                <div className="bg-white p-6 rounded-lg shadow-md">
                  <h4 className="text-xl font-semibold text-amber-800 mb-4">Features & Facilities:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {space.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <span className="w-2 h-2 bg-amber-600 rounded-full flex-shrink-0"></span>
                        <span className="text-gray-700 font-inter">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-amber-50 p-6 rounded-lg">
                  <div className="mb-4">
                    <h4 className="text-lg font-semibold text-amber-800 mb-2">Opening Hours:</h4>
                    <p className="text-amber-700 font-medium">{space.hours}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-amber-800 mb-3">Available Amenities:</h4>
                    <div className="flex flex-wrap gap-2">
                      {space.amenities.map((amenity, amenityIndex) => (
                        <span
                          key={amenityIndex}
                          className="bg-amber-200 text-amber-800 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Guidelines Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-amber-800 mb-8 text-center font-playfair">
            Space Guidelines
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-green-800 mb-4">✅ Please Do</h3>
              <ul className="space-y-2 text-green-700">
                <li className="flex items-start space-x-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Respect quiet hours in the library</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Clean up after using art supplies</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Use pool towels and return them</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-green-600 mt-1">•</span>
                  <span>Enjoy the garden photography spots</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-red-800 mb-4">❌ Please Don't</h3>
              <ul className="space-y-2 text-red-700">
                <li className="flex items-start space-x-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Run around the pool area</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Pick flowers from the garden</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Use art supplies without permission</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-red-600 mt-1">•</span>
                  <span>Make noise in quiet spaces</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-amber-800 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6 font-playfair">
            Ready to Experience Our Spaces?
          </h2>
          <p className="text-xl mb-8 opacity-90 font-inter">
            Book your stay today and enjoy full access to all our beautiful common areas.
          </p>
          <Link href="/rooms" className="btn-secondary bg-white text-amber-800 hover:bg-amber-50">
            View Our Rooms
          </Link>
        </div>
      </section>
    </div>
  );
}
