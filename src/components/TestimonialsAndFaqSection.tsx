import { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { FAQ_ITEMS, TESTIMONIALS } from '../data/services';
import { RevealOnScroll } from './RevealOnScroll';

export function TestimonialsAndFaqSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <section className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Testimoni Pelanggan */}
        <div>
          <RevealOnScroll>
            <div className="max-w-2xl mb-8 sm:mb-10">
              <p className="text-sm font-semibold text-teal-800 mb-2">
                Kata Pelanggan di Malang
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
                style={{ textWrap: 'balance' }}
              >
                Dipercaya Keluarga, Pemilik Kos, hingga Pelaku Usaha Lokal
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Cerita nyata dari pelanggan yang sudah merasakan servis rapi dan transparan bersama
                tim Kawula.
              </p>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-orange-500 mb-3"
                    aria-label={`Penilaian ${item.rating} dari 5 bintang`}
                  >
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-orange-500 text-orange-500"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-base text-slate-700 leading-relaxed mb-5">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <p className="font-display text-sm font-bold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {item.role}
                    <span aria-hidden="true"> · </span>
                    {item.area}
                    <span aria-hidden="true"> · </span>
                    {item.appliance}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* FAQ Singkat & Lengkap */}
        <div id="faq" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <RevealOnScroll>
              <p className="text-sm font-semibold text-teal-800 mb-2">Pertanyaan Umum</p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
                style={{ textWrap: 'balance' }}
              >
                Hal yang Sering Ditanyakan Pelanggan
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Masih ada yang mengganjal soal biaya, garansi, atau jadwal kedatangan? Jawaban
                lengkapnya ada di samping.
              </p>
            </RevealOnScroll>
          </div>

          <div className="lg:col-span-8 divide-y divide-slate-200 bg-white border border-slate-200 rounded-xl overflow-hidden">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleFaq(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`panel-${faq.id}`}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-teal-800 min-h-[56px]"
                    >
                      <span className="font-display text-base font-semibold text-slate-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-teal-800' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`panel-${faq.id}`}
                      className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
