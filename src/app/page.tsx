'use client';

import Navigation from '@/components/Navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from '@/hooks/useTranslations';

export default function Home() {
  const { t } = useTranslations();

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[500px] flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/70 to-orange-800/70 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')`
          }}
        ></div>

        <div className="relative z-20 hero-content text-white container-responsive">
          <h1 className="hero-title font-playfair mb-4 sm:mb-6">
            {t('hero.title')}
          </h1>
          <p className="hero-subtitle font-inter opacity-90 mb-6 sm:mb-8 max-w-3xl mx-auto">
            {t('hero.subtitle')}
          </p>
          <div className="hero-buttons flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <Link href="/rooms" className="btn-primary btn-responsive min-w-[200px]">
              {t('hero.exploreRooms')}
            </Link>
            <Link href="/book" className="btn-secondary bg-white/20 border-white text-white hover:bg-white hover:text-amber-800 btn-responsive min-w-[200px]">
              {t('hero.bookNow')}
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="section-padding bg-white">
        <div className="container-responsive text-center">
          <h2 className="text-responsive-xl font-bold text-amber-800 mb-6 sm:mb-8 font-playfair">
            {t('welcome.title')}
          </h2>
          <p className="text-responsive-sm text-gray-700 mb-8 sm:mb-12 max-w-3xl mx-auto font-inter">
            {t('welcome.description')}
          </p>

          <div className="grid-responsive-features">
            <div className="text-center mobile-center p-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl sm:text-3xl">🏨</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-amber-800 mb-3 sm:mb-4 font-playfair">{t('welcome.comfortableRooms.title')}</h3>
              <p className="text-sm sm:text-base text-gray-600 font-inter">
                {t('welcome.comfortableRooms.description')}
              </p>
            </div>

            <div className="text-center mobile-center p-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl sm:text-3xl">🍽️</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-amber-800 mb-3 sm:mb-4 font-playfair">{t('welcome.exquisiteCuisine.title')}</h3>
              <p className="text-sm sm:text-base text-gray-600 font-inter">
                {t('welcome.exquisiteCuisine.description')}
              </p>
            </div>

            <div className="text-center mobile-center p-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl sm:text-3xl">🌳</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold text-amber-800 mb-3 sm:mb-4 font-playfair">{t('welcome.peacefulSpaces.title')}</h3>
              <p className="text-sm sm:text-base text-gray-600 font-inter">
                {t('welcome.peacefulSpaces.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="section-padding bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container-responsive">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-responsive-lg font-bold text-amber-800 mb-4 sm:mb-6 font-playfair mobile-center lg:text-left">
                {t('features.title')}
              </h2>
              <p className="text-responsive-sm text-gray-700 mb-6 sm:mb-8 font-inter mobile-center lg:text-left">
                {t('features.description')}
              </p>

              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-amber-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-amber-800 text-sm sm:text-base">✓</span>
                  </div>
                  <span className="text-sm sm:text-base text-gray-700 font-inter">{t('features.freeBreakfast')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-amber-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-amber-800 text-sm sm:text-base">✓</span>
                  </div>
                  <span className="text-sm sm:text-base text-gray-700 font-inter">{t('features.poolAccess')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-amber-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-amber-800 text-sm sm:text-base">✓</span>
                  </div>
                  <span className="text-sm sm:text-base text-gray-700 font-inter">{t('features.restaurant')}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-amber-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-amber-800 text-sm sm:text-base">✓</span>
                  </div>
                  <span className="text-sm sm:text-base text-gray-700 font-inter">{t('features.artisticAmbiance')}</span>
                </div>
              </div>

              <div className="mt-6 sm:mt-8 mobile-center lg:text-left">
                <Link href="/rooms" className="btn-primary btn-responsive">
                  {t('features.viewRooms')}
                </Link>
              </div>
            </div>

            <div className="relative order-1 lg:order-2">
              <div className="image-grid-responsive">
                <Image
                  src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Beautiful room interior"
                  width={300}
                  height={200}
                  className="rounded-lg shadow-lg w-full h-32 sm:h-40 lg:h-48 object-cover"
                />
                <Image
                  src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Swimming pool"
                  width={300}
                  height={200}
                  className="rounded-lg shadow-lg mt-4 sm:mt-8 w-full h-32 sm:h-40 lg:h-48 object-cover"
                />
                <Image
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Restaurant dining"
                  width={300}
                  height={200}
                  className="rounded-lg shadow-lg -mt-4 sm:-mt-8 w-full h-32 sm:h-40 lg:h-48 object-cover"
                />
                <Image
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Garden view"
                  width={300}
                  height={200}
                  className="rounded-lg shadow-lg w-full h-32 sm:h-40 lg:h-48 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="section-padding bg-amber-800 text-white text-center">
        <div className="container-responsive max-w-4xl">
          <h2 className="text-responsive-lg font-bold mb-4 sm:mb-6 font-playfair">
            {t('cta.title')}
          </h2>
          <p className="text-responsive-sm mb-6 sm:mb-8 opacity-90 font-inter">
            {t('cta.description')}
          </p>
          <Link href="/book" className="btn-secondary bg-white text-amber-800 hover:bg-amber-50 btn-responsive">
            {t('cta.reserveRoom')}
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-6 sm:py-8">
        <div className="container-responsive text-center">
          <div className="flex items-center justify-center space-x-2 sm:space-x-3 mb-3 sm:mb-4">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs sm:text-sm font-playfair">OA</span>
            </div>
            <span className="text-lg sm:text-xl font-bold font-playfair">Auberge des Artistes</span>
          </div>
          <p className="text-sm sm:text-base text-gray-400 font-inter">{t('footer.copyright')}</p>
        </div>
      </footer>
    </div>
  );
}
