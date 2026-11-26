import { useState } from 'react';
import { MessageCircle, ShieldCheck, Wrench } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildWhatsAppUrl } from '../utils/repairLogic';

const VALUE_PILLARS = [
  {
    number: '01',
    title: 'Teknisi Berpengalaman',
    desc: 'Terbiasa menangani berbagai merek elektronik rumah tangga dan usaha dengan kerja rapi.',
  },
  {
    number: '02',
    title: 'Harga Transparan di Awal',
    desc: 'Rincian biaya dijelaskan sebelum dibongkar. Tidak setuju? Tidak dipaksa lanjut servis.',
  },
  {
    number: '03',
    title: 'Garansi Servis 30 Hari',
    desc: 'Tenang setelah perbaikan dengan nota resmi dan garansi untuk keluhan yang sama.',
  },
  {
    number: '04',
    title: 'Respons Cepat & Ramah',
    desc: 'Bisa panggil ke rumah (home service) atau antar-jemput di area Malang dan sekitarnya.',
  },
] as const;

export function HeroSection() {
  const [imageFailed, setImageFailed] = useState(false);

  const waUrl = buildWhatsAppUrl(
    BUSINESS_CONFIG.whatsappNumber,
    BUSINESS_CONFIG.defaultWhatsappGreeting,
  );

  return (
    <section id="beranda" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-12 sm:pb-14">
        {/* 2-Column Hero Split with Balanced Alignment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-teal-800 mb-3">
              Servis Elektronik Rumah Tangga · {BUSINESS_CONFIG.city}
            </p>

            <h1
              className="font-display font-extrabold tracking-tight text-slate-900 leading-[1.12] mb-4"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.35rem)', textWrap: 'balance' }}
            >
              {BUSINESS_CONFIG.tagline}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-6">
              AC tidak dingin, kulkas mati, atau mesin cuci macet? Tim teknisi{' '}
              <strong className="font-semibold text-slate-800">Kawula</strong> siap datang ke
              rumah Anda atau menjemput barang ke bengkel. Penjelasan mudah dipahami, biaya jelas
              sebelum dikerjakan, dan bergaransi 30 hari.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6">
              <a
                href="#pesan-servis"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600 min-h-[48px]"
              >
                Pesan Servis
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800 min-h-[48px]"
              >
                <MessageCircle className="w-5 h-5 text-teal-800" aria-hidden="true" />
                Chat WhatsApp
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
              <span>Home Service</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Antar-Jemput</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>Buka Setiap Hari</span>
            </div>
          </div>

          {/* Right Media Column */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative w-full flex-1 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[240px] sm:min-h-[320px] lg:h-full">
              {!imageFailed ? (
                <img
                  src={BUSINESS_CONFIG.media.heroPhoto}
                  alt={BUSINESS_CONFIG.media.heroPhotoAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover aspect-video lg:aspect-auto"
                />
              ) : (
                <div className="w-full h-full min-h-[280px] bg-gradient-to-br from-teal-900 to-slate-900 text-white p-8 flex flex-col justify-between">
                  <Wrench className="w-10 h-10 text-orange-400" aria-hidden="true" />
                  <div>
                    <p className="font-display text-2xl font-bold mb-2">
                      Teknisi Kawula Siap Membantu
                    </p>
                    <p className="text-sm text-teal-100">
                      Servis AC, kulkas, mesin cuci, TV, hingga peralatan dapur di Malang dan sekitarnya.
                    </p>
                  </div>
                </div>
              )}

              {/* Bottom subtle scrim caption aligned left so bottom-right floating WA never overlaps */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-4 sm:p-5 text-white">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs sm:text-sm pr-36 sm:pr-0">
                  <span className="font-medium">
                    Rumah Tangga, Kos, Laundry & Warung di Malang
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-orange-300 font-medium whitespace-nowrap shrink-0">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    Garansi 30 Hari
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Value Strip Below Hero Split */}
        <div className="mt-8 sm:mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUE_PILLARS.map((pillar) => (
            <div key={pillar.number} className="space-y-1.5">
              <p className="font-mono text-xs font-semibold text-teal-800 tabular-nums">
                {pillar.number}
              </p>
              <h2 className="font-display text-base font-bold text-slate-900">
                {pillar.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
