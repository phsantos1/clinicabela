import { useRef, useState } from "react";
import { Header } from "./components/Header";
import { MobileMenu } from "./components/MobileMenu";
import { LotusHero } from "./components/LotusHero";
import { Manifesto } from "./components/Manifesto";
import { TreatmentExplorer } from "./components/TreatmentExplorer";
import { BotanicalInterlude } from "./components/BotanicalInterlude";
import { Wellness } from "./components/Wellness";
import { AboutClinic } from "./components/AboutClinic";
import { SocialGallery } from "./components/SocialGallery";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";
import { BookingDialog } from "./components/BookingDialog";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedTreatment, setSelectedTreatment] = useState("Avaliação geral");
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);

  const handleOpenBooking = (treatmentName = "Avaliação geral") => {
    setSelectedTreatment(treatmentName);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F5] text-[#251C23]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#FAF7F5] focus:text-[#64133F] focus:text-xs focus:font-semibold"
      >
        Ir para o conteúdo principal
      </a>

      <Header
        onOpenBooking={handleOpenBooking}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        mobileMenuTriggerRef={mobileMenuTriggerRef}
      />

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenBooking={handleOpenBooking}
        returnFocusRef={mobileMenuTriggerRef}
      />

      <main id="conteudo-principal">
        <LotusHero onOpenBooking={handleOpenBooking} />
        <Manifesto />
        <TreatmentExplorer onOpenBooking={handleOpenBooking} />
        <BotanicalInterlude />
        <Wellness onOpenBooking={handleOpenBooking} />
        <AboutClinic />
        <FAQ />
        <Contact onOpenBooking={handleOpenBooking} />
        <FinalCTA onOpenBooking={handleOpenBooking} />
      </main>

      <Footer />

      <BookingDialog
        isOpen={bookingOpen}
        initialTreatment={selectedTreatment}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
