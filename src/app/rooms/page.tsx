'use client';

import Navigation from '@/components/Navigation';
import Image from 'next/image';
import { useTranslations } from '@/hooks/useTranslations';

const rooms = [
  {
    id: 1,
    key: 'deluxe-garden',
    image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 120,
  },
  {
    id: 2,
    key: 'classic-twin',
    image: 'https://images.unsplash.com/photo-1568495248636-6432b97bd949?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 95,
  },
  {
    id: 3,
    key: 'superior-suite',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 180,
  },
  {
    id: 4,
    key: 'artist-loft',
    image: 'https://images.unsplash.com/photo-1560347876-aeef00ee58a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 150,
  },
  {
    id: 5,
    key: 'family-room',
    image: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 200,
  },
  {
    id: 6,
    key: 'romantic-escape',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    price: 160,
  }
];

export default function RoomsPage() {
  const { t } = useTranslations('rooms');
  const { t: tCommon } = useTranslations('common');

  const handleWhatsAppBooking = (roomKey: string, price: number) => {
    const roomName = t(`rooms.${roomKey}.name`);
    const message = `Hello, I would like to reserve the ${roomName} room at Ouberge des Artistes (€${price}/night). Please confirm availability.`;
    const phoneNumber = '+212625784105';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleGeneralWhatsApp = () => {
    const message = "Hello, I have questions about booking a room at Ouberge des Artistes. Can you help me?";
    const phoneNumber = '+212625784105';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Navigation />
      
      {/* Header */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-amber-800 mb-6 font-playfair">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto font-inter">
            {t('subtitle')}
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
                    alt={t(`rooms.${room.key}.name`)}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-amber-600 text-white px-4 py-2 rounded-lg font-bold">
                    €{room.price}{tCommon('common.perNight')}
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-3xl font-bold text-amber-800 mb-4 font-playfair">
                    {t(`rooms.${room.key}.name`)}
                  </h3>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6 text-sm bg-amber-50 p-4 rounded-lg">
                    <div>
                      <span className="font-semibold text-amber-700">{tCommon('common.size')}:</span>
                      <p className="text-gray-700">{t(`rooms.${room.key}.size`)}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-amber-700">{tCommon('common.beds')}:</span>
                      <p className="text-gray-700">{t(`rooms.${room.key}.beds`)}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-amber-700">{tCommon('common.view')}:</span>
                      <p className="text-gray-700">{t(`rooms.${room.key}.view`)}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-6 font-inter leading-relaxed">
                    {t(`rooms.${room.key}.description`)}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-amber-800 mb-3">{tCommon('common.features')}:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {(Array.isArray(t(`rooms.${room.key}.features`)) ? t(`rooms.${room.key}.features`) : []).map((feature: string, index: number) => (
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
                      {(Array.isArray(t(`rooms.${room.key}.bonuses`)) ? t(`rooms.${room.key}.bonuses`) : []).map((bonus: string, index: number) => (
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
                    onClick={() => handleWhatsAppBooking(room.key, room.price)}
                    className="w-full btn-primary text-lg font-semibold flex items-center justify-center space-x-2"
                  >
                    <span>📱</span>
                    <span>{tCommon('common.reserveViaWhatsApp')}</span>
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
            {t('needHelp')}
          </h2>
          <p className="text-xl mb-8 opacity-90 font-inter">
            {t('helpDescription')}
          </p>
          <button
            onClick={handleGeneralWhatsApp}
            className="btn-secondary bg-white text-amber-800 hover:bg-amber-50"
          >
            {t('contactWhatsApp')}
          </button>
        </div>
      </section>
    </div>
  );
}
