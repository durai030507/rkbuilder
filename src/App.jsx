import { supabase } from "./supabase";
import OwnerPortal from "./OwnerPortal";
import { useState, useEffect } from "react";
import "./index.css";

const services = [
  {
    number: "01",
    title: "Residential Construction",
    description:
      "Beautifully designed homes built with quality materials and expert workmanship.",
    icon: "⌂",
  },
  {
    number: "02",
    title: "Commercial Construction",
    description:
      "Modern commercial spaces designed around your business requirements.",
    icon: "▥",
  },
  {
    number: "03",
    title: "Interior Design",
    description:
      "Thoughtfully planned interiors that combine comfort, elegance and function.",
    icon: "✳",
  },
  {
    number: "04",
    title: "Renovation & Remodeling",
    description:
      "Transform your existing spaces with professional renovation solutions.",
    icon: "↗",
  },
];

const projects = [
  {
    title: "Contemporary Residence",
    location: "Chennai, Tamil Nadu",
    status: "Ongoing",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000",
  },
  {
    title: "Modern Family Villa",
    location: "Chennai, Tamil Nadu",
    status: "Completed",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000",
  },
  {
    title: "Luxury Living Space",
    location: "Chennai, Tamil Nadu",
    status: "Ongoing",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000",
  },
];

function App() {
  const [isOwnerPage, setIsOwnerPage] = useState(
    window.location.hash === "#owner"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Residential Construction",
    message: "",
  });
  const [updates, setUpdates] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onHashChange = () =>
      setIsOwnerPage(window.location.hash === "#owner");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (!isOwnerPage) loadUpdates();
  }, [isOwnerPage]);

  async function loadUpdates() {
    const { data } = await supabase
      .from("site_updates")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(6);
    setUpdates(data || []);
  }
const visibleProjects = updates.slice(0, 9);
  const whatsappNumber = "9444326903";

  const sendEnquiry = async (e) => {
    e.preventDefault();

    const message = `Hello RK BUILDER,

I would like to enquire about your construction services.

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Message: ${form.message}`;

    const whatsappWindow = window.open("", "_blank");

    const { error } = await supabase.from("enquiries").insert([
      {
        name: form.name.trim(),
        phone: form.phone.trim(),
        service: form.service,
        message: form.message.trim(),
      },
    ]);

    if (error) {
      console.error("Supabase insert error:", error);
      alert(
        "Your enquiry could not be saved online, but WhatsApp will open so you can send it directly."
      );
    } else {
      alert("Thank you! Your enquiry has been received. We will contact you soon.");
      setForm({
        name: "",
        phone: "",
        service: "Residential Construction",
        message: "",
      });
    }

    const whatsappUrl = `https://wa.me/91${whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;

    if (whatsappWindow) {
      whatsappWindow.location.href = whatsappUrl;
    } else {
      window.open(whatsappUrl, "_blank");
    }
  };

  const closeMenu = () => setMenuOpen(false);

  if (isOwnerPage) return <OwnerPortal />;

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Building quality spaces across Chennai</span>
          <a href="https://wa.me/919444326903" target="_blank" rel="noreferrer">
            WhatsApp: +91 93611 62888 ↗
          </a>
        </div>
      </div>

      <header className="header">
        <div className="container nav">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-mark">RK</span>
            <span className="brand-text">
              <strong>RK BUILDER</strong>
              <small>BUILDING YOUR FUTURE</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "nav-links active" : "nav-links"}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#updates" onClick={closeMenu}>Updates</a>
            <a href="#contact" onClick={closeMenu} className="nav-cta">
              Get a Quote ↗
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>
          <div className="container hero-content">
            <span className="eyebrow">
              <span className="gold-line"></span>
              CONSTRUCTION & DESIGN · CHENNAI
            </span>

            <h1>
              Building Your
              <br />
              <span>Dreams Into</span>
              <br />
              Reality.
            </h1>

            <p>
              From the first foundation to the final finishing,
              we create spaces that reflect your vision and stand
              the test of time.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-gold">
                Explore Our Projects ↗
              </a>
              <a href="#contact" className="btn btn-outline">
                Discuss Your Project
              </a>
            </div>

            <div className="hero-caption">
              QUALITY · COMMITMENT · TRUST
            </div>
          </div>
          <div className="hero-number">01 / 03</div>
        </section>

        <section className="stats">
          <div className="container stats-grid">
            <div>
              <strong>01</strong>
              <span>Quality First</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Expert Execution</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Customer Focus</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Trusted Service</span>
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="container about-grid">
            <div className="about-images">
              <img
                className="about-main-image"
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1000"
                alt="Modern architectural home"
              />
              <div className="about-small-image">
                <img
                  src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600"
                  alt="Modern interior"
                />
              </div>
              <div className="about-label">DESIGNED WITH PURPOSE</div>
            </div>

            <div className="about-content">
              <span className="section-label">ABOUT RK BUILDER</span>
              <h2>
                More Than Construction.
                <br />
                <span>A Commitment.</span>
              </h2>
              <p>
                At RK BUILDER, we believe every building begins
                with a dream. Our approach combines thoughtful
                planning, quality construction and attention
                to every detail.
              </p>
              <p>
                We work to turn your ideas into functional,
                beautiful spaces with a focus on workmanship
                and customer satisfaction.
              </p>

              <a href="#contact" className="text-link">
                Let's Build Together ↗
              </a>
            </div>
          </div>
        </section>

        <section className="section services" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-label">WHAT WE DO</span>
                <h2>Our Expertise</h2>
              </div>
              <p>
                Complete construction solutions,
                thoughtfully delivered.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" key={service.number}>
                  <span className="service-icon">{service.icon}</span>
                  <span className="service-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact">Enquire Now ↗</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="section-label">OUR PORTFOLIO</span>
                <h2>Spaces We Create</h2>
              </div>
              <p>
                Explore our construction and architectural
                project showcase.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-image">
                    <img src={project.image} alt={project.title} />
                    <span className="project-status">
                      {project.status}
                    </span>
                  </div>
                  <div className="project-info">
                    <div>
                      <h3>{project.title}</h3>
                      <p>{project.location}</p>
                    </div>
                    <span>↗</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {updates.length > 0 && (
          <section className="section site-updates" id="updates">
            <div className="container">
              <div className="section-heading">
                <div>
                  <span className="section-label">DAILY PROGRESS</span>
                  <h2>Latest Site Updates</h2>
                </div>
                <p>
                  Follow our ongoing work with real photos
                  and videos from our construction sites.
                </p>
              </div>

              <div className="project-grid">
                {updates.map((update) => (
                  <article className="project-card" key={update.id}>
                    <div className="project-image">
                      {update.media_type === "video" ? (
                        <video
                          src={update.media_url}
                          controls
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : (
                        <img src={update.media_url} alt={update.title} />
                      )}
                      <span className="project-status">
                        {new Date(update.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="project-info">
                      <div>
                        <h3>{update.title}</h3>
                        <p>{update.description}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="vision">
          <div className="container vision-content">
            <span className="section-label">YOUR VISION. OUR COMMITMENT.</span>
            <h2>
              Every Great Space
              <br />
              Starts With a Conversation.
            </h2>
            <a href="#contact" className="btn btn-gold">
              Start Your Project ↗
            </a>
          </div>
        </section>

        <section className="section contact" id="contact">
          <div className="container contact-grid">
            <div className="contact-content">
              <span className="section-label">GET IN TOUCH</span>
              <h2>
                Let's Discuss
                <br />
                Your <span>Dream Project.</span>
              </h2>
              <p>
                Tell us about your construction requirements.
                Our team will be happy to connect with you.
              </p>

              <div className="contact-detail">
                <span>WHATSAPP ENQUIRIES</span>
                <a
                  href="https://wa.me/919444326903"
                  target="_blank"
                  rel="noreferrer"
                >
                  +91 93611 62888 ↗
                </a>
              </div>

              <div className="contact-detail">
                <span>LOCATION</span>
                <strong>Chennai, Tamil Nadu, India</strong>
              </div>
            </div>

            <form className="contact-form" onSubmit={sendEnquiry}>
              <h3>Request a Consultation</h3>
              <p>Share your details and we'll connect with you.</p>

              <label>Your Full Name</label>
              <input
                required
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                placeholder="Enter your name"
              />

              <label>Mobile Number</label>
              <input
                required
                type="tel"
                pattern="[0-9]{10}"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                placeholder="10-digit mobile number"
              />

              <label>Service Required</label>
              <select
                value={form.service}
                onChange={(e) =>
                  setForm({ ...form, service: e.target.value })
                }
              >
                {services.map((service) => (
                  <option key={service.number}>
                    {service.title}
                  </option>
                ))}
              </select>

              <label>Tell Us About Your Project</label>
              <textarea
                rows="4"
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Describe your requirements..."
              />

              <button className="btn btn-dark" type="submit">
                Send Enquiry via WhatsApp ↗
              </button>
              <small>
                Your enquiry will open in WhatsApp for submission.
              </small>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a href="#home" className="brand footer-brand">
            <span className="brand-mark">RK</span>
            <span className="brand-text">
              <strong>RK BUILDER</strong>
              <small>BUILDING YOUR FUTURE</small>
            </span>
          </a>
          <p>Building trust, one project at a time.</p>
          <span>© {new Date().getFullYear()} RK BUILDER. All rights reserved.</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href="https://wa.me/919444326903"
        target="_blank"
        rel="noreferrer"
        aria-label="Contact RK Builder on WhatsApp"
      >
        WA
      </a>
    </>
  );
}

export default App;