import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  FileText,
  RefreshCcw,
  CalendarCheck,
  AlertTriangle,
  Cookie,
  Mail,
  Phone,
  MapPin,
  Globe,
  Clock,
  Info,
} from "lucide-react";

const SECTIONS = [
  { id: "privacy", label: "01. Privacy Policy", short: "Privacy", icon: ShieldCheck },
  { id: "terms", label: "02. Terms & Conditions", short: "Terms", icon: FileText },
  { id: "cancellation", label: "03. Cancellation & Refund", short: "Cancellation", icon: RefreshCcw },
  { id: "booking", label: "04. Booking Policy", short: "Booking", icon: CalendarCheck },
  { id: "disclaimer", label: "05. Travel Disclaimer", short: "Disclaimer", icon: AlertTriangle },
  { id: "cookies", label: "06. Cookie Policy", short: "Cookies", icon: Cookie },
  { id: "contact", label: "07. Contact Us", short: "Contact", icon: Mail },
];

const PrivacyPolicyPage = () => {
  const [activeSection, setActiveSection] = useState("privacy");

  useEffect(() => {
    const handleScroll = () => {
      const offset = 180;
      let current = SECTIONS[0].id;

      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            current = sec.id;
          }
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = SECTIONS[SECTIONS.length - 1].id;
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 font-sans selection:bg-orange-500 selection:text-white">
      {/* Hero Section */}
      <section className="relative pt-32 sm:pt-36 md:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider shadow-xs"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
            <span>Website Policies &amp; Legal</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight"
          >
            Our Policies &amp; Terms
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed font-light max-w-2xl mx-auto"
          >
            At Better Backpacking India, transparency, trust and responsible
            travel are at the heart of everything we do. Please read our policies
            before booking your journey.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 text-xs text-slate-600 font-medium shadow-xs"
          >
            <Clock className="w-3.5 h-3.5 text-orange-500" />
            <span>Last Updated: 12 December 2026</span>
          </motion.div>
        </div>
      </section>

      {/* Quick Jump Pills (Mobile / Tablet) */}
      <div className="lg:hidden sticky top-20 z-30 bg-white/95 backdrop-blur-md border-y border-slate-200/80 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                  isActive
                    ? "bg-orange-500 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-orange-700"
                }`}
              >
                {sec.short}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Layout */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sticky Sidebar TOC (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-28">
            <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider pb-3 mb-3 border-b border-slate-100">
                Policy Information
              </h3>
              <nav className="space-y-1">
                {SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => scrollToSection(sec.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-orange-50 text-orange-700 border border-orange-200/80"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-orange-600" : "text-slate-400"
                        }`}
                      />
                      <span>{sec.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Policy Sections */}
          <div className="lg:col-span-9 space-y-6 min-w-0">
            {/* Intro Callout */}
            <div className="bg-orange-50/80 border-l-4 border-orange-500 rounded-2xl p-5 sm:p-6 shadow-xs">
              <p className="text-sm text-slate-700 leading-relaxed">
                Welcome to <strong>Better Backpacking India</strong>. These
                policies explain how we manage bookings, protect customer
                information and provide travel services. By using our website or
                booking our services, you agree to the applicable terms and
                conditions described below.
              </p>
            </div>

            {/* 1. PRIVACY POLICY */}
            <section
              id="privacy"
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-32 space-y-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  1. Privacy Policy
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Better Backpacking India respects your privacy and is committed
                to protecting your personal information. This policy explains
                how we collect, use, store and share information when you visit
                our website or use our travel services.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Information We Collect
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We may collect the following information:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                <li>Your name, email address and contact number.</li>
                <li>Travel dates, destinations and itinerary preferences.</li>
                <li>Number of travellers and accommodation preferences.</li>
                <li>Booking and transaction details.</li>
                <li>
                  Identification documents when required for travel bookings.
                </li>
                <li>Website usage information and cookie-related data.</li>
              </ul>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                How We Use Your Information
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                <li>To respond to travel enquiries.</li>
                <li>To process and confirm bookings.</li>
                <li>To arrange hotels, transportation and activities.</li>
                <li>To communicate travel updates and important information.</li>
                <li>To provide customer support.</li>
                <li>To improve our website and customer experience.</li>
                <li>To meet applicable legal and regulatory obligations.</li>
              </ul>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Sharing of Information
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We may share necessary customer information with hotels,
                transportation providers, tour guides, activity operators,
                payment service providers and other partners involved in
                fulfilling your booking.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                We do not sell personal information to third parties.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Data Security
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We take reasonable technical and organizational measures to
                protect your information against unauthorized access, loss,
                misuse or disclosure.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Data Retention
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We retain personal information only for as long as reasonably
                necessary for the purposes for which it was collected, including
                booking administration, legal compliance and dispute resolution.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Your Privacy Rights
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                You may contact us to request access to, correction of or
                deletion of your personal information, subject to applicable laws
                and record-retention requirements. You may also contact us
                regarding withdrawal of consent where applicable.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Third-Party Websites
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Our website may contain links to external websites. We are not
                responsible for the privacy practices or content of third-party
                websites.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Privacy Questions
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                For privacy-related questions or requests, please contact us
                using the details provided at the end of this page.
              </p>
            </section>

            {/* 2. TERMS & CONDITIONS */}
            <section
              id="terms"
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-32 space-y-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  2. Terms &amp; Conditions
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                By accessing the Better Backpacking India website or booking any
                travel service through us, you agree to these Terms &amp;
                Conditions.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Our Services
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Better Backpacking India provides travel-related services,
                including:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                <li>Domestic and international travel packages.</li>
                <li>Backpacking and group tours.</li>
                <li>Customized travel itineraries.</li>
                <li>Hotel and accommodation arrangements.</li>
                <li>Transportation and sightseeing.</li>
                <li>Trekking, camping and adventure experiences.</li>
                <li>Travel consultation and related services.</li>
              </ul>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Booking Confirmation
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                <li>All bookings are subject to availability.</li>
                <li>
                  A booking is confirmed only after the required payment and
                  confirmation from our team.
                </li>
                <li>Customers must provide accurate information.</li>
                <li>
                  Any incorrect information may cause booking complications or
                  additional charges.
                </li>
              </ul>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Pricing and Payments
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Prices are communicated in Indian Rupees (INR), unless otherwise
                specified. Prices may change depending on travel dates,
                availability, accommodation and transportation.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Any applicable taxes, additional services or charges will be
                communicated during the booking process.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Changes to Itineraries
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We reserve the right to make reasonable changes to itineraries
                because of weather conditions, road closures, safety concerns,
                operational difficulties or circumstances beyond our control.
                Alternative arrangements will be communicated wherever possible.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Customer Responsibilities
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                <li>
                  Carry valid identification and required travel documents.
                </li>
                <li>Obtain necessary permits, visas and permissions.</li>
                <li>
                  Follow instructions provided by guides and tour leaders.
                </li>
                <li>
                  Respect local communities, cultures and environments.
                </li>
                <li>
                  Inform us about relevant dietary or accessibility requirements
                  before travel.
                </li>
              </ul>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Website Content
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We make reasonable efforts to maintain accurate information on
                our website. However, photographs, descriptions, prices,
                itineraries and availability may change without prior notice.
              </p>
            </section>

            {/* 3. CANCELLATION & REFUND POLICY */}
            <section
              id="cancellation"
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-32 space-y-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <RefreshCcw className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  3. Cancellation &amp; Refund Policy
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                We understand that travel plans can change. Our cancellation and
                refund policy explains the conditions applicable to confirmed
                bookings.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Cancellation by Customer
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Customers wishing to cancel a confirmed booking must notify
                Better Backpacking India through email or another officially
                communicated written channel.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cancellation charges may depend on:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                <li>The date on which cancellation is requested.</li>
                <li>The selected travel package.</li>
                <li>Hotel and accommodation cancellation conditions.</li>
                <li>Transportation and activity provider policies.</li>
                <li>Non-refundable advance payments made to suppliers.</li>
              </ul>
              <p className="text-sm text-slate-600 leading-relaxed">
                The applicable cancellation schedule and refund eligibility will
                be communicated to the customer before payment.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Cancellation by Better Backpacking India
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                If we are unable to operate a confirmed trip due to operational
                difficulties, safety concerns or other circumstances, we will
                inform affected customers as soon as reasonably possible.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Depending on the circumstances, customers may be offered an
                alternative date, an alternative itinerary or a refund of
                eligible amounts for services that cannot be provided.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Weather and Natural Disasters
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Travel, especially in Himalayan and remote mountain regions, may
                be affected by snowfall, landslides, heavy rainfall, road
                closures and other natural events.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                For safety reasons, certain activities or routes may be
                modified, postponed or cancelled. Refunds for affected services
                will depend on recoverable amounts and the applicable supplier
                terms.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Refund Processing
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                <li>
                  Approved refunds will generally be processed through the
                  original payment method wherever possible.
                </li>
                <li>
                  Refund timelines depend on payment providers and relevant
                  service suppliers.
                </li>
                <li>
                  Applicable cancellation charges and non-refundable costs will
                  be deducted before calculating the refund.
                </li>
                <li>
                  Customers will be informed about the approved refund amount.
                </li>
              </ul>

              <div className="bg-amber-50 border-l-4 border-amber-500 rounded-xl p-4 flex items-start gap-3">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong>Important:</strong> The exact cancellation charges,
                  refund percentages and cancellation timelines applicable to a
                  particular package must be provided in its quotation or
                  booking confirmation before payment.
                </p>
              </div>
            </section>

            {/* 4. BOOKING POLICY */}
            <section
              id="booking"
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-32 space-y-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <CalendarCheck className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  4. Booking Policy
                </h2>
              </div>

              <h3 className="text-base font-bold text-slate-900 pt-1">
                How to Book
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Customers can enquire about travel packages through our website,
                email or phone. Our team will discuss travel dates,
                destinations, group size, accommodation and itinerary
                preferences.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Advance Payment
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                An advance payment may be required to secure accommodation,
                transportation and other travel arrangements. The applicable
                advance amount will be communicated during the booking process.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Balance Payment
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                The remaining payment must be made according to the payment
                schedule communicated by our team. Failure to make payment
                within the agreed timeline may result in cancellation of
                provisional arrangements, subject to the booking terms.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Booking Amendments
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Any request to change travel dates, destinations, accommodation
                or the number of travellers must be communicated to our team.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                All changes are subject to availability and may involve
                additional charges or supplier cancellation fees.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Identification Documents
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Customers may be required to provide valid government-issued
                identification and other documents necessary for hotel check-in,
                permits, transportation or regulated activities.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Third-Party Bookings
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Some services may be provided by independent hotels, airlines,
                transport operators, guides and activity providers. Their
                respective booking, cancellation and amendment conditions may
                also apply.
              </p>
            </section>

            {/* 5. TRAVEL DISCLAIMER & LIABILITY POLICY */}
            <section
              id="disclaimer"
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-32 space-y-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  5. Travel Disclaimer &amp; Liability Policy
                </h2>
              </div>

              <h3 className="text-base font-bold text-slate-900 pt-1">
                Travel Risks
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Travel, trekking, camping and adventure activities involve
                certain risks, particularly in mountainous and remote regions.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Possible risks include:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                <li>Unpredictable weather conditions.</li>
                <li>Landslides, road blockages and transportation delays.</li>
                <li>Altitude-related difficulties.</li>
                <li>Limited medical and communication facilities.</li>
                <li>Changes in accommodation and local facilities.</li>
              </ul>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Health and Safety
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Customers should assess their physical fitness and suitability
                for planned activities before participating. Any relevant
                medical or mobility concerns should be communicated before the
                trip.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Customers must follow safety instructions provided by guides,
                drivers, tour leaders and activity operators.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Third-Party Service Providers
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Hotels, airlines, transport operators, restaurants and activity
                providers may operate independently and are subject to their own
                operational conditions and applicable laws.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                We will make reasonable efforts to coordinate with these
                providers and assist customers in resolving service issues.
                Nothing in this policy excludes liability where such exclusion
                is prohibited by applicable law.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Force Majeure
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Better Backpacking India shall not be responsible for delays,
                interruptions or inability to perform services to the extent
                caused by circumstances beyond reasonable control, including:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                <li>Natural disasters and extreme weather.</li>
                <li>Government restrictions and regulations.</li>
                <li>Political disturbances and civil unrest.</li>
                <li>Strikes and transportation disruptions.</li>
                <li>Public health emergencies.</li>
                <li>Road closures and other unforeseen events.</li>
              </ul>
              <p className="text-sm text-slate-600 leading-relaxed">
                We will make reasonable efforts to assist customers with
                alternative arrangements wherever possible.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Personal Belongings
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Customers are responsible for their personal belongings,
                valuables, passports, identification documents and other
                possessions during their journey.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Travel Insurance
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We strongly recommend obtaining suitable travel insurance
                covering medical emergencies, accidents, trip cancellation,
                baggage loss and adventure activities, wherever applicable.
              </p>
            </section>

            {/* 6. COOKIE POLICY */}
            <section
              id="cookies"
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-32 space-y-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <Cookie className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  6. Cookie Policy
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Better Backpacking India may use cookies and similar
                technologies to improve website functionality and visitor
                experience.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                What Are Cookies?
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Cookies are small text files stored on your device by websites
                to remember certain information about your visit.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                How We Use Cookies
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                <li>To improve website performance.</li>
                <li>To understand website traffic and visitor behaviour.</li>
                <li>To remember user preferences.</li>
                <li>To improve website functionality.</li>
                <li>To support analytics and marketing, where applicable.</li>
              </ul>

              <h3 className="text-base font-bold text-slate-900 pt-2">
                Managing Cookies
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                You can manage or disable cookies through your browser settings.
                However, disabling certain cookies may affect some website
                features.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Where required by applicable law, we will obtain consent before
                using non-essential cookies.
              </p>
            </section>

            {/* 7. CONTACT US */}
            <section
              id="contact"
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-32 space-y-4"
            >
              <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  7. Contact Us
                </h2>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                If you have questions about our policies, bookings,
                cancellations, refunds, privacy or travel services, please
                contact our team.
              </p>

              <h3 className="text-base font-bold text-slate-900 pt-1">
                Better Backpacking India
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <Globe className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Website
                    </p>
                    <a
                      href="https://www.betterbackpackingindia.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-600 hover:underline font-medium break-all"
                    >
                      www.betterbackpackingindia.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <Mail className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Email
                    </p>
                    <a
                      href="mailto:betterbackpackingindia@gmail.com"
                      className="text-orange-600 hover:underline font-medium break-all"
                    >
                      betterbackpackingindia@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <Phone className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Phone
                    </p>
                    <a
                      href="tel:+918219463849"
                      className="text-slate-800 hover:text-orange-600 font-medium"
                    >
                      +91-8219463849
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Business Address
                    </p>
                    <p className="text-slate-700">
                      Shankar Niwas, Chalaunthi, PO Sanjauli, Shimla, Himachal
                      Pradesh – 171006, India.
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed pt-2">
                We aim to respond to customer enquiries and complaints within a
                reasonable period and in accordance with applicable legal
                requirements.
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PrivacyPolicyPage;

