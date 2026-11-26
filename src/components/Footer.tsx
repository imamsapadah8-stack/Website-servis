import { BUSINESS_CONFIG } from '../config/business';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          {/* Kolom Brand */}
          <div className="md:col-span-4 space-y-3">
            <BrandLogo tone="light" />
            <p className="text-sm text-slate-300 leading-relaxed max-w-xs">
              {BUSINESS_CONFIG.tagline} Layanan perbaikan elektronik rumah tangga panggilan dan
              antar-jemput di {BUSINESS_CONFIG.city}.
            </p>
          </div>

          {/* Kolom Navigasi */}
          <div className="md:col-span-2 space-y-2.5">
            <h3 className="font-display text-sm font-bold text-white">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#beranda" className="hover:text-white transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-white transition-colors">
                  Daftar Layanan
                </a>
              </li>
              <li>
                <a href="#estimasi-cek" className="hover:text-white transition-colors">
                  Kalkulator Biaya
                </a>
              </li>
              <li>
                <a href="#cek-status" className="hover:text-white transition-colors">
                  Cek Status Servis
                </a>
              </li>
              <li>
                <a href="#pesan-servis" className="hover:text-white transition-colors">
                  Pesan Servis
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom Kontak */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="font-display text-sm font-bold text-white">Kontak Bengkel</h3>
            <p className="text-sm text-slate-300 leading-relaxed">{BUSINESS_CONFIG.address}</p>
            <p className="font-mono text-sm text-orange-300 tabular-nums">
              WA: {BUSINESS_CONFIG.whatsappDisplay}
            </p>
            <p className="text-xs text-slate-400">
              Senin–Sabtu 08.00–20.00 · Minggu 09.00–17.00
            </p>
          </div>

          {/* Kolom Kebijakan Garansi */}
          <div id="kebijakan-garansi" className="md:col-span-3 space-y-2.5">
            <h3 className="font-display text-sm font-bold text-white">Kebijakan Garansi</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Setiap servis bergaransi {BUSINESS_CONFIG.pricingPolicy.warrantyDays} hari untuk
              kerusakan dan suku cadang yang sama sesuai nota resmi. Garansi tidak berlaku akibat
              kerusakan fisik baru, kemasukan air, atau gangguan listrik rumah yang ekstrem.
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {year} {BUSINESS_CONFIG.fullName}. Semua hak dilindungi.
          </p>
          <p>Melayani Malang Raya · Home Service & Antar-Jemput</p>
        </div>
      </div>
    </footer>
  );
}
