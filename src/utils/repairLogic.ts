import { BUSINESS_CONFIG } from '../config/business';
import { APPLIANCE_SERVICES, type ServiceTicket } from '../data/services';

export interface EstimateResult {
  applianceName: string;
  issueLabel: string;
  minTotal: number;
  maxTotal: number;
  inspectionNote: string;
  duration: string;
  note: string;
}

export interface BookingFormData {
  name: string;
  whatsapp: string;
  applianceId: string;
  brandModel: string;
  complaint: string;
  address: string;
  preferredDate: string;
  preferredTime: string;
  serviceMode: 'home' | 'workshop';
}

export type BookingFormErrors = Partial<Record<keyof BookingFormData, string>>;

export function formatRupiah(amount: number): string {
  return 'Rp ' + Math.round(amount).toLocaleString('id-ID');
}

export function normalizePhoneToWa(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('62')) return digits;
  if (digits.startsWith('0')) return `62${digits.slice(1)}`;
  if (digits.startsWith('8')) return `62${digits}`;
  return digits;
}

export function validateIndonesianPhone(phone: string): boolean {
  const normalized = normalizePhoneToWa(phone);
  return /^628\d{7,12}$/.test(normalized);
}

export function calculateEstimate(
  applianceId: string,
  issueId: string,
  serviceMode: 'home' | 'workshop',
): EstimateResult | null {
  const appliance = APPLIANCE_SERVICES.find((item) => item.id === applianceId);
  if (!appliance) return null;

  const issue = appliance.issues.find((item) => item.id === issueId) ?? appliance.issues[0];
  if (!issue) return null;

  const extraPickupFee =
    serviceMode === 'workshop' && !appliance.homeServiceSupported
      ? 0
      : serviceMode === 'workshop'
        ? BUSINESS_CONFIG.pricingPolicy.pickupDeliveryFee
        : 0;

  return {
    applianceName: appliance.name,
    issueLabel: issue.label,
    minTotal: issue.minPrice + extraPickupFee,
    maxTotal: issue.maxPrice + extraPickupFee,
    inspectionNote:
      serviceMode === 'home'
        ? `Biaya cek di rumah ${formatRupiah(BUSINESS_CONFIG.pricingPolicy.inspectionFeeHome)} sudah GRATIS bila lanjut servis.`
        : appliance.homeServiceSupported
          ? `Sudah termasuk estimasi antar-jemput unit besar (${formatRupiah(BUSINESS_CONFIG.pricingPolicy.pickupDeliveryFee)}).`
          : 'Pengecekan langsung di bengkel GRATIS. Antar-jemput opsional sesuai jarak.',
    duration: issue.duration,
    note: issue.note,
  };
}

export function validateBookingForm(data: BookingFormData): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Mohon isi nama lengkap Anda (minimal 2 huruf).';
  }

  if (!data.whatsapp.trim()) {
    errors.whatsapp = 'Nomor WhatsApp wajib diisi agar teknisi bisa menghubungi Anda.';
  } else if (!validateIndonesianPhone(data.whatsapp)) {
    errors.whatsapp = 'Format nomor WhatsApp belum sesuai (contoh: 081234567890).';
  }

  if (!data.applianceId.trim()) {
    errors.applianceId = 'Pilih jenis barang elektronik yang ingin diservis.';
  }

  if (!data.brandModel.trim() || data.brandModel.trim().length < 2) {
    errors.brandModel = 'Sebutkan merek atau perkiraan tipe barang (misal: Sharp 2 Pintu).';
  }

  if (!data.complaint.trim() || data.complaint.trim().length < 5) {
    errors.complaint = 'Jelaskan keluhan singkatnya (contoh: tidak dingin, bocor air).';
  }

  if (!data.address.trim() || data.address.trim().length < 8) {
    errors.address = 'Isi alamat lengkap di Malang agar teknisi mudah menemukan lokasi.';
  }

  if (!data.preferredDate.trim()) {
    errors.preferredDate = 'Pilih tanggal yang Anda inginkan.';
  }

  if (!data.preferredTime.trim()) {
    errors.preferredTime = 'Pilih rentang jam yang Anda inginkan.';
  }

  return errors;
}

export function createTicketFromBooking(
  data: BookingFormData,
  existingCount: number,
): ServiceTicket {
  const appliance = APPLIANCE_SERVICES.find((a) => a.id === data.applianceId);
  const ticketNumber = 2604 + existingCount;
  const code = `KWL-${ticketNumber}`;

  return {
    code,
    customerName: data.name.trim(),
    applianceName: appliance?.name ?? data.applianceId,
    brandModel: data.brandModel.trim(),
    issueSummary: data.complaint.trim(),
    serviceMode: data.serviceMode,
    technicianName: 'Sedang dijadwalkan oleh admin',
    estimatedCost: 'Menunggu hasil pengecekan',
    currentStageLabel: 'Pesanan Baru Diterima',
    updatedAt: 'Baru saja',
    steps: [
      {
        title: 'Pesanan Diterima',
        time: 'Baru saja',
        detail: `Permintaan ${data.serviceMode === 'home' ? 'Home Service' : 'Antar-Jemput Bengkel'} untuk ${data.preferredDate} (${data.preferredTime}) tercatat.`,
        status: 'current',
      },
      {
        title: data.serviceMode === 'home' ? 'Teknisi Menuju Lokasi' : 'Penjemputan / Penerimaan Unit',
        time: 'Menunggu konfirmasi WA',
        detail: 'Admin akan menghubungi via WhatsApp dalam 10–15 menit untuk konfirmasi teknisi.',
        status: 'pending',
      },
      {
        title: 'Diagnosa & Persetujuan Harga',
        time: 'Menunggu jadwal',
        detail: 'Rincian biaya dijelaskan di awal sebelum perbaikan dijalankan.',
        status: 'pending',
      },
      {
        title: 'Perbaikan & Uji Coba',
        time: 'Menunggu persetujuan',
        detail: 'Dikerjakan rapi dan diuji menyala normal.',
        status: 'pending',
      },
      {
        title: 'Selesai & Garansi 30 Hari',
        time: 'Menunggu selesai',
        detail: 'Nota resmi dan masa garansi aktif otomatis.',
        status: 'pending',
      },
    ],
  };
}

export function findTicketByCode(
  tickets: ServiceTicket[],
  rawCode: string,
): ServiceTicket | null {
  const cleaned = rawCode.trim().toUpperCase();
  if (!cleaned) return null;
  return tickets.find((t) => t.code.toUpperCase() === cleaned) ?? null;
}

export function buildBookingWhatsAppMessage(
  data: BookingFormData,
  ticketCode?: string,
): string {
  const appliance = APPLIANCE_SERVICES.find((a) => a.id === data.applianceId);
  const modeLabel =
    data.serviceMode === 'home'
      ? 'Home Service (Teknisi datang ke rumah)'
      : 'Antar-Jemput ke Bengkel';

  const lines = [
    'Halo Kawula, saya ingin pesan servis elektronik:',
    ticketCode ? `Kode Tiket: ${ticketCode}` : '',
    `Nama: ${data.name.trim()}`,
    `No. WA: ${data.whatsapp.trim()}`,
    `Barang: ${appliance?.name ?? data.applianceId}`,
    `Merek/Model: ${data.brandModel.trim()}`,
    `Keluhan: ${data.complaint.trim()}`,
    `Layanan: ${modeLabel}`,
    `Jadwal: ${data.preferredDate} (${data.preferredTime})`,
    `Alamat: ${data.address.trim()}`,
  ].filter(Boolean);

  return lines.join('\n');
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = normalizePhoneToWa(phone);
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}
