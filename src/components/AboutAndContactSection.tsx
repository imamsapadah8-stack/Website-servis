import { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone, Wrench } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { TEAM_TECHNICIANS } from '../data/services';
import { buildWhatsAppUrl } from '../utils/repairLogic';
import { RevealOnScroll } from './RevealOnScroll';

export function AboutAndContactSection() {
  const [workshopImgFailed, setWorkshopImgFailed] = useState(false);

  const waUrl = buildWhatsAppUrl(
    BUSINESS_CONFIG.whatsappNumber,
    BUSINESS_CONFIG.defaultWhatsappGreeting,
  );

  return (
    <div className="bg-white">
      {/* Tentang Kami */}
      <section id="tentang" className="py-14 sm:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
            <div className="lg:col-span-6">
              <RevealOnScroll>
                <p className="text-sm font-semibold text-teal-800 mb-2">Tentang Kawula</p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  Dekat dengan Masyarakat Malang, Bekerja dengan Jujur dan Teliti
                </h2>
                <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                  <p>
                    Nama <strong className="font-semibold text-slate-900">Kawula</strong> lahir
                    dari semangat sederhana: menjadi bengkel servis tetangga yang bisa diandalkan
                    saat barang rumah tangga mendadak bermasalah. Banyak keluarga, anak kos, dan
                    pemilik usaha kecil ragu memanggil teknisi karena takut biaya mendadak atau
                    penjelasan yang berbelit-belit.
                  </p>
                  <p>
                    Karena itu kami menerapkan aturan kerja yang jelas: menjelaskan kerusakan
                    dengan bahasa sehari-hari, menyepakati harga sebelum membongkar, bekerja rapi
                    menjaga kebersihan rumah pelanggan, dan memberi garansi nyata 30 hari.
                  </p>
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                {!workshopImgFailed ? (
                  <img
                    src={BUSINESS_CONFIG.media.workshopPhoto}
                    alt={BUSINESS_CONFIG.media.workshopPhotoAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setWorkshopImgFailed(true)}
                    className="w-full aspect-[4/3] object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[4/3] bg-slate-900 text-white p-8 flex flex-col justify-between">
                    <Wrench className="w-9 h-9 text-orange-400" aria-hidden="true" />
                    <div>
                      <p className="font-display text-xl font-bold mb-1">
                        Bengkel Kawula – Lowokwaru, Malang
                      </p>
                      <p className="text-sm text-slate-300">
                        Peralatan ukur lengkap dan meja kerja terawat untuk pengujian komponen.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Tim Teknisi */}
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 mb-5">
              Tim Teknisi Utama Kami
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {TEAM_TECHNICIANS.map((tech) => (
                <div
                  key={tech.id}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2"
                >
                  <p className="text-xs font-medium text-teal-800">{tech.experience}</p>
                  <h4 className="font-display text-lg font-bold text-slate-900">{tech.name}</h4>
                  <p className="text-sm font-medium text-slate-700">{tech.specialty}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{tech.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Kontak & Lokasi */}
      <section id="kontak" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <RevealOnScroll>
            <div className="max-w-2xl mb-8 sm:mb-10">
              <p className="text-sm font-semibold text-teal-800 mb-2">Kontak & Lokasi Bengkel</p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
                style={{ textWrap: 'balance' }}
              >
                Hubungi Kami atau Antarkan Langsung ke Bengkel
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Mau tanya-tanya keluhan barang dulu lewat WhatsApp? Boleh sekali, konsultasi awal
                gratis dan ramah.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Informasi Kontak */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-teal-800 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      Alamat Bengkel
                    </h3>
                    <p className="text-sm text-slate-700 mt-0.5 leading-relaxed">
                      {BUSINESS_CONFIG.address}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{BUSINESS_CONFIG.addressNote}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-teal-800 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      Jam Operasional
                    </h3>
                    <ul className="mt-1 space-y-1 text-sm text-slate-700 tabular-nums">
                      {BUSINESS_CONFIG.operatingHours.map((row) => (
                        <li key={row.day} className="flex items-center justify-between gap-4">
                          <span>{row.day}:</span>
                          <span className="font-medium text-slate-900">{row.hours}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-teal-800 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      WhatsApp & Telepon
                    </h3>
                    <p className="font-mono text-sm font-semibold text-teal-900 mt-0.5 tabular-nums">
                      {BUSINESS_CONFIG.whatsappDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-teal-800 mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-900">
                      Email & Media Sosial
                    </h3>
                    <p className="text-sm text-slate-700 mt-0.5">{BUSINESS_CONFIG.socials.email}</p>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm font-medium text-teal-800">
                      <a
                        href={BUSINESS_CONFIG.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-orange-600 underline underline-offset-4"
                      >
                        Instagram ({BUSINESS_CONFIG.socials.instagramHandle})
                      </a>
                      <a
                        href={BUSINESS_CONFIG.socials.facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-orange-600 underline underline-offset-4"
                      >
                        Facebook ({BUSINESS_CONFIG.socials.facebookName})
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-5 py-3.5 text-base font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors min-h-[48px]"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                Chat Admin via WhatsApp
              </a>
            </div>

            {/* Peta Placeholder Wilayah Malang */}
            {/* GANTI: Ganti blok ilustrasi SVG di bawah ini dengan tag <iframe> Google Maps lokasi bengkel Anda jika sudah siap */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Peta Cakupan Layanan Malang & Sekitarnya
                  </h3>
                  <p className="text-xs text-slate-500">
                    Titik pusat bengkel di Lowokwaru, menjangkau seluruh Malang Raya.
                  </p>
                </div>
              </div>

              <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-teal-50/50">
                <svg
                  viewBox="0 0 640 340"
                  role="img"
                  aria-label="Ilustrasi peta cakupan layanan servis elektronik Kawula di Malang dan sekitarnya"
                  className="w-full h-auto block"
                >
                  <rect width="640" height="340" fill="#F0FDFA" />
                  {/* Jalan utama bergaya minimalis */}
                  <path
                    d="M0 175 H640 M315 0 V340 M120 40 L520 300 M90 290 L550 65"
                    stroke="#CCFBF1"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M0 175 H640 M315 0 V340"
                    stroke="#99F6E4"
                    strokeWidth="3"
                    strokeDasharray="8 6"
                  />
                  {/* Lingkaran radius layanan */}
                  <circle
                    cx="315"
                    cy="150"
                    r="128"
                    fill="#0F5E63"
                    fillOpacity="0.06"
                    stroke="#0F5E63"
                    strokeOpacity="0.25"
                    strokeDasharray="5 5"
                  />
                  {/* Titik wilayah sekitar */}
                  <g fill="#0F5E63" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="600">
                    <circle cx="96" cy="82" r="5" />
                    <text x="108" y="86">Dau / Landungsari</text>

                    <circle cx="355" cy="52" r="5" />
                    <text x="367" y="56">Singosari / Karangploso</text>

                    <circle cx="455" cy="145" r="5" />
                    <text x="467" y="149">Blimbing / Pakis</text>

                    <circle cx="290" cy="220" r="5" />
                    <text x="302" y="224">Klojen</text>

                    <circle cx="165" cy="255" r="5" />
                    <text x="177" y="259">Sukun</text>

                    <circle cx="430" cy="255" r="5" />
                    <text x="442" y="259">Kedungkandang</text>
                  </g>
                  {/* Pin bengkel utama Kawula */}
                  <g transform="translate(315, 138)">
                    <circle cx="0" cy="0" r="18" fill="#EA580C" fillOpacity="0.18" />
                    <circle cx="0" cy="0" r="9" fill="#EA580C" />
                    <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
                  </g>
                  <rect x="228" y="96" width="174" height="26" rx="6" fill="#0F172A" />
                  <text
                    x="315"
                    y="113"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fontSize="12"
                    fontWeight="700"
                  >
                    Bengkel Kawula (Lowokwaru)
                  </text>
                </svg>
              </div>

              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">Area Home Service:</span>
                {BUSINESS_CONFIG.coverageAreas.map((area, index) => (
                  <span key={area}>
                    {area}
                    {index < BUSINESS_CONFIG.coverageAreas.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
