import { type FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Search } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { APPLIANCE_SERVICES, type ServiceTicket } from '../data/services';
import {
  type BookingFormData,
  type BookingFormErrors,
  buildBookingWhatsAppMessage,
  buildWhatsAppUrl,
  validateBookingForm,
} from '../utils/repairLogic';
import { RevealOnScroll } from './RevealOnScroll';

interface BookingFormSectionProps {
  prefill: {
    applianceId: string;
    complaint: string;
    serviceMode: 'home' | 'workshop';
    nonce: number;
  } | null;
  onBookingCreated: (data: BookingFormData) => ServiceTicket;
  onJumpToTracker: (ticketCode: string) => void;
}

const TIME_SLOTS = [
  '08.00 – 11.00 WIB (Pagi)',
  '11.00 – 14.00 WIB (Siang)',
  '14.00 – 17.00 WIB (Sore)',
  '17.00 – 20.00 WIB (Malam)',
];

function getDefaultTomorrow(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

export function BookingFormSection({
  prefill,
  onBookingCreated,
  onJumpToTracker,
}: BookingFormSectionProps) {
  const [form, setForm] = useState<BookingFormData>({
    name: '',
    whatsapp: '',
    applianceId: 'ac',
    brandModel: '',
    complaint: '',
    address: '',
    preferredDate: getDefaultTomorrow(),
    preferredTime: TIME_SLOTS[0],
    serviceMode: 'home',
  });

  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    data: BookingFormData;
    ticket: ServiceTicket;
  } | null>(null);

  useEffect(() => {
    if (!prefill) return;
    setForm((prev) => ({
      ...prev,
      applianceId: prefill.applianceId || prev.applianceId,
      complaint: prefill.complaint || prev.complaint,
      serviceMode: prefill.serviceMode || prev.serviceMode,
    }));
    setSubmittedRecord(null);
  }, [prefill]);

  const updateField = <K extends keyof BookingFormData>(
    field: K,
    value: BookingFormData[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const ticket = onBookingCreated(form);
    setSubmittedRecord({ data: { ...form }, ticket });
    setErrors({});
  };

  const handleResetNewBooking = () => {
    setSubmittedRecord(null);
    setForm({
      name: '',
      whatsapp: '',
      applianceId: 'ac',
      brandModel: '',
      complaint: '',
      address: '',
      preferredDate: getDefaultTomorrow(),
      preferredTime: TIME_SLOTS[0],
      serviceMode: 'home',
    });
  };

  return (
    <section id="pesan-servis" className="py-14 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Explanation Column */}
          <div className="lg:col-span-5">
            <RevealOnScroll>
              <p className="text-sm font-semibold text-teal-800 mb-2">
                Formulir Pemesanan Servis
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mb-4"
                style={{ textWrap: 'balance' }}
              >
                Pesan Teknisi ke Rumah atau Jadwalkan Antar-Jemput
              </h2>
              <p className="text-base text-slate-600 leading-relaxed mb-6">
                Isi data di samping sesuai kondisi barang Anda. Setelah dikirim, Anda langsung
                mendapatkan nomor tiket dan bisa melanjutkan pesan ke WhatsApp admin Kawula tanpa
                perlu mengetik ulang.
              </p>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3 text-sm text-slate-700">
                <p className="font-display font-bold text-slate-900">
                  Catatan Sebelum Teknisi Datang:
                </p>
                <ul className="space-y-2">
                  <li>
                    • Admin mengonfirmasi jadwal kedatangan maksimal 15 menit pada jam operasional.
                  </li>
                  <li>
                    • Untuk area kos atau gang sempit, tuliskan patokan warna pagar atau nama
                    warung terdekat.
                  </li>
                  <li>
                    • Pembayaran dilakukan setelah servis beres dan barang diuji menyala normal.
                  </li>
                </ul>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Form or Confirmation Column */}
          <div className="lg:col-span-7">
            {submittedRecord ? (
              <div
                data-testid="booking-confirmation"
                className="bg-teal-50/70 border border-teal-200 rounded-xl p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-7 h-7 text-teal-800 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-mono text-sm font-semibold text-teal-900 tabular-nums">
                      Nomor Tiket Anda: {submittedRecord.ticket.code}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mt-1">
                      Pesanan Servis Berhasil Dicatat
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 mt-1">
                      Terima kasih, <strong>{submittedRecord.data.name}</strong>. Data pesanan
                      sudah tersimpan. Klik tombol WhatsApp di bawah agar admin kami segera
                      menjadwalkan teknisi.
                    </p>
                  </div>
                </div>

                <div className="py-4 border-y border-teal-200 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="block text-xs text-slate-600">Barang & Merek</span>
                    <span className="font-semibold text-slate-900">
                      {submittedRecord.ticket.applianceName} ({submittedRecord.data.brandModel})
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-slate-600">Jadwal Kunjungan</span>
                    <span className="font-semibold text-slate-900">
                      {submittedRecord.data.preferredDate} · {submittedRecord.data.preferredTime}
                    </span>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="block text-xs text-slate-600">Keluhan</span>
                    <span className="text-slate-800">{submittedRecord.data.complaint}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      BUSINESS_CONFIG.whatsappNumber,
                      buildBookingWhatsAppMessage(
                        submittedRecord.data,
                        submittedRecord.ticket.code,
                      ),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-base font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors min-h-[48px]"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    Kirim Detail ke WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => onJumpToTracker(submittedRecord.ticket.code)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-teal-900 bg-white hover:bg-slate-50 border border-teal-300 rounded-lg transition-colors min-h-[48px]"
                  >
                    <Search className="w-4 h-4" aria-hidden="true" />
                    Pantau Tiket Ini
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleResetNewBooking}
                  className="text-sm font-medium text-teal-900 underline underline-offset-4 hover:text-orange-700 py-1"
                >
                  Buat pesanan servis lain
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="book-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Nama Lengkap <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="book-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Contoh: Ibu Dewi Lestari"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 bg-white border rounded-lg text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800 ${
                        errors.name ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-wa"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Nomor WhatsApp <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="book-wa"
                      name="whatsapp"
                      type="tel"
                      inputMode="tel"
                      value={form.whatsapp}
                      onChange={(e) => updateField('whatsapp', e.target.value)}
                      placeholder="Contoh: 081234567890"
                      aria-invalid={Boolean(errors.whatsapp)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 bg-white border rounded-lg text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800 ${
                        errors.whatsapp ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.whatsapp && (
                      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="book-appliance"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Jenis Barang <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="book-appliance"
                      name="applianceId"
                      value={form.applianceId}
                      onChange={(e) => updateField('applianceId', e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800"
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
                      htmlFor="book-brand"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Merek / Model Barang <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="book-brand"
                      name="brandModel"
                      type="text"
                      value={form.brandModel}
                      onChange={(e) => updateField('brandModel', e.target.value)}
                      placeholder="Misal: Sharp 2 Pintu / Daikin 1 PK"
                      aria-invalid={Boolean(errors.brandModel)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 bg-white border rounded-lg text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800 ${
                        errors.brandModel ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.brandModel && (
                      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                        {errors.brandModel}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="book-complaint"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Keluhan / Kerusakan <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="book-complaint"
                    name="complaint"
                    rows={3}
                    value={form.complaint}
                    onChange={(e) => updateField('complaint', e.target.value)}
                    placeholder="Ceritakan singkat gejalanya (misal: AC cuma keluar angin, tidak dingin sejak kemarin)"
                    aria-invalid={Boolean(errors.complaint)}
                    className={`w-full px-3.5 py-2.5 bg-white border rounded-lg text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800 ${
                      errors.complaint ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.complaint && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.complaint}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="book-address"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Alamat Lengkap (Malang & Sekitarnya) <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="book-address"
                    name="address"
                    rows={2}
                    value={form.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="Jalan, nomor rumah/kos, kelurahan/kecamatan, dan patokan terdekat"
                    aria-invalid={Boolean(errors.address)}
                    className={`w-full px-3.5 py-2.5 bg-white border rounded-lg text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800 ${
                      errors.address ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="book-date"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Preferensi Tanggal <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="book-date"
                      name="preferredDate"
                      type="date"
                      value={form.preferredDate}
                      onChange={(e) => updateField('preferredDate', e.target.value)}
                      aria-invalid={Boolean(errors.preferredDate)}
                      className={`w-full min-h-[44px] px-3.5 py-2.5 bg-white border rounded-lg text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800 ${
                        errors.preferredDate ? 'border-red-500' : 'border-slate-300'
                      }`}
                    />
                    {errors.preferredDate && (
                      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="book-time"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Preferensi Jam <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="book-time"
                      name="preferredTime"
                      value={form.preferredTime}
                      onChange={(e) => updateField('preferredTime', e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-white border border-slate-300 rounded-lg text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-800"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Pilihan Home Service atau Antar ke Bengkel */}
                <fieldset>
                  <legend className="block text-sm font-medium text-slate-800 mb-2">
                    Opsi Layanan
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label
                      className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                        form.serviceMode === 'home'
                          ? 'bg-teal-50 border-teal-800'
                          : 'bg-white border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="serviceMode"
                        value="home"
                        checked={form.serviceMode === 'home'}
                        onChange={() => updateField('serviceMode', 'home')}
                        className="mt-1 accent-teal-800"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-slate-900">
                          Home Service (Ke Rumah)
                        </span>
                        <span className="block text-xs text-slate-600">
                          Teknisi datang ke alamat Anda sesuai jadwal.
                        </span>
                      </span>
                    </label>

                    <label
                      className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                        form.serviceMode === 'workshop'
                          ? 'bg-teal-50 border-teal-800'
                          : 'bg-white border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <input
                        type="radio"
                        name="serviceMode"
                        value="workshop"
                        checked={form.serviceMode === 'workshop'}
                        onChange={() => updateField('serviceMode', 'workshop')}
                        className="mt-1 accent-teal-800"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-slate-900">
                          Antar / Jemput ke Bengkel
                        </span>
                        <span className="block text-xs text-slate-600">
                          Antar sendiri atau dijemput kurir bengkel.
                        </span>
                      </span>
                    </label>
                  </div>
                </fieldset>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors min-h-[50px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
                >
                  Konfirmasi Pesanan Servis
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
