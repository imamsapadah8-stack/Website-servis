/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutAndContactSection } from './components/AboutAndContactSection';
import { BookingFormSection } from './components/BookingFormSection';
import { EstimatorAndTrackerSection } from './components/EstimatorAndTrackerSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowToOrderSection } from './components/HowToOrderSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsAndFaqSection } from './components/TestimonialsAndFaqSection';
import { INITIAL_TICKETS, type ServiceTicket } from './data/services';
import { type BookingFormData, createTicketFromBooking } from './utils/repairLogic';

const TICKETS_STORAGE_KEY = 'kawula_service_tickets_v1';

export default function App() {
  const [tickets, setTickets] = useState<ServiceTicket[]>(() => {
    try {
      const saved = window.localStorage.getItem(TICKETS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ServiceTicket[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Ignore storage errors and use initial seed tickets
    }
    return INITIAL_TICKETS;
  });

  const [estimatorApplianceId, setEstimatorApplianceId] = useState<string>('ac');
  const [latestCreatedTicketCode, setLatestCreatedTicketCode] = useState<string | null>(null);
  const [bookingPrefill, setBookingPrefill] = useState<{
    applianceId: string;
    complaint: string;
    serviceMode: 'home' | 'workshop';
    nonce: number;
  } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(tickets));
    } catch {
      // Ignore storage quota errors
    }
  }, [tickets]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForEstimate = (applianceId: string) => {
    setEstimatorApplianceId(applianceId);
    scrollToSection('estimasi-cek');
  };

  const handleSelectServiceForBooking = (applianceId: string) => {
    setBookingPrefill({
      applianceId,
      complaint: '',
      serviceMode: 'home',
      nonce: Date.now(),
    });
    scrollToSection('pesan-servis');
  };

  const handleApplyEstimateToBooking = (payload: {
    applianceId: string;
    complaint: string;
    serviceMode: 'home' | 'workshop';
  }) => {
    setBookingPrefill({
      ...payload,
      nonce: Date.now(),
    });
    scrollToSection('pesan-servis');
  };

  const handleBookingCreated = (data: BookingFormData): ServiceTicket => {
    const customCount = Math.max(0, tickets.length - INITIAL_TICKETS.length);
    const newTicket = createTicketFromBooking(data, customCount);
    setTickets((prev) => [newTicket, ...prev]);
    setLatestCreatedTicketCode(newTicket.code);
    return newTicket;
  };

  const handleJumpToTracker = (ticketCode: string) => {
    setLatestCreatedTicketCode(ticketCode);
    scrollToSection('cek-status');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection
          onSelectServiceForEstimate={handleSelectServiceForEstimate}
          onSelectServiceForBooking={handleSelectServiceForBooking}
        />
        <EstimatorAndTrackerSection
          selectedApplianceId={estimatorApplianceId}
          tickets={tickets}
          latestCreatedTicketCode={latestCreatedTicketCode}
          onApplyEstimateToBooking={handleApplyEstimateToBooking}
        />
        <HowToOrderSection />
        <BookingFormSection
          prefill={bookingPrefill}
          onBookingCreated={handleBookingCreated}
          onJumpToTracker={handleJumpToTracker}
        />
        <TestimonialsAndFaqSection />
        <AboutAndContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
