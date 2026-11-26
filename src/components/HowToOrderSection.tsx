import { ORDER_STEPS } from '../data/services';
import { RevealOnScroll } from './RevealOnScroll';

export function HowToOrderSection() {
  return (
    <section id="cara-pesan" className="py-14 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-teal-800 mb-2">
                Cara Pesan & Alur Pengerjaan
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
                style={{ textWrap: 'balance' }}
              >
                Dari Pesan Sampai Bergaransi, Semua Langkahnya Jelas
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Tidak perlu bingung soal proses maupun biaya mendadak. Begini alur kerja teknisi
                Kawula setiap kali melayani pelanggan.
              </p>
            </div>

            <a
              href="#pesan-servis"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto min-h-[44px]"
            >
              Mulai Pesan Sekarang
            </a>
          </div>
        </RevealOnScroll>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ORDER_STEPS.map((step) => (
            <li
              key={step.number}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-sm font-bold text-orange-600 tabular-nums mb-3">
                  Langkah {step.number}
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
