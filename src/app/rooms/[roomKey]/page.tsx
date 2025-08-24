'use client';

import Navigation from '@/components/Navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from '@/hooks/useTranslations';
import { useState } from 'react';
import { useParams, notFound } from 'next/navigation';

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

export default function RoomDetailsPage() {
  const params = useParams();
  const roomKey = params.roomKey as string;
  const { t } = useTranslations('rooms');
  const { t: tCommon } = useTranslations('common');

  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');

  // Find the room data
  const room = rooms.find(r => r.key === roomKey);
  
  if (!room) {
    notFound();
  }

  const handleBooking = () => {
    if (!checkIn || !checkOut) {
      alert('Veuillez remplir les dates d\'arrivée et de départ');
      return;
    }

    const roomName = t(`rooms.${room.key}.name`);
    let message = `Hello, I would like to make a reservation at Auberge des Artistes:\n\n`;
    message += `🏨 Room: ${roomName}\n`;
    message += `💰 Price: €${room.price}/night\n`;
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
      
      {/* Back to Rooms */}
      <section className="bg-white py-4">
        <div className="container-responsive">
          <Link href="/rooms" className="inline-flex items-center text-amber-700 hover:text-amber-800 font-medium">
            <span className="mr-2">←</span> Retour aux chambres
          </Link>
        </div>
      </section>

      {/* Room Header */}
      <section className="bg-white pb-8">
        <div className="container-responsive">
          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Room Image */}
            <div className="relative h-64 md:h-96 rounded-xl overflow-hidden shadow-lg">
              <Image
                src={room.image}
                alt={t(`rooms.${room.key}.name`)}
                fill
                className="object-cover"
              />
              <div className="absolute top-4 right-4 bg-amber-600 text-white px-4 py-2 rounded-lg font-bold">
                €{room.price}/nuit
              </div>
            </div>

            {/* Room Info */}
            <div>
              <h1 className="text-4xl font-bold text-amber-800 mb-4 font-playfair">
                {t(`rooms.${room.key}.name`)}
              </h1>

              {/* Room Specs */}
              <div className="grid grid-cols-3 gap-4 mb-6 bg-amber-50 p-4 rounded-lg">
                <div className="text-center">
                  <span className="font-semibold text-amber-700 block">{tCommon('common.size')}:</span>
                  <p className="text-gray-700 text-lg">{t(`rooms.${room.key}.size`)}</p>
                </div>
                <div className="text-center">
                  <span className="font-semibold text-amber-700 block">{tCommon('common.beds')}:</span>
                  <p className="text-gray-700 text-lg">{t(`rooms.${room.key}.beds`)}</p>
                </div>
                <div className="text-center">
                  <span className="font-semibold text-amber-700 block">{tCommon('common.view')}:</span>
                  <p className="text-gray-700 text-lg">{t(`rooms.${room.key}.view`)}</p>
                </div>
              </div>
              
              {/* Description */}
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-amber-800 mb-3 font-playfair">Description</h2>
                <p className="text-gray-700 font-inter leading-relaxed">
                  {t(`rooms.${room.key}.description`)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Room Details & Booking */}
      <section className="section-padding">
        <div className="container-responsive">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Features & Amenities */}
            <div className="space-y-8">
              {/* Features */}
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-2xl font-semibold text-amber-800 mb-4 font-playfair">{tCommon('common.features')}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(Array.isArray(t(`rooms.${room.key}.features`)) ? t(`rooms.${room.key}.features`) : []).map((feature: string, index: number) => (
                    <div key={index} className="flex items-center space-x-3">
                      <span className="w-2 h-2 bg-amber-600 rounded-full flex-shrink-0"></span>
                      <span className="text-gray-700 font-inter">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Bonuses */}
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-2xl font-semibold text-amber-800 mb-4 font-playfair">Bonus Inclus</h3>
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

              {/* What's Included */}
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-2xl font-semibold text-amber-800 mb-4 font-playfair">Ce qui est inclus</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-sm">✓</span>
                    <span className="font-inter">Petit-déjeuner quotidien gratuit</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-sm">✓</span>
                    <span className="font-inter">Accès piscine et jardin</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-sm">✓</span>
                    <span className="font-inter">Wi-Fi gratuit partout</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-sm">✓</span>
                    <span className="font-inter">Accès à tous les espaces communs</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-sm">✓</span>
                    <span className="font-inter">Support client 24h/24 et 7j/7</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <div className="bg-white p-8 rounded-xl shadow-lg h-fit">
              <h3 className="text-3xl font-bold text-amber-800 mb-6 font-playfair">
                Réserver cette chambre
              </h3>
              
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-lg font-semibold text-amber-800 mb-3">
                      Date d'arrivée *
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
                      Date de départ *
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
                    Nombre d'invités
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full p-4 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 font-inter"
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'Invité' : 'Invités'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-amber-800 mb-3">
                    Demandes spéciales (Optionnel)
                  </label>
                  <textarea
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Toute exigence spéciale, restrictions alimentaires, détails de célébration, etc."
                    rows={4}
                    className="w-full p-4 border border-amber-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 font-inter resize-none"
                  />
                </div>

                <button
                  onClick={handleBooking}
                  className="w-full btn-primary text-lg font-semibold flex items-center justify-center space-x-3"
                >
                  <span>📱</span>
                  <span>Réserver via WhatsApp</span>
                </button>

                <p className="text-sm text-gray-600 text-center font-inter">
                  * Champs obligatoires. Vous serez redirigé vers WhatsApp pour compléter votre réservation.
                </p>
              </div>

              {/* Booking Info */}
              <div className="mt-8 bg-amber-50 p-6 rounded-lg">
                <h4 className="text-lg font-semibold text-amber-800 mb-3">Informations de réservation</h4>
                <div className="space-y-2 text-gray-700 font-inter text-sm">
                  <p><strong>Arrivée :</strong> À partir de 15h00</p>
                  <p><strong>Départ :</strong> Jusqu'à 11h00</p>
                  <p><strong>Annulation :</strong> Gratuite jusqu'à 24h avant l'arrivée</p>
                  <p><strong>Paiement :</strong> Espèces ou carte acceptées à l'arrivée</p>
                  <p><strong>Confirmation :</strong> Instantanée via WhatsApp</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
