"use client";

import Image from "next/image";
import { useState } from "react";

const whatsapp = "https://wa.me/918976284873";
const instagram = "https://www.instagram.com/thewaggingtail.petboarding/";
// TODO(owner): Confirm Shop No. 25 from the current bio; an older opening post listed Shop No. 15.
const address =
  "Shop No. 25, Plot No. 78, 79, 80, Sai Vihar, Sector 15, CBD Belapur, Navi Mumbai – 400614";
const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

function Icon({ name, className = "" }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    paw: (
      <>
        <ellipse
          cx="12"
          cy="16"
          rx="6"
          ry="4.5"
          fill="currentColor"
          stroke="none"
        />
        <ellipse
          cx="5"
          cy="9"
          rx="2.4"
          ry="3.1"
          transform="rotate(-25 5 9)"
          fill="currentColor"
          stroke="none"
        />
        <ellipse
          cx="10"
          cy="5"
          rx="2.3"
          ry="3"
          fill="currentColor"
          stroke="none"
        />
        <ellipse
          cx="16"
          cy="5.7"
          rx="2.3"
          ry="3"
          transform="rotate(15 16 5.7)"
          fill="currentColor"
          stroke="none"
        />
        <ellipse
          cx="20"
          cy="10"
          rx="2.2"
          ry="3"
          transform="rotate(30 20 10)"
          fill="currentColor"
          stroke="none"
        />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    ),
    chat: (
      <>
        <path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5Z" />
        <path d="M8 7.5c0 4 3 7 7 8l1.5-2-3-1.5-1 1c-1.5-.8-2.7-2-3.5-3.5l1-1L8.5 6Z" />
      </>
    ),
    phone: (
      <path d="m7 3 3 5-2 2c1.5 3 3 4.5 6 6l2-2 5 3-1 4C10 22 2 14 3 4Z" />
    ),
    shield: (
      <>
        <path d="m12 2 8 3v6c0 5-4 8-8 11-4-3-8-6-8-11V5Z" />
        <path d="m8 11 3 3 5-6" />
      </>
    ),
    bowl: <path d="M3 13h18l-2 7H5Z M5 9h14 M8 5v1 M12 3v3 M16 5v1" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
    home: <path d="m3 11 9-8 9 8 M5 10v11h14V10 M9 21v-7h6v7" />,
    camera: (
      <>
        <rect x="3" y="6" width="18" height="14" rx="3" />
        <circle cx="12" cy="13" r="3" />
        <path d="m8 6 2-3h4l2 3" />
      </>
    ),
    clean: (
      <path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z M20 2v4 M18 4h4" />
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
  };
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name] || paths.paw}
    </svg>
  );
}
function WhatsAppButton({
  children = "Book on WhatsApp",
  light = false,
}: {
  children?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <a
      className={`button ${light ? "button-light" : "button-primary"}`}
      href={whatsapp}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon name="chat" />
      {children}
    </a>
  );
}
// PLACEHOLDER IMAGES: All Unsplash photos are replaceable demo photography, not
// photos of this business, its guests, staff, or premises. Replace with owner-approved Instagram assets.
const photos = {
  hero: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1200&q=85",
  about:
    "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=80",
  beagle:
    "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=650&q=80",
  friend:
    "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=650&q=80",
  play: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=80",
};
const services = [
  [
    "clock",
    "Care around the clock",
    "24-hour boarding with round-the-clock supervision, so they’re cared for while you’re away.",
  ],
  [
    "bowl",
    "Meals made for them",
    "Two nutritious meals a day, with planned and tailored diet meals.",
  ],
  [
    "paw",
    "Three walks, every day",
    "A daily rhythm of fresh air, sniffing adventures and happy little steps.",
  ],
  [
    "sun",
    "Room to play",
    "A dedicated play area and daily agility sessions to keep tails moving.",
  ],
  [
    "home",
    "Their own cosy corner",
    "Spacious, cosy kennels and private enclosures for dogs who prefer solitude.",
  ],
  [
    "camera",
    "Connected, even apart",
    "24-hour camera surveillance and regular updates for pet parents.",
  ],
  [
    "clean",
    "Clean spaces, happy stays",
    "A safe, clean and hygienic environment for a comfortable stay.",
  ],
  [
    "heart",
    "A little extra love",
    "Caring, attentive staff — and birthday celebrations for pets staying on their special day.",
  ],
];
const faqs = [
  [
    "Where are you located?",
    `You’ll find us at ${address}. We’re in Sector 15, near the CBD business district.`,
  ],
  [
    "How do I book a stay?",
    "WhatsApp +91 89762 84873 or DM @thewaggingtail.petboarding on Instagram to check availability. You can also call us on +91 89762 84873 or +91 73877 69400.",
  ],
  [
    "What is included in boarding?",
    "A 24-hour stay includes round-the-clock supervision, two nutritious meals with planned or tailored diets, three walks, daily play and agility sessions, cosy kennels or private enclosures, camera surveillance and regular updates.",
  ],
  [
    "What are the charges?",
    "Boarding is ₹900 for small breeds, ₹950 for medium / large breeds and ₹1,000 for extra-large breeds, per 24 hours. Daycare is ₹650 per day, from 9 AM to 6 PM.",
  ],
  [
    "Do you offer daycare?",
    "Yes! Dog daycare is available from 9 AM to 6 PM at ₹650 per day. WhatsApp us to check availability.",
  ],
  [
    "Are only vaccinated dogs accepted?",
    "Yes, we accept vaccinated dogs only. Please WhatsApp us to confirm vaccination documentation requirements.",
  ],
  [
    "What should I bring, and what are your check-in and cancellation policies?",
    "Please WhatsApp us to confirm what to bring, check-in times and the cancellation policy.",
  ],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="topbar">
        A little holiday for them. A little peace of mind for you.{" "}
        <Icon name="heart" />
      </div>
      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#home" aria-label="The Wagging Tail home">
            <span className="brand-badge">
              <Icon name="paw" />
            </span>
            <span>
              <strong>
                The Wagging Tail<span className="brand-dot">.</span>
              </strong>
              <small>Premium Pet Boarding by Pepper</small>
            </span>
          </a>
          <nav
            className={menuOpen ? "nav is-open" : "nav"}
            aria-label="Main navigation"
          >
            {["Home", "About", "Services", "Pricing", "Gallery", "Contact"].map(
              (item) => (
                <a
                  href={`#${item.toLowerCase()}`}
                  key={item}
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ),
            )}
          </nav>
          <div className="header-cta">
            <WhatsAppButton />
          </div>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            <span />
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </header>
      <main id="main">
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="location-tag">
              <Icon name="pin" /> A happy little haven in CBD Belapur
            </div>
            <h1>
              You go away,
              <br />
              we keep their
              <br />
              <span>
                tails wagging<span className="headline-dot">.</span>
              </span>
            </h1>
            <p>
              A home-away-from-home staycation, filled with care, cuddles and
              plenty of play. So you can enjoy your time away, knowing they’re
              family here.
            </p>
            <div className="hero-actions">
              <WhatsAppButton />
              <a className="call-link" href="tel:+918976284873">
                <Icon name="phone" />
                <span>
                  Let’s have a chat<small>+91 89762 84873</small>
                </span>
              </a>
            </div>
            <div className="hero-note">
              <Icon name="heart" /> For their happy days. And your peace of
              mind.
            </div>
          </div>
          <div className="hero-visual">
            {/* PLACEHOLDER: Replace hero with an owner-approved happy dog photograph. */}
            <div className="hero-photo">
              <Image
                src={photos.hero}
                alt="A happy golden retriever enjoying the outdoors — demo photograph"
                fill
                unoptimized
                preload
                sizes="(max-width: 800px) 100vw, 50vw"
              />
            </div>
            <span className="hero-paw">
              <Icon name="paw" />
            </span>
          </div>
        </section>
        <section
          className="trust-strip"
          aria-label="Our everyday care promises"
        >
          <div className="container trust-items">
            {[
              ["shield", "24-hour supervision"],
              ["bowl", "2 meals a day"],
              ["paw", "3 walks a day"],
              ["heart", "Vaccinated dogs only"],
            ].map(([icon, text]) => (
              <div key={text}>
                <Icon name={icon} />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </section>
        <section className="section container about" id="about">
          <div className="about-visual">
            {/* PLACEHOLDER: Replace with an approved photograph of the business or its dogs. */}
            <div className="about-photo">
              <Image
                src={photos.about}
                alt="A cheerful dog outdoors by the coast — demo photograph"
                fill
                unoptimized
                sizes="(max-width: 800px) 100vw, 45vw"
              />
            </div>
            <div className="about-label">
              <Icon name="paw" />
              <span>
                Happy pets.
                <br />
                <strong>Happy parents.</strong>
              </span>
            </div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">
              A little place. A whole lot of heart.
            </span>
            <h2>
              More than a stay.
              <br />
              <span>A second home.</span>
            </h2>
            <p>
              We know they’re more than a pet. They’re your family, your travel
              buddy, your favourite hello at the end of the day.
            </p>
            <p>
              Founded by <strong>Indrajeet Shinde</strong>, The Wagging Tail is
              a home away from home in Sector 15, CBD Belapur, near the CBD
              business district. Whether you’re away on vacation or business,
              your dog gets their own little staycation.
            </p>
            <p className="about-emphasis">
              Here, your pet isn’t just a guest.
              <br />
              They’re family.
            </p>
            <a
              className="text-link"
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              Let’s talk about your furry friend <Icon name="chat" />
            </a>
          </div>
        </section>
        <section className="services-section" id="services">
          <div className="container section">
            <div className="section-heading">
              <h2>
                Little details.
                <br />
                <span>A happier stay.</span>
              </h2>
              <p>
                Good food, fresh air, their own cosy space.
                <br />
                Everything that makes a day feel like home.
              </p>
            </div>
            <div className="services-grid">
              {services.map(([icon, title, text]) => (
                <article className="service" key={title}>
                  <Icon name={icon} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="vaccinated-note">
              <Icon name="shield" /> A happy pack starts with a safe pack. We
              welcome vaccinated dogs only.
            </div>
          </div>
        </section>
        <section className="section container pricing" id="pricing">
          <div className="center-heading">
            <span className="eyebrow">Their staycation, simply priced</span>
            <h2>
              Big love. <span>Clear prices.</span>
            </h2>
            <p>Care, comfort and a whole lot of tail wags, included.</p>
          </div>
          <div className="pricing-grid">
            <div className="boarding-prices">
              <div className="price-title">
                <Icon name="home" />
                <div>
                  <h3>A home for the night</h3>
                  <p>Dog boarding · per 24 hours</p>
                </div>
                <span className="small-tag">All the everyday care</span>
              </div>
              <div className="price-row">
                <span>Small breed</span>
                <strong>
                  ₹900<small> / 24 hrs</small>
                </strong>
              </div>
              <div className="price-row">
                <span>Medium / large breed</span>
                <strong>
                  ₹950<small> / 24 hrs</small>
                </strong>
              </div>
              <div className="price-row">
                <span>Extra-large breed</span>
                <strong>
                  ₹1,000<small> / 24 hrs</small>
                </strong>
              </div>
              <p className="included-note">
                <Icon name="check" /> Meals, walks, play, supervision & regular
                updates
              </p>
            </div>
            <div className="daycare-price">
              <span className="daycare-icon">
                <Icon name="sun" />
              </span>
              <h3>A day of happy company</h3>
              <p>Dog daycare · 9 AM – 6 PM</p>
              <div className="daycare-amount">
                ₹650<small> / day</small>
              </div>
              <WhatsAppButton>Enquire about daycare</WhatsAppButton>
            </div>
          </div>
          <p className="pricing-note">
            <Icon name="chat" /> DM or WhatsApp to check availability. We’ll
            help you plan their stay.
          </p>
        </section>
        <section className="journey-section">
          <div className="container section">
            <div className="center-heading">
              <h2>
                Your trip. <span>Their little adventure.</span>
              </h2>
              <p>A few simple steps to a stay full of wagging tails.</p>
            </div>
            <ol className="journey">
              {[
                [
                  "Say hello",
                  "Enquire on WhatsApp and tell us about your dog.",
                ],
                [
                  "Plan their stay",
                  "Check availability together for the dates you need.",
                ],
                [
                  "Drop them off",
                  "Bring your furry friend to their home away from home.",
                ],
                [
                  "Let the fun begin",
                  "Meals, walks, play and regular updates for you.",
                ],
                ["Happy reunion", "Pick up your happy pet. Cue the tail wags!"],
              ].map(([title, text], i) => (
                <li key={title}>
                  <span className="step-number">{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="section container gallery" id="gallery">
          <div className="section-heading">
            <div>
              <h2>
                A glimpse of <span>the good life.</span>
              </h2>
              <p>
                Little moments. Big personalities. All the joy of being a dog.
              </p>
            </div>
            <a
              className="text-link"
              href={instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="instagram" /> Find us on Instagram
            </a>
          </div>
          <div className="gallery-grid">
            {[
              [
                photos.play,
                "Two dogs running together along a woodland trail — demo photograph",
              ],
              [
                photos.beagle,
                "A curious beagle with soft floppy ears — demo photograph",
              ],
              [
                photos.friend,
                "A dog enjoying a peaceful moment outside — demo photograph",
              ],
            ].map(([src, alt], i) => (
              <div className={`gallery-photo gallery-photo-${i}`} key={src}>
                {/* PLACEHOLDER: Swap each gallery image with owner-approved Instagram photography. */}
                <Image
                  src={src}
                  alt={alt}
                  fill
                  unoptimized
                  sizes="(max-width: 600px) 85vw, (max-width: 800px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
          <p className="gallery-disclaimer">
            A little inspiration for this demo. Photography is illustrative; see
            our Instagram for real moments at The Wagging Tail.
          </p>
        </section>
        <section className="section container faq">
          <div className="faq-intro">
            <span className="eyebrow">For the thoughtful pet parent</span>
            <h2>
              A few things
              <br />
              <span>you might wonder.</span>
            </h2>
            <p>
              Leaving them comes with questions.
              <br />
              We’re always happy to chat.
            </p>
            <a
              className="text-link"
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="chat" /> Ask us on WhatsApp
            </a>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div className="contact-copy">
              <Icon name="paw" className="contact-paw" />
              <h2>
                Their next happy place
                <br />
                is just a hello away.
              </h2>
              <p>
                Going on vacation or travelling for business?
                <br />
                Let’s plan a little staycation for your best friend.
              </p>
              <WhatsAppButton light>Let’s chat on WhatsApp</WhatsAppButton>
            </div>
            <div className="contact-details">
              <h3>Come say hello.</h3>
              <div className="contact-line">
                <Icon name="pin" />
                <div>
                  <strong>CBD Belapur, Navi Mumbai</strong>
                  <address>{address}</address>
                  <a href={maps} target="_blank" rel="noopener noreferrer">
                    Find us on Google Maps
                  </a>
                </div>
              </div>
              <div className="contact-line">
                <Icon name="phone" />
                <div>
                  <a href="tel:+918976284873">+91 89762 84873</a>
                  <a href="tel:+917387769400">+91 73877 69400</a>
                </div>
              </div>
              <div className="contact-line">
                <Icon name="instagram" />
                <a href={instagram} target="_blank" rel="noopener noreferrer">
                  @thewaggingtail.petboarding
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-inner">
          <a className="brand footer-brand" href="#home">
            <span className="brand-badge">
              <Icon name="paw" />
            </span>
            <span>
              <strong>The Wagging Tail.</strong>
              <small>Premium Pet Boarding by Pepper</small>
            </span>
          </a>
          <p>Made for happy pets. And happy parents.</p>
          <span>© 2026 The Wagging Tail</span>
        </div>
      </footer>
      <a
        href={whatsapp}
        className="floating-whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <Icon name="chat" />
        <span>Let’s chat</span>
      </a>
    </>
  );
}
