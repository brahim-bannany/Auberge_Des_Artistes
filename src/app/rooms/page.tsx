'use client';

import Navigation from '@/components/Navigation';
import Image from 'next/image';
import { useTranslations } from '@/hooks/useTranslations';
import { useState } from 'react';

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
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null);

  const handleWhatsAppBooking = (roomKey: string, price: number) => {
    const roomName = t(`rooms.${roomKey}.name`);
    const message = `Hello, I would like to reserve the ${roomName} room at Auberge des Artistes (€${price}/night). Please confirm availability.`;
    const phoneNumber = '+212625784105';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleGeneralWhatsApp = () => {
    const message = "Hello, I have questions about booking a room at Auberge des Artistes. Can you help me?";
    const phoneNumber = '+212625784105';
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const openRoomDetails = (room: typeof rooms[0]) => {
    setSelectedRoom(room);
  };

  const closeRoomDetails = () => {
    setSelectedRoom(null);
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
              <div key={room.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer" 
                   onClick={() => openRoomDetails(room)}>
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
                  
                  <button className="w-full bg-amber-100 text-amber-800 py-2 px-4 rounded-lg hover:bg-amber-200 transition-colors font-medium text-sm">
                    Voir les détails
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Room Details Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="relative h-64 md:h-80">
              <Image
                src={selectedRoom.image}
                alt={t(`rooms.${selectedRoom.key}.name`)}
                fill
                className="object-cover"
              />
              <button
                onClick={closeRoomDetails}
                className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 text-gray-800 w-8 h-8 rounded-full flex items-center justify-center font-bold text-lg"
              >
                ×
              </button>
              <div className="absolute top-4 left-4 bg-amber-600 text-white px-4 py-2 rounded-lg font-bold">
                €{selectedRoom.price}{tCommon('common.perNight')}
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              <h2 className="text-3xl font-bold text-amber-800 mb-4 font-playfair">
                {t(`rooms.${selectedRoom.key}.name`)}
              </h2>

              {/* Room Specs */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-amber-50 p-4 rounded-lg">
                <div className="text-center">
                  <span className="font-semibold text-amber-700 block text-sm">{tCommon('common.size')}:</span>
                  <p className="text-gray-700 text-lg">{t(`rooms.${selectedRoom.key}.size`)}</p>
                </div>
                <div className="text-center">
                  <span className="font-semibold text-amber-700 block text-sm">{tCommon('common.beds')}:</span>
                  <p className="text-gray-700 text-lg">{t(`rooms.${selectedRoom.key}.beds`)}</p>
                </div>
                <div className="text-center">
                  <span className="font-semibold text-amber-700 block text-sm">{tCommon('common.view')}:</span>
                  <p className="text-gray-700 text-lg">{t(`rooms.${selectedRoom.key}.view`)}</p>
                </div>
              </div>
              
              {/* Description */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-amber-800 mb-3">Description</h3>
                <p className="text-gray-700 font-inter leading-relaxed">
                  {t(`rooms.${selectedRoom.key}.description`)}
                </p>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-amber-800 mb-3">{tCommon('common.features')}:</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {(Array.isArray(t(`rooms.${selectedRoom.key}.features`)) ? t(`rooms.${selectedRoom.key}.features`) : []).map((feature: string, index: number) => (
                    <div key={index} className="flex items-center space-x-2">
                      <span className="w-2 h-2 bg-amber-600 rounded-full flex-shrink-0"></span>
                      <span className="text-gray-700 font-inter">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Bonuses */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-amber-800 mb-3">Bonus Inclus:</h3>
                <div className="flex flex-wrap gap-2">
                  {(Array.isArray(t(`rooms.${selectedRoom.key}.bonuses`)) ? t(`rooms.${selectedRoom.key}.bonuses`) : []).map((bonus: string, index: number) => (
                    <span
                      key={index}
                      className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      ✓ {bonus}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => handleWhatsAppBooking(selectedRoom.key, selectedRoom.price)}
                  className="flex-1 btn-primary font-semibold flex items-center justify-center space-x-2"
                >
                  <span>📱</span>
                  <span>{tCommon('common.reserveViaWhatsApp')}</span>
                </button>
                <button
                  onClick={closeRoomDetails}
                  className="flex-1 btn-secondary"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
