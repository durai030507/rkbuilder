import { useEffect, useState } from "react";
import { supabase, OWNER_WHATSAPP } from "./supabaseclient";

const PHONE1 = "919361162888";
const PHONE2 = "918248328996";
const ENQUIRY_WA = OWNER_WHATSAPP || "919940307080";

const HERO_SLIDES = [
  {
    title: "Low-Budget Homes & Clear-Title Land, Built With Architectural Precision.",
    subtitle:
      "Led by C.M. Raja, RK Builder MNT delivers budget-friendly custom house construction, 0% commission land buying & selling, and complete bank loan assistance arranged end-to-end.",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
    caption: "Turnkey Low-Budget Residences · Direct Supervision by C.M. Raja",
  },
  {
    title: "0% Commission Land — Direct From Owner, Clear Patta & EC.",
    subtitle:
      "No broker. No hidden charges. Verified DTCP plots in MNT, Chennai with full legal scrutiny and bank loan support.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80",
    caption: "DTCP Plots · 0% Commission · Direct Deal",
  },
  {
    title: "Bank Loan Arranged End-To-End For House + Plot.",
    subtitle:
      "We handle valuation, legal scrutiny, documentation and sanction with nationalized banks — you just pick your plot.",
    image:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1600&q=80",
    caption: "Bank Loan Assistance · Full Paperwork Support",
  },
];

const PROJECTS = [
  {
    id: 1,
    title: "2 BHK Low-Budget Villa",
    category: "Ongoing",
    type: "House",
    area: "1,100 sq.ft",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    desc: "Vastu-compliant 2 BHK villa in MNT East Layout. Foundation to handover with transparent stage-wise billing. Direct supervision by C.M. Raja.",
  },
  {
    id: 2,
    title: "DTCP Corner Plot - 1800 sq.ft",
    category: "Plot / House",
    type: "Plot",
    area: "1,800 sq.ft",
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80",
    desc: "Clear-title corner plot, 30ft road, ready for construction. 0% commission direct deal. Bank loan available.",
  },
  {
    id: 3,
    title: "3 BHK Completed Home",
    category: "Completed",
    type: "House",
    area: "1,450 sq.ft",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
    desc: "Completed 3 BHK home handed over in Thirumal Nagar. Teak wood doors, modular kitchen, elevation finish.",
  },
  {
    id: 4,
    title: "Prime Plot - Temple View",
    category: "Plot / House",
    type: "Plot",
    area: "1,200 sq.ft",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
    desc: "Prime residential plot near Temple View Extension. DTCP approved, clear patta, ready for registration.",
  },
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  service: "Low-Budget House Construction",
  budget: "Under ₹20 Lakhs (Bank Loan Needed)",
  message: "",
};

export default function Home() {
  const [heroIndex, setHeroIndex] = useState(0);
  const [projectFilter, setProjectFilter] = useState("all");
  const [updates, setUpdates] = useState([]);
  const [showArchive, setShowArchive] = useState(false);
  const [archiveMedia, setArchiveMedia] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedUpdate, setSelectedUpdate] = useState(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(
      () => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length),
      5000
    );
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    async function loadUpdates() {
      const { data, error } = await supabase
        .from("site_updates")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && data) {
        setUpdates(data);
      }
    }
    loadUpdates();
  }, []);

  function parseDesc(desc) {
    const raw = desc || "";
    const parts = raw.split(" | ");
    if (parts.length >= 3) {
      return {
        location: parts[0].replace("Location: ", ""),
        category: parts[1].replace("Category: ", ""),
        notes: parts.slice(2).join(" | ").replace("Notes: ", ""),
      };
    }
    return {
      location: "RK Builder MNT",
      category: "Site Update",
      notes: raw,
    };
  }

  const hero = HERO_SLIDES[heroIndex];
  const filteredProjects =
    projectFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === projectFilter);

  const top5 = updates.slice(0, 5);
  const archive = updates
    .slice(5)
    .filter((item) => archiveMedia === "all" || item.media_type === archiveMedia);

  async function handleEnquiry(e) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setFeedback("");

    const messageText = `New Enquiry - RK Builder MNT (MNT, Chennai)\n\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nBudget: ${form.budget}\nMessage: ${form.message}`;
    const waUrl = `https://wa.me/${ENQUIRY_WA}?text=${encodeURIComponent(messageText)}`;
    const waTab = window.open("", "_blank");

    const { error } = await supabase.from("enquiries").insert({
      name: form.name,
      phone: form.phone,
      service: form.service,
      budget: form.budget,
      location: form.message,
    });

    if (error) {
      if (waTab) waTab.close();
      setFeedback("Error: " + error.message);
      setSubmitting(false);
      return;
    }

    if (waTab) {
      waTab.location.href = waUrl;
    } else {
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }

    setFeedback("Enquiry saved! WhatsApp opened to C.M. Raja.");
    setForm(INITIAL_FORM);
    setSubmitting(false);
  }

  const inputCls =
    "w-full rounded-sm border border-dark-outline-variant bg-dark-surface-container px-3.5 py-2.5 text-warm-ivory placeholder:text-dark-outline focus:border-champagne-gold focus:ring-1 focus:ring-champagne-gold outline-none";

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased selection:bg-champagne-gold selection:text-obsidian">
      {/* Sticky Header: Brand + Nav on top, Phone + WhatsApp below on mobile */}
      <header className="sticky top-0 z-40 w-full flex flex-col border-b border-light-outline-variant bg-light-surface shadow-sm">
        {/* 1. Brand + Get a Quote + Mobile Menu Toggle */}
        <div className="w-full bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
            <a href="#home" className="flex items-center gap-3 min-w-0">
              <div
                className="w-10 h-10 rounded-sm bg-obsidian flex items-center justify-center border border-champagne-gold shrink-0"
                aria-hidden="true"
              >
                <svg viewBox="0 0 40 40" className="w-6 h-6" fill="none">
                  <path
                    d="M6 20L20 8L34 20"
                    stroke="#D96B27"
                    strokeWidth="2.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11 19V31H29V19"
                    stroke="#1F6E43"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect x="17.5" y="22" width="5" height="9" fill="#C8A96E" />
                </svg>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-headline text-headline-sm text-light-on-surface tracking-tight truncate">
                  RK BUILDER
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant truncate">
                  MNT, CHENNAI · C.M. RAJA
                </span>
              </div>
            </a>

            <div className="flex items-center gap-2 shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-3.5 py-2 rounded-sm bg-obsidian text-warm-ivory font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change"
              >
                <span>Get a Quote</span>
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {mobileMenuOpen ? "close" : "menu"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 2. Navigation Bar */}
        <div className="w-full border-t border-light-outline-variant bg-light-surface-container-low lg:bg-light-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 lg:py-2.5 flex items-center justify-start lg:justify-center gap-4 sm:gap-7 overflow-x-auto">
            <a
              href="#home"
              className="shrink-0 font-label text-label-sm lg:text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
            >
              Home
            </a>
            <a
              href="#about"
              className="shrink-0 font-label text-label-sm lg:text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              About
            </a>
            <a
              href="#services"
              className="shrink-0 font-label text-label-sm lg:text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              Services
            </a>
            <a
              href="#projects"
              className="shrink-0 font-label text-label-sm lg:text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              Projects
            </a>
            <a
              href="#latest-updates"
              className="shrink-0 font-label text-label-sm lg:text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              Latest Updates
            </a>
            <a
              href="#contact"
              className="shrink-0 font-label text-label-sm lg:text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change"
            >
              Contact
            </a>
          </div>

          {mobileMenuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="lg:hidden border-t border-light-outline-variant bg-light-surface px-4 py-2 flex flex-col"
            >
              <a
                href="#home"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-label-lg text-light-on-surface hover:text-light-primary"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
              >
                About
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
              >
                Services
              </a>
              <a
                href="#projects"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
              >
                Projects
              </a>
              <a
                href="#latest-updates"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
              >
                Latest Updates
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary"
              >
                Contact
              </a>
            </nav>
          )}
        </div>

        {/* 3. Phone Numbers & WhatsApp Bar (below RK BUILDER + Nav on mobile) */}
        <div className="w-full bg-obsidian text-warm-ivory border-t border-dark-outline-variant">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
            <div className="hidden lg:flex items-center gap-6">
              <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-champagne-gold">
                <span className="material-symbols-outlined text-body-md text-champagne-gold" aria-hidden="true">
                  location_on
                </span>
                <span>MNT, Chennai</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full border border-dark-outline-variant bg-dark-surface-container text-dark-primary font-label text-label-sm">
                0% Commission &amp; Bank Loan Arranged
              </span>
            </div>

            <div className="w-full lg:w-auto flex flex-wrap items-center justify-between lg:justify-end gap-2 sm:gap-4">
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href={`https://wa.me/${PHONE1}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label text-label-sm text-warm-ivory hover:text-champagne-gold transition-colors duration-state-change tabular-nums"
                >
                  <span className="material-symbols-outlined text-body-md text-champagne-gold" aria-hidden="true">
                    call
                  </span>
                  <span>+91 93611 62888</span>
                </a>
                <a
                  href={`https://wa.me/${PHONE2}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-label text-label-sm text-warm-ivory hover:text-champagne-gold transition-colors duration-state-change tabular-nums"
                >
                  <span className="material-symbols-outlined text-body-md text-champagne-gold" aria-hidden="true">
                    call
                  </span>
                  <span>+91 82483 28996</span>
                </a>
              </div>

              <a
                href={`https://wa.me/${ENQUIRY_WA}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-emblem-green text-on-success font-label text-label-sm hover:opacity-90 transition-opacity duration-state-change"
              >
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="relative bg-obsidian text-warm-ivory overflow-hidden">
          <div className="relative min-h-[640px] flex items-center">
            <img
              key={hero.image}
              src={hero.image}
              alt="Contemporary residence built by RK Builder MNT"
              className="absolute inset-0 w-full h-full object-cover opacity-55 transition-opacity duration-surface-enter"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-obsidian/35" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="inline-flex flex-wrap items-center gap-3">
                  <span className="px-3.5 py-1 rounded-full bg-champagne-gold text-light-on-primary-container font-label text-label-sm">
                    RK BUILDER · MNT, CHENNAI · OWNER C.M. RAJA
                  </span>
                </div>

                <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-warm-ivory text-balance">
                  {hero.title}
                </h1>

                <p className="font-body text-body-lg text-dark-on-surface-variant max-w-2xl text-pretty">
                  {hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-champagne-gold text-light-on-primary-container font-label text-label-lg hover:bg-dark-primary transition-colors duration-state-change"
                  >
                    <span>Explore Projects</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm border border-dark-outline bg-dark-surface-container-low text-warm-ivory font-label text-label-lg hover:border-champagne-gold hover:text-champagne-gold transition-colors duration-state-change"
                  >
                    <span>Request Callback</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-dark-outline-variant max-w-2xl">
                  <div className="flex items-center gap-2 text-body-sm text-dark-on-surface-variant">
                    <span className="material-symbols-outlined text-champagne-gold text-title-md" aria-hidden="true">
                      verified
                    </span>
                    <span>0% Commission Deals</span>
                  </div>
                  <div className="flex items-center gap-2 text-body-sm text-dark-on-surface-variant">
                    <span className="material-symbols-outlined text-champagne-gold text-title-md" aria-hidden="true">
                      account_balance
                    </span>
                    <span>Bank Loan Arranged</span>
                  </div>
                  <div className="flex items-center gap-2 text-body-sm text-dark-on-surface-variant tabular-nums">
                    <span className="material-symbols-outlined text-champagne-gold text-title-md" aria-hidden="true">
                      call
                    </span>
                    <span>9361162888 / 8248328996</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex lg:flex-col items-center lg:items-end justify-between gap-4">
                <div className="bg-dark-surface-container border border-dark-outline-variant rounded-md p-5 w-full max-w-xs flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-label text-label-sm text-champagne-gold tabular-nums">
                      0{heroIndex + 1} / 03
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setHeroIndex(
                            (heroIndex - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                          )
                        }
                        aria-label="Previous slide"
                        className="w-8 h-8 rounded-full border border-dark-outline-variant flex items-center justify-center text-warm-ivory hover:border-champagne-gold hover:text-champagne-gold transition-colors duration-state-change"
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          chevron_left
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setHeroIndex((heroIndex + 1) % HERO_SLIDES.length)
                        }
                        aria-label="Next slide"
                        className="w-8 h-8 rounded-full border border-dark-outline-variant flex items-center justify-center text-warm-ivory hover:border-champagne-gold hover:text-champagne-gold transition-colors duration-state-change"
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          chevron_right
                        </span>
                      </button>
                    </div>
                  </div>
                  <p className="font-body text-body-sm text-dark-on-surface-variant">
                    {hero.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Value Highlights Strip */}
        <section
          aria-label="Core value highlights"
          className="bg-light-surface-container-low border-b border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col gap-2">
              <span className="material-symbols-outlined text-emblem-green text-headline-md" aria-hidden="true">
                handshake
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                0% Commission
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Direct land buying &amp; selling with zero brokerage fees or hidden charges.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="material-symbols-outlined text-light-primary text-headline-md" aria-hidden="true">
                account_balance
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Bank Loan Assistance
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                End-to-end legal scrutiny, valuation, and nationalized bank loan sanction.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="material-symbols-outlined text-emblem-orange text-headline-md" aria-hidden="true">
                home_work
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Low-Budget Homes &amp; Land
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Smart architectural planning that maximizes space and durability within your budget.
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <span className="material-symbols-outlined text-light-primary text-headline-md" aria-hidden="true">
                engineering
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface">
                Direct Supervision
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Every foundation, lintel, and finish personally overseen by owner C.M. Raja.
              </p>
            </div>
          </div>
        </section>

        {/* About C.M. Raja & RK Builder */}
        <section id="about" className="py-section-md lg:py-section-lg bg-light-surface">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container">
                <img
                  src="/images/cm-raja.jpg"
                  alt="C.M. Raja, Founder and Owner of RK Builder MNT"
                  className="w-full aspect-[3/4] object-cover object-top"
                />
                <div className="p-5 bg-obsidian text-warm-ivory flex items-center justify-between gap-4">
                  <div>
                    <p className="font-headline text-headline-sm text-warm-ivory">C.M. Raja</p>
                    <p className="font-label text-label-sm text-champagne-gold">
                      FOUNDER &amp; CHIEF BUILDER · RK BUILDER MNT
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-champagne-gold text-headline-md" aria-hidden="true">
                    architecture
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="font-label text-label-sm text-light-primary">
                ABOUT RK BUILDER
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Transparent Construction &amp; Honest Land Deals, Led From the Site Up.
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Founded by C.M. Raja, RK Builder (RK Builder MNT) was created to give everyday families access to architecturally sound, low-budget homes and verified residential plots without inflated brokerage or opaque material billing.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                From soil testing and Vastu-compliant floor plans to clear-title land registration at 0% commission and complete bank loan coordination, we handle every milestone under one roof—sharing daily site photos and videos so you see real progress every day.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-light-outline-variant">
                <div>
                  <p className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface tabular-nums">
                    0%
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Commission on Land Deals
                  </p>
                </div>
                <div>
                  <p className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface tabular-nums">
                    100%
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Bank Loan Documentation
                  </p>
                </div>
                <div>
                  <p className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface tabular-nums">
                    Daily
                  </p>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Site Photo &amp; Video Updates
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services & Featured Portfolio */}
        <section
          id="services"
          className="py-section-md lg:py-section-lg bg-light-surface-container-low border-y border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-16">
            <div className="flex flex-col gap-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl flex flex-col gap-2">
                  <span className="font-label text-label-sm text-light-primary">
                    CORE OFFERINGS
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                    End-to-End Building &amp; Land Services
                  </h2>
                </div>
                <a
                  href="#contact"
                  className="font-label text-label-lg text-light-primary hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Discuss Your Requirement</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="material-symbols-outlined text-emblem-orange text-headline-md" aria-hidden="true">
                        villa
                      </span>
                      <span className="font-label text-label-sm text-light-primary">
                        01 · BUILD
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      House Construction
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Low-budget 2 BHK &amp; 3 BHK independent homes with branded steel, cement, and transparent stage-wise billing.
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-emblem-green">
                    TURNKEY · VASTU COMPLIANT
                  </span>
                </article>

                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="material-symbols-outlined text-emblem-green text-headline-md" aria-hidden="true">
                        landscape
                      </span>
                      <span className="font-label text-label-sm text-light-primary">
                        02 · LAND
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      Land Buying &amp; Selling
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Verified residential plots and investment lands transacted directly at 0% commission with clear patta &amp; EC.
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-emblem-green">
                    0% COMMISSION
                  </span>
                </article>

                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="material-symbols-outlined text-light-primary text-headline-md" aria-hidden="true">
                        account_balance
                      </span>
                      <span className="font-label text-label-sm text-light-primary">
                        03 · FINANCE
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      Bank Loan Assistance
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Complete support for home construction loans and plot-plus-construction loans with leading banks.
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-light-primary">
                    END-TO-END PAPERWORK
                  </span>
                </article>

                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-4">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="material-symbols-outlined text-champagne-gold text-headline-md" aria-hidden="true">
                        design_services
                      </span>
                      <span className="font-label text-label-sm text-light-primary">
                        04 · INTERIORS
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      Renovations &amp; Interiors
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Modular kitchens, false ceilings, elevation upgrades, and structural extensions crafted for modern living.
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-light-primary">
                    CUSTOM FINISHES
                  </span>
                </article>
              </div>
            </div>

            {/* Featured Projects & Property Grid */}
            <div id="projects" className="flex flex-col gap-8 pt-6 border-t border-light-outline-variant">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl flex flex-col gap-2">
                  <span className="font-label text-label-sm text-light-primary">
                    FEATURED PORTFOLIO
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                    Houses &amp; Clear-Title Plots
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects">
                  {["all", "Ongoing", "Completed", "Plot / House"].map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setProjectFilter(filter)}
                      className={
                        projectFilter === filter
                          ? "px-4 py-2 rounded-sm bg-obsidian text-warm-ivory font-label text-label-sm"
                          : "px-4 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm hover:border-champagne-gold"
                      }
                    >
                      {filter === "all" ? "All" : filter}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between cursor-pointer hover:border-champagne-gold transition-colors duration-state-change"
                  >
                    <div>
                      <img
                        src={project.img}
                        alt={project.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-5 flex flex-col gap-2">
                        <span className="w-fit px-2.5 py-0.5 rounded-full bg-champagne-gold text-light-on-primary-container font-label text-label-sm">
                          {project.category}
                        </span>
                        <h3 className="font-headline text-headline-sm text-light-on-surface mt-1">
                          {project.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {project.area} · 0% Direct
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-5">
                      <span className="font-label text-label-sm text-light-primary inline-flex items-center gap-1">
                        <span>View Details</span>
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Latest Site Updates (Top 5 + More Archive) */}
        <section id="latest-updates" className="py-section-md lg:py-section-lg bg-light-surface">
          <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-label text-label-sm text-emblem-green">
                  ● LIVE FROM OWNER PORTAL · DAILY SITE FEED
                </p>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                  Latest Site Updates
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant mt-2">
                  Showing the 5 most recent site photos and videos published by C.M. Raja.
                </p>
              </div>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                Showing {Math.min(5, updates.length)} of {updates.length} updates
              </span>
            </div>

            {updates.length === 0 && (
              <div className="p-6 rounded-md border border-light-outline-variant bg-light-surface-container-low">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  No updates yet. Daily photos and videos published from the Owner Portal will appear here automatically.
                </p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {top5.map((update, idx) => {
                const parsed = parseDesc(update.description);
                return (
                  <article
                    key={update.id}
                    onClick={() => setSelectedUpdate({ ...update, parsed })}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between cursor-pointer hover:border-champagne-gold transition-colors duration-state-change"
                  >
                    <div>
                      {update.media_type === "Video" ? (
                        <video
                          src={update.media_url}
                          controls
                          className="w-full h-56 object-cover bg-obsidian"
                        />
                      ) : (
                        <img
                          src={update.media_url}
                          alt={update.title}
                          className="w-full h-56 object-cover"
                        />
                      )}
                      <div className="p-5 flex flex-col gap-2">
                        <span className="font-label text-label-sm text-light-primary">
                          Slot #{idx + 1} · {parsed.category} · {parsed.location}
                        </span>
                        <h3 className="font-headline text-headline-sm text-light-on-surface">
                          {update.title}
                        </h3>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {parsed.notes}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 pb-4 text-xs text-light-outline tabular-nums">
                      {new Date(update.created_at).toLocaleDateString("en-IN")}
                    </div>
                  </article>
                );
              })}
            </div>

            {showArchive && (
              <div className="border-t border-light-outline-variant pt-8 flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    Earlier Site Updates Archive
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {["all", "Photo", "Video"].map((mediaFilter) => (
                      <button
                        key={mediaFilter}
                        type="button"
                        onClick={() => setArchiveMedia(mediaFilter)}
                        className={
                          archiveMedia === mediaFilter
                            ? "px-4 py-2 rounded-sm bg-obsidian text-warm-ivory font-label text-label-sm"
                            : "px-4 py-2 rounded-sm border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-label-sm"
                        }
                      >
                        {mediaFilter === "all" ? "All Media" : mediaFilter}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {archive.map((item) => {
                    const parsed = parseDesc(item.description);
                    return (
                      <article
                        key={item.id}
                        onClick={() => setSelectedUpdate({ ...item, parsed })}
                        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden cursor-pointer hover:border-champagne-gold"
                      >
                        {item.media_type === "Video" ? (
                          <video
                            src={item.media_url}
                            className="w-full h-48 object-cover bg-obsidian"
                          />
                        ) : (
                          <img
                            src={item.media_url}
                            alt={item.title}
                            className="w-full h-48 object-cover"
                          />
                        )}
                        <div className="p-4">
                          <h4 className="font-headline text-title-md text-light-on-surface">
                            {item.title}
                          </h4>
                          <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                            {parsed.notes}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}

            {updates.length > 5 && (
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowArchive(!showArchive)}
                  className="px-8 py-3.5 rounded-sm border border-obsidian bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-obsidian hover:text-warm-ivory transition-colors duration-state-change"
                >
                  {showArchive ? "Show Less ↑" : `More (${updates.length - 5}) ↓`}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Contact & Direct WhatsApp Enquiry */}
        <section id="contact" className="py-section-md lg:py-section-lg bg-obsidian text-warm-ivory">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="font-label text-label-sm text-champagne-gold">
                DIRECT CONSULTATION
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-warm-ivory">
                Speak Directly With C.M. Raja
              </h2>
              <p className="font-body text-body-md text-dark-on-surface-variant">
                Planning a low-budget house, buying land at 0% commission, or need bank loan guidance? Reach us directly.
              </p>

              {[
                { label: "PRIMARY WHATSAPP & CALL", phone: PHONE1 },
                { label: "SECONDARY WHATSAPP & CALL", phone: PHONE2 },
              ].map((contactItem) => (
                <div
                  key={contactItem.phone}
                  className="p-5 rounded-md bg-dark-surface-container border border-dark-outline-variant flex flex-wrap items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-label text-label-sm text-champagne-gold">
                      {contactItem.label}
                    </p>
                    <p className="font-headline text-headline-sm text-warm-ivory tabular-nums mt-0.5">
                      +91 {contactItem.phone.slice(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:+${contactItem.phone}`}
                      className="px-4 py-2 rounded-sm border border-dark-outline text-warm-ivory font-label text-label-sm hover:border-champagne-gold"
                    >
                      Call
                    </a>
                    <a
                      href={`https://wa.me/${contactItem.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-sm bg-emblem-green text-on-success font-label text-label-sm hover:opacity-90"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}

              <div className="p-5 rounded-md bg-dark-surface-container border border-dark-outline-variant">
                <p className="font-label text-label-sm text-champagne-gold">
                  OFFICE ADDRESS
                </p>
                <p className="font-headline text-headline-sm text-warm-ivory mt-1">
                  MNT, Chennai, Tamil Nadu
                </p>
                <p className="font-body text-body-sm text-dark-on-surface-variant mt-1">
                  Owner: C.M. Raja · RK Builder MNT (@rk_builder_mnt)
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-dark-surface-container-low border border-dark-outline-variant rounded-md p-8">
              <h3 className="font-headline text-headline-md text-warm-ivory">
                Request a Project Quote or Site Visit
              </h3>
              <p className="font-body text-body-sm text-dark-on-surface-variant mb-6 mt-1">
                Share your requirement to save your enquiry and send it directly to C.M. Raja on WhatsApp.
              </p>

              <form onSubmit={handleEnquiry} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-warm-ivory">
                    Your Name
                  </span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="e.g. Karthikeyan S."
                    className={inputCls}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-warm-ivory">
                    Phone Number
                  </span>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    required
                    placeholder="10-digit mobile"
                    className={inputCls}
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-warm-ivory">
                    Service / Requirement
                  </span>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={inputCls}
                  >
                    <option>Low-Budget House Construction</option>
                    <option>Land Buying (0% Commission)</option>
                    <option>Land Selling (0% Commission)</option>
                    <option>Bank Loan Assistance</option>
                    <option>Renovation / Interiors</option>
                  </select>
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-warm-ivory">
                    Budget / Loan Needs
                  </span>
                  <select
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    className={inputCls}
                  >
                    <option>Under ₹20 Lakhs (Bank Loan Needed)</option>
                    <option>₹20L – ₹35 Lakhs (Bank Loan Needed)</option>
                    <option>₹35L – ₹60 Lakhs (Self / Loan)</option>
                    <option>Plot Purchase Only (Self-Funded)</option>
                  </select>
                </label>

                <label className="sm:col-span-2 flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-warm-ivory">
                    Message / Preferred Location
                  </span>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={3}
                    placeholder="Share plot size, preferred area, or timeline..."
                    className={inputCls}
                  />
                </label>

                <div className="sm:col-span-2 flex flex-wrap gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-7 py-3.5 rounded-sm bg-champagne-gold text-light-on-primary-container font-label text-label-lg hover:bg-dark-primary transition-colors duration-state-change"
                  >
                    {submitting ? "Sending..." : "Send Enquiry on WhatsApp"}
                  </button>
                  <a
                    href={`https://wa.me/${ENQUIRY_WA}?text=${encodeURIComponent(
                      "Hello C.M. Raja (RK Builder MNT), I would like to enquire about a house or land deal."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 rounded-sm bg-emblem-green text-on-success font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
                  >
                    Quick WhatsApp Chat
                  </a>
                </div>

                {feedback && (
                  <p className="sm:col-span-2 font-body text-body-sm text-dark-tertiary">
                    {feedback}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-dark-surface-container-lowest text-dark-on-surface border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <p className="font-headline text-headline-sm text-warm-ivory">
              RK BUILDER
            </p>
            <p className="font-body text-body-sm text-dark-on-surface-variant mt-1">
              MNT, Chennai · Owner: C.M. Raja · 0% Commission &amp; Bank Loan Assistance
            </p>
          </div>
          <div className="font-body text-body-sm text-dark-on-surface-variant md:text-right tabular-nums">
            <p>+91 93611 62888 · +91 82483 28996</p>
            <p className="mt-1">© 2026 RK Builder MNT. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Project Inspection Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/80 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded-md max-w-2xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-light-outline-variant flex items-start justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-champagne-gold text-light-on-primary-container font-label text-label-sm">
                  {selectedProject.category}
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface mt-2">
                  {selectedProject.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="text-2xl leading-none text-light-on-surface-variant hover:text-light-on-surface"
              >
                ×
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4">
              <img
                src={selectedProject.img}
                alt={selectedProject.title}
                className="w-full aspect-video object-cover rounded-sm"
              />
              <p className="font-body text-body-md text-light-on-surface-variant">
                {selectedProject.desc}
              </p>
              <div className="grid grid-cols-3 gap-4 p-4 rounded-sm bg-light-surface-container-low border border-light-outline-variant">
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    AREA
                  </p>
                  <p className="font-title text-title-md text-light-on-surface tabular-nums">
                    {selectedProject.area}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    CATEGORY
                  </p>
                  <p className="font-title text-title-md text-light-on-surface">
                    {selectedProject.category}
                  </p>
                </div>
                <div>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    COMMISSION
                  </p>
                  <p className="font-title text-title-md text-emblem-green">
                    0% Direct
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-light-outline-variant flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-sm border border-light-outline-variant font-label text-label-lg"
              >
                Close
              </button>
              <a
                href={`https://wa.me/${ENQUIRY_WA}?text=${encodeURIComponent(
                  "Hi, I am interested in: " + selectedProject.title
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-sm bg-obsidian text-warm-ivory font-label text-label-lg hover:bg-light-primary"
              >
                Enquire With C.M. Raja
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Site Update Lightbox */}
      {selectedUpdate && (
        <div
          className="fixed inset-0 z-50 bg-obsidian/85 flex items-center justify-center p-4"
          onClick={() => setSelectedUpdate(null)}
        >
          <div
            className="bg-obsidian text-warm-ivory border border-dark-outline-variant rounded-md max-w-3xl w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-dark-outline-variant flex items-start justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full bg-champagne-gold text-light-on-primary-container font-label text-label-sm">
                  {selectedUpdate.media_type}
                </span>
                <h2 className="font-headline text-headline-md text-warm-ivory mt-2">
                  {selectedUpdate.title}
                </h2>
                <p className="font-body text-body-sm text-dark-on-surface-variant mt-1">
                  {selectedUpdate.parsed.location} · {selectedUpdate.parsed.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUpdate(null)}
                aria-label="Close update lightbox"
                className="text-2xl leading-none text-dark-on-surface-variant hover:text-warm-ivory"
              >
                ×
              </button>
            </div>

            <div className="p-6">
              {selectedUpdate.media_type === "Video" ? (
                <video
                  src={selectedUpdate.media_url}
                  controls
                  autoPlay
                  className="w-full rounded-sm bg-black"
                />
              ) : (
                <img
                  src={selectedUpdate.media_url}
                  alt={selectedUpdate.title}
                  className="w-full rounded-sm"
                />
              )}
              <p className="mt-4 font-body text-body-md text-dark-on-surface-variant">
                {selectedUpdate.parsed.notes}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}