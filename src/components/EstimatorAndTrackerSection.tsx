import { type FormEvent, useEffect, useState } from 'react';
import { Calculator, CheckCircle2, Clock, Search, Wrench } from 'lucide-react';
import { APPLIANCE_SERVICES, type ServiceTicket } from '../data/services';
import {
  calculateEstimate,
  findTicketByCode,
  formatRupiah,
} from '../utils/repairLogic';
import { RevealOnScroll } from './RevealOnScroll';

interface EstimatorAndTrackerSectionProps {
  selectedApplianceId: string;
  tickets: ServiceTicket[];
  latestCreatedTicketCode: string | null;
  onApplyEstimateToBooking: (payload: {
    applianceId: string;
    complaint: string;
    serviceMode: 'home' | 'workshop';
  }) => void;
}

export function EstimatorAndTrackerSection({
  selectedApplianceId,
  tickets,
  latestCreatedTicketCode,
  onApplyEstimateToBooking,
}: EstimatorAndTrackerSectionProps) {
  const [applianceId, setApplianceId] = useState<string>(selectedApplianceId || 'ac');
  const [issueId, setIssueId] = useState<string>(
    APPLIANCE_SERVICES[0]?.issues[0]?.id ?? 'ac-cuci',
  );
  const [serviceMode, setServiceMode] = useState<'home' | 'workshop'>('home');

  const [ticketQuery, setTicketQuery] = useState<string>('KWL-2601');
  const [searchedTicket, setSearchedTicket] = useState<ServiceTicket | null>(
    () => findTicketByCode(tickets, 'KWL-2601'),
  );
  const [hasSearched, setHasSearched] = useState<boolean>(true);

  useEffect(() => {
    if (!selectedApplianceId) return;
    const found = APPLIANCE_SERVICES.find((a) => a.id === selectedApplianceId);
    if (found) {
      setApplianceId(found.id);
      setIssueId(found.issues[0]?.id ?? '');
      if (!found.homeServiceSupported) {
        setServiceMode('workshop');
      }
    }
  }, [selectedApplianceId]);

  useEffect(() => {
    if (!latestCreatedTicketCode) return;
    setTicketQuery(latestCreatedTicketCode);
    setSearchedTicket(findTicketByCode(tickets, latestCreatedTicketCode));
    setHasSearched(true);
  }, [latestCreatedTicketCode, tickets]);

  const currentAppliance =
    APPLIANCE_SERVICES.find((item) => item.id === applianceId) ?? APPLIANCE_SERVICES[0];

  const handleApplianceChange = (nextId: string) => {
    setApplianceId(nextId);
    const nextApp = APPLIANCE_SERVICES.find((item) => item.id === nextId);
    if (nextApp) {
      setIssueId(nextApp.issues[0]?.id ?? '');
    }
  };

  const estimate = calculateEstimate(applianceId, issueId, serviceMode);

  const handleTicketSearch = (e: FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
    setSearchedTicket(findTicketByCode(tickets, ticketQuery));
  };

  const handleQuickLookup = (code: string) => {
    setTicketQuery(code);
    setHasSearched(true);
    setSearchedTicket(findTicketByCode(tickets, code));
  };

  return (
    <section id="estimasi-cek" className="py-14 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <RevealOnScroll>
          <div className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-sm font-semibold text-teal-800 mb-2">
              Alat Bantu Pelanggan
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-3"
              style={{ textWrap: 'balance' }}
            >
              Hitung Perkiraan Biaya & Pantau Progres Servis
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Cek kisaran biaya perbaikan sebelum memanggil teknisi, atau masukkan kode tiket untuk
              melihat tahap pengerjaan barang Anda.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Kalkulator Estimasi Biaya */}
          <div className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-teal-900 text-white flex items-center justify-center shrink-0">
                <Calculator className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                  Kalkulator Estimasi Biaya
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Pilih barang dan keluhan untuk melihat kisaran tarif.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="calc-appliance"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  1. Jenis Barang Elektronik
                </label>
                <select
                  id="calc-appliance"
                  value={applianceId}
                  onChange={(e) => handleApplianceChange(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm sm:text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800"
                >
                  {APPLIANCE_SERVICES.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="calc-issue"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  2. Keluhan / Jenis Kerusakan
                </label>
                <select
                  id="calc-issue"
                  value={issueId}
                  onChange={(e) => setIssueId(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-sm sm:text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800"
                >
                  {currentAppliance.issues.map((issue) => (
                    <option key={issue.id} value={issue.id}>
                      {issue.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-sm font-medium text-slate-800 mb-1.5">
                  3. Pilihan Penanganan
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setServiceMode('home')}
                    aria-pressed={serviceMode === 'home'}
                    className={`px-3.5 py-2.5 text-sm font-medium rounded-lg border text-left transition-colors min-h-[44px] ${
                      serviceMode === 'home'
                        ? 'bg-teal-900 text-white border-teal-900'
                        : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    Home Service (Ke Rumah)
                  </button>
                  <button
                    type="button"
                    onClick={() => setServiceMode('workshop')}
                    aria-pressed={serviceMode === 'workshop'}
                    className={`px-3.5 py-2.5 text-sm font-medium rounded-lg border text-left transition-colors min-h-[44px] ${
                      serviceMode === 'workshop'
                        ? 'bg-teal-900 text-white border-teal-900'
                        : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    Antar / Jemput Bengkel
                  </button>
                </div>
              </div>
            </div>

            {estimate && (
              <div
                data-testid="estimate-result"
                className="mt-6 pt-5 border-t border-slate-200 space-y-3"
              >
                <div className="space-y-1">
                  <span className="block text-sm font-medium text-slate-600">
                    Perkiraan Kisaran Biaya
                  </span>
                  <span className="block font-mono text-xl sm:text-2xl font-bold text-teal-900 tabular-nums whitespace-nowrap">
                    {formatRupiah(estimate.minTotal)} – {formatRupiah(estimate.maxTotal)}
                  </span>
                </div>

                <div className="text-sm text-slate-600 space-y-1">
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-teal-800 shrink-0" aria-hidden="true" />
                    <span>Estimasi waktu pengerjaan: {estimate.duration}</span>
                  </p>
                  <p>{estimate.note}</p>
                  <p className="text-xs text-slate-500">{estimate.inspectionNote}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onApplyEstimateToBooking({
                      applianceId,
                      complaint: estimate.issueLabel,
                      serviceMode,
                    })
                  }
                  className="w-full mt-2 inline-flex items-center justify-center px-5 py-3 text-sm sm:text-base font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors min-h-[46px] focus-visible:outline-2 focus-visible:outline-orange-600"
                >
                  Lanjut Pesan dengan Estimasi Ini
                </button>
              </div>
            )}
          </div>

          {/* Right: Cek Status Servis */}
          <div
            id="cek-status"
            className="lg:col-span-6 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-slate-900 text-white flex items-center justify-center shrink-0">
                <Wrench className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                  Cek Status Servis
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Masukkan nomor tiket dari nota atau konfirmasi pesanan Anda.
                </p>
              </div>
            </div>

            <form onSubmit={handleTicketSearch} className="flex flex-col sm:flex-row gap-2.5 mb-3">
              <label htmlFor="ticket-code-input" className="sr-only">
                Nomor Tiket Servis
              </label>
              <input
                id="ticket-code-input"
                type="text"
                value={ticketQuery}
                onChange={(e) => setTicketQuery(e.target.value)}
                placeholder="Contoh: KWL-2601"
                className="flex-1 min-h-[44px] px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg font-mono text-sm sm:text-base text-slate-900 uppercase placeholder:normal-case focus:outline-none focus:ring-2 focus:ring-teal-800"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm sm:text-base font-semibold text-white bg-teal-900 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-2 focus-visible:outline-teal-800"
              >
                <Search className="w-4 h-4" aria-hidden="true" />
                Cek Tiket
              </button>
            </form>

            {/* Contoh Kode Tiket */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-5">
              <span>Coba contoh tiket:</span>
              {tickets.slice(0, 4).map((ticket) => (
                <button
                  key={ticket.code}
                  type="button"
                  onClick={() => handleQuickLookup(ticket.code)}
                  className="font-mono font-semibold text-teal-800 hover:text-orange-600 underline underline-offset-2 py-1 px-1"
                >
                  {ticket.code}
                </button>
              ))}
            </div>

            {hasSearched && searchedTicket ? (
              <div
                data-testid="ticket-result"
                className="pt-5 border-t border-slate-200 space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-slate-200">
                  <div>
                    <p className="font-mono text-xs font-semibold text-teal-800 tabular-nums">
                      {searchedTicket.code} · {searchedTicket.updatedAt}
                    </p>
                    <h4 className="font-display text-base font-bold text-slate-900 mt-0.5">
                      {searchedTicket.applianceName} — {searchedTicket.brandModel}
                    </h4>
                    <p className="text-sm text-slate-600">
                      Pelanggan: {searchedTicket.customerName}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-teal-900">
                    Status: {searchedTicket.currentStageLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="block text-xs text-slate-500">Teknisi Penanggung Jawab</span>
                    <span className="font-medium text-slate-900">
                      {searchedTicket.technicianName}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-500">Biaya Disetujui</span>
                    <span className="font-medium text-slate-900 tabular-nums">
                      {searchedTicket.estimatedCost}
                    </span>
                  </div>
                </div>

                <ol className="space-y-3 pt-2 border-t border-slate-100">
                  {searchedTicket.steps.map((step, idx) => (
                    <li key={step.title} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                          step.status === 'done'
                            ? 'bg-teal-900 text-white'
                            : step.status === 'current'
                              ? 'bg-orange-600 text-white'
                              : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {step.status === 'done' ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          idx + 1
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p
                            className={`text-sm font-semibold ${
                              step.status === 'pending' ? 'text-slate-500' : 'text-slate-900'
                            }`}
                          >
                            {step.title}
                          </p>
                          <span className="text-xs text-slate-500">{step.time}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                          {step.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ) : hasSearched ? (
              <div
                data-testid="ticket-not-found"
                className="bg-white border border-slate-200 rounded-lg p-5 text-sm text-slate-700"
              >
                <p className="font-semibold text-slate-900 mb-1">
                  Nomor tiket &ldquo;{ticketQuery}&rdquo; belum ditemukan.
                </p>
                <p className="text-slate-600">
                  Pastikan penulisan kode tiket sudah benar (misalnya <span className="font-mono">KWL-2601</span>),
                  atau hubungi admin Kawula lewat WhatsApp untuk pengecekan langsung.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
