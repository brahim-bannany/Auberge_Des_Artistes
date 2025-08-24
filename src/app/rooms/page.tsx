'use client';

import Navigation from '@/components/Navigation';
import Image from 'next/image';
import Link from 'next/link';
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

  const handleGeneralWhatsApp = () => {
    const message = "Hello, I have questions about booking a room at Auberge des Artistes. Can you help me?";
    const phoneNumber = '+212625784105';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      <Navigation />
      
      {/* Header */}
      <section className="section-padding bg-white">
        <div className="container-responsive text-center">
          <h1 className="text-responsive-xl font-bold text-amber-800 mb-4 sm:mb-6 font-playfair">
            {t('title')}
          </h1>
          <p className="text-responsive-sm text-gray-700 max-w-3xl mx-auto font-inter">
            {t('subtitle')}
          </p>
        </div>
      </section>

      {/* Rooms Grid - Simplified Cards */}
      <section className="section-padding">
        <div className="container-responsive">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rooms.map((room) => (
              <Link key={room.id} href={`/rooms/${room.key}`}>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105">
                  <div className="relative h-48">
                    <Image
                      src={room.image}
                      alt={t(`rooms.${room.key}.name`)}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-amber-600 text-white px-3 py-1 rounded-lg font-bold text-sm">
                      €{room.price}/nuit
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-xl font-bold text-amber-800 mb-2 font-playfair">
                      {t(`rooms.${room.key}.name`)}
                    </h3>

                    <div className="grid grid-cols-3 gap-2 mb-3 text-xs bg-amber-50 p-2 rounded">
                      <div className="text-center">
                        <span className="font-semibold text-amber-700 block">Surface</span>
                        <p className="text-gray-700">{t(`rooms.${room.key}.size`)}</p>
                      </div>
                      <div className="text-center">
                        <span className="font-semibold text-amber-700 block">Lits</span>
                        <p className="text-gray-700">{t(`rooms.${room.key}.beds`)}</p>
                      </div>
                      <div className="text-center">
                        <span className="font-semibold text-amber-700 block">Vue</span>
                        <p className="text-gray-700">{t(`rooms.${room.key}.view`)}</p>
                      </div>
                    </div>
                    
                    <div className="w-full bg-amber-100 text-amber-800 py-2 px-4 rounded-lg hover:bg-amber-200 transition-colors font-medium text-sm text-center">
                      Voir les détails & Réserver
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-amber-800 text-white text-center">
        <div className="container-responsive max-w-4xl">
          <h2 className="text-responsive-lg font-bold mb-4 sm:mb-6 font-playfair">
            {t('needHelp')}
          </h2>
          <p className="text-responsive-sm mb-6 sm:mb-8 opacity-90 font-inter">
            {t('helpDescription')}
          </p>
          <button
            onClick={handleGeneralWhatsApp}
            className="btn-secondary bg-white text-amber-800 hover:bg-amber-50 btn-responsive"
          >
            {t('contactWhatsApp')}
          </button>
        </div>
      </section>
    </div>
  );
}
