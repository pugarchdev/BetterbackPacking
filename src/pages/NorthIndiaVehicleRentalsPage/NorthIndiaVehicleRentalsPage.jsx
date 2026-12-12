import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import {
  Phone,
  MessageCircle,
  Car,
  Users,
  MapPin,
  Calendar,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Loader2,
  Compass,
  ShieldCheck,
  Navigation,
  Star,
  Quote,
  Sparkles,
} from "lucide-react";

// Business contact configuration (reused from Footer.jsx / WhatsAppButton.jsx)
const BUSINESS_CONTACT = {
  phoneDisplay: "+91 80917 90220",
  phoneHref: "tel:+918091790220",
  whatsappNumber: "918091790220",
  whatsappDefaultMessage:
    "Hi! I am looking for North India taxi / vehicle rental services. Please share a quote.",
};

const VEHICLE_CATEGORIES = [
  {
    id: "Sedan",
    title: "Sedan",
    image: "/assest/transport/2.webp",
    targetGroup: "Couples and small families",
    models: ["Maruti Swift Dzire", "Toyota Etios", "Honda Amaze"],
    preferenceValue: "Sedan",
  },
  {
    id: "SUV / Innova",
    title: "SUV / Innova",
    image: "/assest/transport/3.webp",
    targetGroup: "Families and small groups",
    models: ["Toyota Innova Crysta", "Maruti Ertiga", "Toyota Innova Hycross"],
    preferenceValue: "Innova",
  },
  {
    id: "Tempo Traveller",
    title: "Tempo Traveller",
    image: "/assest/transport/4.webp",
    targetGroup: "Group and family tours",
    models: [
      "12-Seater Force Tempo Traveller",
      "17-Seater Force Tempo Traveller",
      "Force Urbania (16/17-Seater)",
    ],
    preferenceValue: "Tempo Traveller",
  },
];

const POPULAR_ROUTES = [
  {
    startingPoint: "Delhi NCR",
    destinations: "Manali, Shimla, Kasol, Spiti",
  },
  {
    startingPoint: "Chandigarh",
    destinations: "Manali, Shimla, Dharamshala",
  },
  {
    startingPoint: "Mumbai / Pune",
    destinations: "North India customised tours",
  },
  {
    startingPoint: "Bengaluru / Hyderabad",
    destinations: "North India customised tours",
  },
  {
    startingPoint: "Ahmedabad / Kolkata",
    destinations: "North India customised tours",
  },
];

const WHY_BOOK_ITEMS = [
  "Sedan, SUV and Tempo Traveller options.",
  "Own and partner vehicle network.",
  "Customised route planning.",
  "Experienced driver coordination.",
  "Flexible pickup and drop arrangements.",
  "Support for family, group and multi-day journeys.",
];

const GALLERY_PHOTOS = [
  { src: "/assest/transport/1.webp", alt: "North India mountain highway travel vehicle" },
  { src: "/assest/transport/2.webp", alt: "Sedan vehicle for couples and small families" },
  { src: "/assest/transport/3.webp", alt: "SUV and Innova for family and group trips" },
  { src: "/assest/transport/4.webp", alt: "Tempo Traveller for group and family tours" },
];

const VEHICLE_FAQS = [
  {
    q: "Do you provide vehicles from Delhi and Chandigarh?",
    a: "Yes. We arrange pickups from Delhi NCR and Chandigarh for trips to Shimla, Manali, Kasol, Dharamshala, Spiti, and other North India destinations.",
  },
  {
    q: "Can I book an Innova or Tempo Traveller for Himachal?",
    a: "Yes. Toyota Innova Crysta, Innova Hycross, Maruti Ertiga, 12-Seater and 17-Seater Tempo Travellers, and Force Urbania vehicles can be requested for Himachal Pradesh routes.",
  },
  {
    q: "Are vehicles available for multi-day trips?",
    a: "Yes. We support multi-day family holidays, group tours, and multi-city itineraries across Himachal, Uttarakhand, and North India.",
  },
  {
    q: "Can I arrange a vehicle for a customised North India tour?",
    a: "Yes. Share your pickup city, destinations, travel dates, and passenger count in the enquiry form, and our team will coordinate a customised route plan and vehicle option.",
  },
  {
    q: "Do you provide one-way and round-trip transport?",
    a: "Yes. You can request one-way transfers, round-trip bookings, or multi-city journeys depending on your travel plan.",
  },
  {
    q: "How can I get a quotation?",
    a: "Fill out the vehicle quote form on this page or message us directly on WhatsApp with your route, travel date, number of passengers, and preferred vehicle category.",
  },
];

// Verified customer reviews already present in the codebase (used as fallback if API is unreachable)
const VERIFIED_CODEBASE_REVIEWS = [
  {
    name: "Seranne",
    role: "Traveler",
    location: "Himalayas, India",
    rating: 5,
    text: "They say that this means good luck, and I wish you all the luck with everything. I am very grateful for everything you did for me. Without you, I couldn’t make this trip so good. Shukriya!!",
  },
  {
    name: "Garlic Girls",
    role: "Road Trippers",
    location: "India Roadtrip, August 2019",
    rating: 5,
    text: "There are no bad people. Only good people, that do bad things. - Sunil, the wise (2019).",
  },
  {
    name: "Shivangini Chauhan",
    role: "Traveler",
    location: "Spiti Valley, Himachal Pradesh",
    rating: 5,
    text: "My recent trip to Spiti was incredible, not just because of the stunning location, but mainly due to the wonderful people I met along the way. Sunil Bhaiya's captivating Himachali stories added an extra layer of charm to the journey.",
  },
];

const ATTRIBUTION_STORAGE_KEY = "bbi_vehicle_attribution";

const NorthIndiaVehicleRentalsPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    pickupCity: "",
    destination: "",
    travelDate: "",
    passengers: "",
    vehiclePreference: "Sedan",
    tripType: "Round trip",
  });

  const [attribution, setAttribution] = useState({
    gclid: "",
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    utmTerm: "",
    utmContent: "",
    landingUrl: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [lastSubmittedWhatsappUrl, setLastSubmittedWhatsappUrl] = useState("");
  const [openFaq, setOpenFaq] = useState(null);
  const [reviews, setReviews] = useState(VERIFIED_CODEBASE_REVIEWS);

  // Capture GCLID & UTM params on mount and persist in sessionStorage
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const savedRaw = sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
      const saved = savedRaw ? JSON.parse(savedRaw) : {};

      const merged = {
        gclid: params.get("gclid") || saved.gclid || "",
        utmSource: params.get("utm_source") || saved.utmSource || "",
        utmMedium: params.get("utm_medium") || saved.utmMedium || "",
        utmCampaign: params.get("utm_campaign") || saved.utmCampaign || "",
        utmTerm: params.get("utm_term") || saved.utmTerm || "",
        utmContent: params.get("utm_content") || saved.utmContent || "",
        landingUrl: saved.landingUrl || window.location.href,
      };

      sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(merged));
      setAttribution(merged);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  // Load up to 3 verified testimonials from backend if available
  useEffect(() => {
    let mounted = true;
    const loadReviews = async () => {
      try {
        const baseUrl =
          process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";
        const res = await axios.get(`${baseUrl}/api/testimonials?limit=3`, {
          timeout: 5000,
        });
        const items = res?.data?.testimonials;
        if (mounted && Array.isArray(items) && items.length > 0) {
          setReviews(items.slice(0, 3));
        }
      } catch {
        // Keep verified codebase reviews
      }
    };
    loadReviews();
    return () => {
      mounted = false;
    };
  }, []);

  const whatsappDirectUrl = `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    BUSINESS_CONTACT.whatsappDefaultMessage
  )}`;

  const scrollToForm = (updates = {}) => {
    if (Object.keys(updates).length > 0) {
      setFormData((prev) => ({ ...prev, ...updates }));
    }
    const el = document.getElementById("enquiry-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "", message: "" });
    setLastSubmittedWhatsappUrl("");

    // Client-side mobile validation
    const digitsOnly = formData.mobile.replace(/[^0-9]/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setStatus({
        type: "error",
        message: "Please enter a valid 10-digit mobile number.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const baseUrl =
        process.env.REACT_APP_API_BASE_URL || "http://localhost:5000";

      const res = await fetch(`${baseUrl}/api/vehicle-enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          ...attribution,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        const waSummary = `Hi, I submitted a vehicle quote request:\nName: ${formData.name}\nMobile: ${formData.mobile}\nPickup: ${formData.pickupCity}\nDestination: ${formData.destination}\nDate: ${formData.travelDate || "Flexible"}\nPassengers: ${formData.passengers || "N/A"}\nVehicle: ${formData.vehiclePreference}\nTrip Type: ${formData.tripType}`;
        setLastSubmittedWhatsappUrl(
          `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(waSummary)}`
        );

        setStatus({
          type: "success",
          message:
            data.message ||
            "Thank you! Your vehicle quote request has been received. Our team will contact you shortly.",
        });

        setFormData({
          name: "",
          mobile: "",
          pickupCity: "",
          destination: "",
          travelDate: "",
          passengers: "",
          vehiclePreference: "Sedan",
          tripType: "Round trip",
        });
      } else {
        setStatus({
          type: "error",
          message:
            data.error ||
            "Could not submit your quote request. Please try again or WhatsApp us directly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error. Please try again or reach out directly on WhatsApp.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 text-slate-800 font-sans pb-20 md:pb-0 selection:bg-orange-500 selection:text-white">
      {/* ================================================================= */}
      {/* SECTION 1 – HERO SECTION                                          */}
      {/* ================================================================= */}
      <section className="relative w-full min-h-[540px] sm:min-h-[600px] flex items-center pt-28 sm:pt-32 pb-16 px-4 sm:px-6 overflow-hidden bg-slate-900">
        <img
          src="/assest/transport/1.webp"
          alt="North India Taxi and Tempo Traveller Services"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/40 to-transparent" />

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl space-y-5"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/20 border border-orange-400/30 text-orange-300 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Car className="w-3.5 h-3.5 text-orange-400" />
              <span>North India Vehicle Rentals</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
              North India Taxi &amp; Tempo Traveller Services
            </h1>

            <div className="space-y-2 text-sm sm:text-base md:text-lg text-slate-200 font-light leading-relaxed max-w-2xl">
              <p>
                Planning a trip to Himachal, Uttarakhand or other North India
                destinations? Book comfortable, reliable vehicles for family
                holidays, group tours and multi-city journeys.
              </p>
              <p>
                Choose from Sedans, SUVs, Innova and Tempo Travellers with
                experienced drivers and flexible travel options.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold text-sm shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 2 – VEHICLE CATEGORIES                                    */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Vehicle Options</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Choose Your Vehicle Category
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-light">
            Select a vehicle option suited to your group size and route, then
            request a tailored quote.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {VEHICLE_CATEGORIES.map((vehicle, idx) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={vehicle.image}
                    alt={vehicle.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 px-3 py-1 rounded-full bg-white/95 text-slate-900 text-xs font-bold shadow-xs">
                    {vehicle.targetGroup}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-slate-900">
                    {vehicle.title}
                  </h3>

                  <ul className="space-y-2">
                    {vehicle.models.map((model) => (
                      <li
                        key={model}
                        className="flex items-center gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                        <span>{model}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() =>
                    scrollToForm({ vehiclePreference: vehicle.preferenceValue })
                  }
                  className="w-full py-3 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 3 – POPULAR ROUTES                                        */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-y border-slate-200/80">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
              <Navigation className="w-3.5 h-3.5" />
              <span>Popular Routes</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Frequently Requested Corridors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {POPULAR_ROUTES.map((route) => (
              <div
                key={route.startingPoint}
                className="rounded-2xl p-6 bg-slate-50 border border-slate-200/80 hover:border-orange-300 hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange-600">
                      Starting Point
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2 mt-0.5">
                      <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                      <span>{route.startingPoint}</span>
                    </h3>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Popular Destinations
                    </span>
                    <p className="text-sm text-slate-700 font-medium mt-0.5">
                      {route.destinations}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    scrollToForm({
                      pickupCity: route.startingPoint,
                      destination: route.destinations,
                    })
                  }
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-orange-500 hover:text-orange-600 text-slate-800 text-xs font-bold transition-all cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          <p className="text-center text-sm sm:text-base text-slate-600 mt-10 max-w-2xl mx-auto">
            Need a different pickup location or a multi-city itinerary? Share
            your travel plan and we&apos;ll help arrange suitable transport.
          </p>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 4 – WHY BOOK WITH BETTER BACKPACKING INDIA?               */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Our Approach</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Book with Better Backpacking India?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {WHY_BOOK_ITEMS.map((item) => (
            <div
              key={item}
              className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <p className="text-sm sm:text-base font-semibold text-slate-800 leading-snug pt-1">
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 5 – ENQUIRY FORM (#enquiry-form)                          */}
      {/* ================================================================= */}
      <section
        id="enquiry-form"
        className="py-16 sm:py-20 px-4 sm:px-6 bg-gradient-to-b from-orange-50/50 via-white to-slate-50 border-y border-slate-200/80 scroll-mt-24"
      >
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl">
            <div className="text-center space-y-2 mb-8">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold uppercase tracking-wider">
                <Compass className="w-3.5 h-3.5" />
                <span>Request a Quote</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Get a Vehicle Quote
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-light">
                Share your route and vehicle preference. Our team will follow up
                with availability and a customised quotation.
              </p>
            </div>

            {status.message && (
              <div
                className={`mb-6 p-4 rounded-2xl border flex flex-col gap-3 text-sm ${
                  status.type === "success"
                    ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                    : "bg-rose-50 border-rose-200 text-rose-800"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {status.type === "success" ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <span className="font-medium">{status.message}</span>
                </div>

                {status.type === "success" && lastSubmittedWhatsappUrl && (
                  <div className="pl-7">
                    <a
                      href={lastSubmittedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Also Share on WhatsApp</span>
                    </a>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {/* 1. Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                </div>

                {/* 2. Mobile number */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Mobile number *
                  </label>
                  <input
                    type="tel"
                    name="mobile"
                    required
                    placeholder="10-digit mobile / WhatsApp number"
                    value={formData.mobile}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                </div>

                {/* 3. Pickup city */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Pickup city *
                  </label>
                  <input
                    type="text"
                    name="pickupCity"
                    required
                    placeholder="e.g. Delhi NCR, Chandigarh"
                    value={formData.pickupCity}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                </div>

                {/* 4. Destination */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Destination *
                  </label>
                  <input
                    type="text"
                    name="destination"
                    required
                    placeholder="e.g. Manali, Shimla, Spiti"
                    value={formData.destination}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                </div>

                {/* 5. Travel date */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-orange-500" />
                      <span>Travel date</span>
                    </span>
                  </label>
                  <input
                    type="date"
                    name="travelDate"
                    value={formData.travelDate}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 bg-white"
                  />
                </div>

                {/* 6. Passengers */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-orange-500" />
                      <span>Passengers</span>
                    </span>
                  </label>
                  <input
                    type="number"
                    name="passengers"
                    min="1"
                    max="60"
                    placeholder="Number of travellers"
                    value={formData.passengers}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                </div>

                {/* 7. Vehicle preference */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Vehicle preference *
                  </label>
                  <select
                    name="vehiclePreference"
                    value={formData.vehiclePreference}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 bg-white"
                  >
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="Innova">Innova</option>
                    <option value="Tempo Traveller">Tempo Traveller</option>
                  </select>
                </div>

                {/* 8. Trip type */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Trip type *
                  </label>
                  <select
                    name="tripType"
                    value={formData.tripType}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 bg-white"
                  >
                    <option value="One-way">One-way</option>
                    <option value="Round trip">Round trip</option>
                    <option value="Multi-city">Multi-city</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 disabled:opacity-60 text-white font-bold text-sm sm:text-base shadow-lg shadow-orange-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{submitting ? "Sending Request..." : "Get My Free Quote"}</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SECTION 6 – TRUST AND FAQS                                        */}
      {/* ================================================================= */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto space-y-16">
        {/* Sub-block 1: Genuine customer reviews & testimonials (3-card layout) */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Traveler Reviews
            </h2>
            <p className="text-sm text-slate-600 font-light">
              Words shared by travelers who explored North India with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.slice(0, 3).map((review, idx) => (
              <div
                key={review.id || review.name || idx}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Quote className="w-6 h-6 text-orange-400" />
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating || 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <p className="text-sm font-bold text-slate-900">{review.name}</p>
                  <p className="text-xs text-orange-600 font-medium">
                    {review.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-block 2: Real vehicle/travel photographs (4-image horizontal grid) */}
        <div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {GALLERY_PHOTOS.map((photo) => (
              <div
                key={photo.src}
                className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm bg-slate-100 aspect-[4/3]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Sub-block 3: FAQs (6 exact questions) */}
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8 space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {VEHICLE_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-bold text-slate-900">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-orange-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* MOBILE STICKY BOTTOM BAR (WhatsApp & Call always visible)         */}
      {/* ================================================================= */}
      <div className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-2.5 shadow-2xl flex items-center gap-2.5">
        <a
          href={BUSINESS_CONTACT.phoneHref}
          className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs"
        >
          <Phone className="w-4 h-4 text-orange-400" />
          <span>Call Now</span>
        </a>
        <a
          href={whatsappDirectUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </div>
  );
};

export default NorthIndiaVehicleRentalsPage;
