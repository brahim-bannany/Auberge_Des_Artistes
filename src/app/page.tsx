import Navigation from '@/components/Navigation';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/70 to-orange-800/70 z-10"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
          }}
        ></div>
        
        <div className="relative z-20 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-playfair">
            Ouberge des Artistes
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-inter opacity-90">
            Experience authentic hospitality in our artistic retreat
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rooms" className="btn-primary text-lg">
              Explore Rooms
            </Link>
            <Link href="/book" className="btn-secondary bg-white/20 border-white text-white hover:bg-white hover:text-amber-800">
              Book Now
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-800 mb-8 font-playfair">
            Welcome to Our Artistic Haven
          </h2>
          <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto font-inter">
            Nestled in a serene location, Ouberge des Artistes offers a unique blend of comfort, 
            creativity, and culinary excellence. Our guesthouse is designed to inspire and rejuvenate, 
            providing you with an unforgettable experience.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🏨</span>
              </div>
              <h3 className="text-2xl font-semibold text-amber-800 mb-4 font-playfair">Comfortable Rooms</h3>
              <p className="text-gray-600 font-inter">
                Beautifully appointed rooms with artistic touches, modern amenities, and stunning views.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🍽️</span>
              </div>
              <h3 className="text-2xl font-semibold text-amber-800 mb-4 font-playfair">Exquisite Cuisine</h3>
              <p className="text-gray-600 font-inter">
                Savor delicious local and international dishes prepared with fresh, seasonal ingredients.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🌳</span>
              </div>
              <h3 className="text-2xl font-semibold text-amber-800 mb-4 font-playfair">Peaceful Spaces</h3>
              <p className="text-gray-600 font-inter">
                Relax in our beautiful garden, refresh in the pool, or find inspiration in our artistic spaces.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="section-padding bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-amber-800 mb-6 font-playfair">
                Your Perfect Getaway Awaits
              </h2>
              <p className="text-lg text-gray-700 mb-8 font-inter">
                Whether you're seeking a romantic retreat, a family vacation, or a peaceful escape, 
                our guesthouse offers the perfect setting for your stay.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center">
                    <span className="text-amber-800">✓</span>
                  </div>
                  <span className="text-gray-700 font-inter">Free breakfast included</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center">
                    <span className="text-amber-800">✓</span>
                  </div>
                  <span className="text-gray-700 font-inter">Pool and garden access</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center">
                    <span className="text-amber-800">✓</span>
                  </div>
                  <span className="text-gray-700 font-inter">On-site restaurant</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center">
                    <span className="text-amber-800">✓</span>
                  </div>
                  <span className="text-gray-700 font-inter">Artistic ambiance</span>
                </div>
              </div>
              
              <div className="mt-8">
                <Link href="/rooms" className="btn-primary">
                  View Our Rooms
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Image
                  src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Beautiful room interior"
                  width={300}
                  height={200}
                  className="rounded-lg shadow-lg"
                />
                <Image
                  src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Swimming pool"
                  width={300}
                  height={200}
                  className="rounded-lg shadow-lg mt-8"
                />
                <Image
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Restaurant dining"
                  width={300}
                  height={200}
                  className="rounded-lg shadow-lg -mt-8"
                />
                <Image
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Garden view"
                  width={300}
                  height={200}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-amber-800 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-playfair">
            Ready for Your Artistic Escape?
          </h2>
          <p className="text-xl mb-8 opacity-90 font-inter">
            Book your stay today and discover the perfect blend of comfort, creativity, and cuisine.
          </p>
          <Link href="/book" className="btn-secondary bg-white text-amber-800 hover:bg-amber-50">
            Reserve Your Room
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm font-playfair">OA</span>
            </div>
            <span className="text-xl font-bold font-playfair">Ouberge des Artistes</span>
          </div>
          <p className="text-gray-400 font-inter">&copy; 2024 Ouberge des Artistes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
