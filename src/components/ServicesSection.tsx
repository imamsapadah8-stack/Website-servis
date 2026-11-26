import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { APPLIANCE_SERVICES, type ApplianceService } from '../data/services';
import { formatRupiah } from '../utils/repairLogic';
import { ApplianceIcon } from './ApplianceIcon';
import { RevealOnScroll } from './RevealOnScroll';

interface ServicesSectionProps {
  onSelectServiceForEstimate: (applianceId: string) => void;
  onSelectServiceForBooking: (applianceId: string) => void;
}

type FilterKey = 'all' | 'pendingin-cuci' | 'hiburan-dapur' | 'harian';

const FILTER_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Semua (9)' },
  { key: 'pendingin-cuci', label: 'AC, Kulkas & Cuci' },
  { key: 'hiburan-dapur', label: 'TV & Alat Dapur' },
  { key: 'harian', label: 'Kipas & Pemanas' },
];

function matchesFilter(service: ApplianceService, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  if (filter === 'pendingin-cuci') {
    return service.category === 'pendingin' || service.category === 'cuci';
  }
  if (filter === 'hiburan-dapur') {
    return service.category === 'hiburan' || service.category === 'dapur';
  }
  return service.category === 'harian';
}

export function ServicesSection({
  onSelectServiceForEstimate,
  onSelectServiceForBooking,
}: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredServices = APPLIANCE_SERVICES.filter((item) =>
    matchesFilter(item, activeFilter),
  );

  return (
    <section id="layanan" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div className="max-w-xl">
              <p className="text-sm font-semibold text-teal-800 mb-2">
                Layanan Perbaikan Elektronik
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
                style={{ textWrap: 'balance' }}
              >
                Semua Elektronik Rumah Tangga, Ditangani Satu Pintu
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Pilih jenis barang Anda untuk melihat keluhan yang sering kami tangani beserta
                perkiraan biaya awalnya.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter kategori barang elektronik"
              className="flex flex-wrap lg:flex-nowrap items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start shrink-0"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-teal-800 ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </RevealOnScroll>

        {/* Service Cards Grid */}
        <div
          data-testid="services-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-colors hover:border-teal-700/40"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-11 h-11 rounded-lg bg-teal-50 border border-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                    <ApplianceIcon icon={service.icon} className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-slate-500">Mulai dari</span>
                    <span className="font-mono text-base font-semibold text-teal-900 tabular-nums">
                      {formatRupiah(service.startingPrice)}
                    </span>
                  </div>
                </div>

                {/* Unboxed metadata line */}
                <p className="text-xs text-slate-500 mb-1.5">
                  {service.categoryLabel}
                  <span aria-hidden="true"> · </span>
                  {service.homeServiceSupported ? 'Bisa Home Service' : 'Bengkel / Antar-Jemput'}
                </p>

                <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                  {service.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  {service.shortDesc}
                </p>

                <div className="pt-3 border-t border-slate-100 mb-5">
                  <p className="text-xs font-semibold text-slate-700 mb-2">
                    Kerusakan umum yang sering ditangani:
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-600">
                    {service.commonIssues.map((issue) => (
                      <li key={issue} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-teal-700 shrink-0"
                        />
                        <span>{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectServiceForEstimate(service.id)}
                  className="flex-1 inline-flex items-center justify-center px-3.5 py-2.5 text-sm font-semibold text-teal-900 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-teal-800"
                >
                  Hitung Biaya
                </button>
                <button
                  type="button"
                  onClick={() => onSelectServiceForBooking(service.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-orange-600"
                >
                  Pesan
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Transparent Pricing & Warranty Rules Block */}
        <RevealOnScroll className="mt-12 sm:mt-14">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="max-w-2xl mb-6">
              <p className="text-sm font-semibold text-teal-800 mb-1.5">
                Aturan Harga Transparan Kawula
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Biaya Cek, Biaya Jasa, dan Syarat Garansi Jelas Sejak Awal
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Biaya Cek & Kunjungan</p>
                <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mb-2">
                  {formatRupiah(BUSINESS_CONFIG.pricingPolicy.inspectionFeeHome)}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Berlaku untuk pengecekan ke rumah di area Malang.{' '}
                  <strong className="font-semibold text-teal-900">
                    GRATIS jika Anda jadi melanjutkan servis.
                  </strong>{' '}
                  Bawa langsung ke bengkel? Cek gratis tanpa syarat.
                </p>
              </div>

              <div className="md:border-l md:border-slate-200 md:pl-6">
                <p className="text-xs font-medium text-slate-500 mb-1">Biaya Jasa & Suku Cadang</p>
                <p className="font-display text-2xl font-bold text-slate-900 mb-2">
                  Disepakati di Awal
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Setelah dicek, teknisi menyebut total biaya jasa dan harga suku cadang. Anda bebas
                  memilih opsi suku cadang dan baru dikerjakan setelah Anda setuju.
                </p>
              </div>

              <div className="md:border-l md:border-slate-200 md:pl-6">
                <p className="text-xs font-medium text-slate-500 mb-1">Jaminan Perbaikan</p>
                <p className="font-mono text-2xl font-bold text-teal-900 tabular-nums mb-2">
                  Garansi {BUSINESS_CONFIG.pricingPolicy.warrantyDays} Hari
                </p>
                <ul className="space-y-1.5 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-teal-800 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Berlaku untuk kerusakan dan komponen yang sama pada nota resmi.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-teal-800 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>Gratis biaya jasa kunjungan ulang selama masa garansi aktif.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
