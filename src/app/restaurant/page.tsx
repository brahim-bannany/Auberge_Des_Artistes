'use client';

import Navigation from '@/components/Navigation';
import Image from 'next/image';
import { useState } from 'react';

const menuCategories = [
  {
    id: 'appetizers',
    name: '🥗 Appetizers',
    items: [
      {
        name: 'Moroccan Mezze Platter',
        description: 'Traditional selection of hummus, baba ganoush, olives, and fresh bread',
        price: 18,
        image: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Artisan Cheese Board',
        description: 'Local cheeses with honey, nuts, and seasonal fruits',
        price: 22,
        image: 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Grilled Vegetable Bruschetta',
        description: 'Toasted bread topped with fresh grilled vegetables and herbs',
        price: 15,
        image: 'https://images.unsplash.com/photo-1572441713132-51c75654db73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'mains',
    name: '🍽️ Main Courses',
    items: [
      {
        name: 'Traditional Tagine',
        description: 'Slow-cooked lamb with apricots, almonds, and aromatic spices',
        price: 28,
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Grilled Sea Bass',
        description: 'Fresh fish with lemon herbs and seasonal vegetables',
        price: 32,
        image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Artist\'s Pasta',
        description: 'Homemade pasta with truffle oil, mushrooms, and parmesan',
        price: 24,
        image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Vegetarian Couscous',
        description: 'Traditional couscous with seasonal vegetables and chickpeas',
        price: 22,
        image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Beef Tenderloin',
        description: 'Grilled beef with red wine reduction and roasted potatoes',
        price: 35,
        image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'desserts',
    name: '🍰 Desserts',
    items: [
      {
        name: 'Baklava Selection',
        description: 'Traditional honey-soaked pastries with nuts and spices',
        price: 12,
        image: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Chocolate Lava Cake',
        description: 'Warm chocolate cake with vanilla ice cream',
        price: 14,
        image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Fresh Fruit Tart',
        description: 'Seasonal fruits on pastry cream with almond crust',
        price: 13,
        image: 'https://images.unsplash.com/photo-1464347744102-11db6282bc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'beverages',
    name: '🥤 Beverages',
    items: [
      {
        name: 'Moroccan Mint Tea',
        description: 'Traditional blend of green tea with fresh mint',
        price: 6,
        image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Fresh Orange Juice',
        description: 'Locally sourced oranges, freshly squeezed',
        price: 8,
        image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'House Wine Selection',
        description: 'Red, white, or rosé - ask about our daily selection',
        price: 12,
        image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Artisan Coffee',
        description: 'Locally roasted coffee beans, various preparations',
        price: 5,
        image: 'https://images.unsplash.com/photo-1497636577773-f1231844b336?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ]
  },
  {
    id: 'breakfast',
    name: '🥐 Breakfast',
    items: [
      {
        name: 'Continental Breakfast',
        description: 'Fresh pastries, fruits, yogurt, and coffee or tea',
        price: 16,
        image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Artist\'s Full Breakfast',
        description: 'Eggs, local cheese, olives, bread, and traditional accompaniments',
        price: 20,
        image: 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      },
      {
        name: 'Pancakes & Fresh Fruit',
        description: 'Fluffy pancakes with seasonal fruit and maple syrup',
        price: 18,
        image: 'https://images.unsplash.com/photo-1554520735-0a6b8b6ce8b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
      }
    ]
  }
];

export default function RestaurantPage() {
  const [activeCategory, setActiveCategory] = useState('appetizers');

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Navigation />
      
      {/* Header */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-800 mb-6 font-playfair">
            Restaurant Menu
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-inter">
            Savor the flavors of Morocco and international cuisine in our welcoming restaurant. 
            Fresh ingredients, traditional recipes, and artistic presentation await you.
          </p>
        </div>
      </section>

      {/* Restaurant Ambiance */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl font-bold text-amber-800 mb-6 font-playfair">
                Dining Experience
              </h2>
              <p className="text-lg text-gray-700 mb-6 font-inter">
                Our restaurant combines traditional Moroccan hospitality with contemporary dining. 
                Enjoy your meal in our beautifully decorated dining room or on our garden terrace 
                under the stars.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center text-amber-800">✓</span>
                  <span className="font-inter">Fresh, locally sourced ingredients</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center text-amber-800">✓</span>
                  <span className="font-inter">Indoor and outdoor seating</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center text-amber-800">✓</span>
                  <span className="font-inter">Vegetarian and vegan options</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 bg-amber-200 rounded-full flex items-center justify-center text-amber-800">✓</span>
                  <span className="font-inter">Wine and beverage selection</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Restaurant interior"
                width={300}
                height={200}
                className="rounded-lg shadow-lg"
              />
              <Image
                src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Outdoor dining"
                width={300}
                height={200}
                className="rounded-lg shadow-lg mt-8"
              />
              <Image
                src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Chef preparing food"
                width={300}
                height={200}
                className="rounded-lg shadow-lg -mt-8"
              />
              <Image
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Beautiful dish presentation"
                width={300}
                height={200}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Menu Navigation */}
      <section className="bg-white py-8 sticky top-20 z-40 shadow-md">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${
                  activeCategory === category.id
                    ? 'bg-amber-600 text-white shadow-lg'
                    : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="section-padding">
        <div className="max-w-6xl mx-auto">
          {menuCategories.map((category) => (
            <div
              key={category.id}
              className={`${activeCategory === category.id ? 'block' : 'hidden'}`}
            >
              <h2 className="text-4xl font-bold text-amber-800 mb-8 text-center font-playfair">
                {category.name}
              </h2>
              <div className="grid lg:grid-cols-2 gap-8">
                {category.items.map((item, index) => (
                  <div key={index} className="card">
                    <div className="flex">
                      <div className="w-32 h-32 flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={128}
                          height={128}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 p-6">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-bold text-amber-800 font-playfair">
                            {item.name}
                          </h3>
                          <span className="text-2xl font-bold text-amber-600">
                            €{item.price}
                          </span>
                        </div>
                        <p className="text-gray-700 font-inter">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Restaurant Hours */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-amber-800 mb-8 font-playfair">
            Opening Hours
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-amber-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-amber-800 mb-4 font-playfair">Breakfast</h3>
              <p className="text-lg text-gray-700 font-inter">7:00 AM - 11:00 AM</p>
              <p className="text-sm text-gray-600 mt-2 font-inter">Daily</p>
            </div>
            
            <div className="bg-amber-50 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-amber-800 mb-4 font-playfair">Dinner</h3>
              <p className="text-lg text-gray-700 font-inter">6:00 PM - 10:00 PM</p>
              <p className="text-sm text-gray-600 mt-2 font-inter">Daily</p>
            </div>
          </div>

          <div className="mt-8 bg-green-50 p-6 rounded-lg">
            <p className="text-lg text-green-800 font-medium font-inter">
              🍽️ Reservations recommended for dinner service
            </p>
            <p className="text-green-700 mt-2 font-inter">
              Contact us via WhatsApp to reserve your table
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-amber-800 text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6 font-playfair">
            Reserve Your Table
          </h2>
          <p className="text-xl mb-8 opacity-90 font-inter">
            Experience our culinary artistry. Make a reservation for an unforgettable dining experience.
          </p>
          <button
            onClick={() => {
              const message = "Hello, I would like to make a dinner reservation at Ouberge des Artistes restaurant. Please confirm availability.";
              const phoneNumber = '+212625784105';
              const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
              window.open(whatsappUrl, '_blank');
            }}
            className="btn-secondary bg-white text-amber-800 hover:bg-amber-50"
          >
            Reserve via WhatsApp
          </button>
        </div>
      </section>
    </div>
  );
}
