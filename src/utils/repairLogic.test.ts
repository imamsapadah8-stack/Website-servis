import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_TICKETS } from '../data/services';
import {
  buildBookingWhatsAppMessage,
  buildWhatsAppUrl,
  calculateEstimate,
  createTicketFromBooking,
  findTicketByCode,
  formatRupiah,
  normalizePhoneToWa,
  validateBookingForm,
  validateIndonesianPhone,
  type BookingFormData,
} from './repairLogic';

const VALID_BOOKING: BookingFormData = {
  name: 'Ibu Ratna Dewi',
  whatsapp: '081234567890',
  applianceId: 'ac',
  brandModel: 'Daikin 1 PK',
  complaint: 'AC hanya keluar angin tidak dingin dan netes air',
  address: 'Jl. Candi Mendut No. 12, Lowokwaru, Malang',
  preferredDate: '2026-12-01',
  preferredTime: '09.00 - 12.00 WIB',
  serviceMode: 'home',
};

test('formatRupiah formats Indonesian currency cleanly', () => {
  assert.equal(formatRupiah(75000), 'Rp 75.000');
  assert.equal(formatRupiah(1250000), 'Rp 1.250.000');
});

test('phone normalization and validation handle 08, 628, and +628 formats', () => {
  assert.equal(normalizePhoneToWa('0812-3456-7890'), '6281234567890');
  assert.equal(normalizePhoneToWa('+62 813 9988 7766'), '6281399887766');
  assert.equal(validateIndonesianPhone('081234567890'), true);
  assert.equal(validateIndonesianPhone('+6281234567890'), true);
  assert.equal(validateIndonesianPhone('12345'), false);
  assert.equal(validateIndonesianPhone('0215551234'), false);
});

test('calculateEstimate returns valid price ranges for home and workshop modes', () => {
  const homeAc = calculateEstimate('ac', 'ac-cuci', 'home');
  assert.ok(homeAc);
  assert.equal(homeAc.minTotal, 75000);
  assert.equal(homeAc.maxTotal, 95000);

  const workshopAc = calculateEstimate('ac', 'ac-cuci', 'workshop');
  assert.ok(workshopAc);
  assert.equal(workshopAc.minTotal, 100000); // 75000 + 25000 pickup fee
  assert.equal(calculateEstimate('tidak-ada', 'x', 'home'), null);
});

test('validateBookingForm catches missing and invalid fields without silent fallbacks', () => {
  const emptyErrors = validateBookingForm({
    name: '',
    whatsapp: '',
    applianceId: '',
    brandModel: '',
    complaint: '',
    address: '',
    preferredDate: '',
    preferredTime: '',
    serviceMode: 'home',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.whatsapp);
  assert.ok(emptyErrors.applianceId);
  assert.ok(emptyErrors.brandModel);
  assert.ok(emptyErrors.complaint);
  assert.ok(emptyErrors.address);
  assert.ok(emptyErrors.preferredDate);
  assert.ok(emptyErrors.preferredTime);

  const validErrors = validateBookingForm(VALID_BOOKING);
  assert.deepEqual(validErrors, {});
});

test('createTicketFromBooking and findTicketByCode work case-insensitively', () => {
  const newTicket = createTicketFromBooking(VALID_BOOKING, 0);
  assert.equal(newTicket.code, 'KWL-2604');
  assert.equal(newTicket.customerName, 'Ibu Ratna Dewi');

  const combined = [newTicket, ...INITIAL_TICKETS];
  assert.equal(findTicketByCode(combined, 'kwl-2601')?.customerName, 'Ibu Sari Rahayu');
  assert.equal(findTicketByCode(combined, '  KWL-2604 ')?.code, 'KWL-2604');
  assert.equal(findTicketByCode(combined, 'UNKNOWN-999'), null);
});

test('buildBookingWhatsAppMessage and buildWhatsAppUrl include key details', () => {
  const message = buildBookingWhatsAppMessage(VALID_BOOKING, 'KWL-2604');
  assert.match(message, /KWL-2604/);
  assert.match(message, /Ibu Ratna Dewi/);
  assert.match(message, /Daikin 1 PK/);

  const url = buildWhatsAppUrl('081234567890', message);
  assert.ok(url.startsWith('https://wa.me/6281234567890?text='));
});
