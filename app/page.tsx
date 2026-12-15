import Image from "next/image";
import { ArrowRight, ArrowUpRight, Check, Clock3, MapPin, Phone, Sparkles } from "lucide-react";
import { BookingForm, BeforeAfterSlider, FloatingWhatsApp } from "@/components/wash-interactions";
import { navigation, services, site } from "@/lib/site";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Dilla's Wash home"><span className="brand-mark">D</span><span>Dilla&apos;s Wash</span></a>
          <nav className="nav-links" aria-label="Main navigation">{navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</nav>
          <a className="button button-yellow header-cta" href={`${site.whatsapp}?text=${encodeURIComponent("Hello Dilla's Wash, I would like to book a wash.")}`} target="_blank" rel="noreferrer">Book on WhatsApp <ArrowUpRight size={16} /></a>
        </div>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-heading">
          <Image className="hero-image" src="/images/wash-bay-hero.png" alt="A Dilla's Wash attendant hand-washing a charcoal SUV at a lively Abuja wash bay" fill priority sizes="100vw" />
          <div className="hero-content">
            <span className="eyebrow">Your Abuja wash bay</span>
            <h1 id="hero-heading">Clean car.<br /><span>Fresh day.</span></h1>
            <p className="hero-copy">Pull in dusty. Drive out smiling. We&apos;ll give your car a proper hand wash, right here in Abuja.</p>
            <div className="hero-actions">
              <a className="button button-yellow" href={`${site.whatsapp}?text=${encodeURIComponent("Hello Dilla's Wash, I would like to book a wash.")}`} target="_blank" rel="noreferrer">Book a wash <ArrowUpRight size={17} /></a>
              <a className="button button-outline" href={`tel:${site.phone}`}><Phone size={16} /> Call {site.phoneDisplay}</a>
            </div>
            <div className="hero-bottomline"><span />Good wash, good people, Abuja</div>
          </div>
        </section>

        <section className="section services" id="services" aria-labelledby="services-heading">
          <div className="container">
            <div className="services-head">
              <div><span className="eyebrow">What we do</span><h2 className="section-title" id="services-heading">Your car, sorted.</h2></div>
              <p className="section-copy">From a quick outside wash to a full inside-and-out refresh. Tell us what your motor needs.</p>
            </div>
            <div className="service-list">{services.map((service) => <article className="service-row" key={service.name}><span className="service-number">{service.mark}</span><h3 className="service-name">{service.name}</h3><p className="service-note">{service.note}</p><span className="service-price">{service.price}</span></article>)}</div>
          </div>
        </section>

        <section className="section" id="story" aria-labelledby="story-heading">
          <div className="container story-grid">
            <div className="story-copy"><span className="eyebrow">From dusty to lovely</span><h2 className="section-title" id="story-heading">See the<br />difference.</h2><p className="section-copy">That clean-car feeling, without the fuss. Slide across and see what a proper wash can do.</p><p className="story-detail"><Sparkles size={19} /> Hands-on care from people who know their way around a car.</p></div>
            <BeforeAfterSlider />
          </div>
        </section>

        <section className="section gallery" id="gallery" aria-labelledby="gallery-heading">
          <div className="container">
            <div className="gallery-heading"><div><span className="eyebrow">A day at the wash bay</span><h2 className="section-title" id="gallery-heading">Good hands. Good wash.</h2></div><a className="button button-outline" href={site.whatsapp} target="_blank" rel="noreferrer">Come say hello <ArrowUpRight size={16} /></a></div>
            <div className="gallery-grid">
              <figure className="gallery-photo"><Image src="/images/wash-bay-hero.png" alt="An attendant hand-washing a car at Dilla's Wash in Abuja" fill sizes="(max-width: 520px) 100vw, (max-width: 800px) 60vw, 55vw" /><figcaption className="gallery-caption">A proper hand wash</figcaption></figure>
              <figure className="gallery-photo"><Image src="/images/wash-detail.png" alt="Car interior being cleaned with a vacuum at an Abuja roadside wash bay" fill sizes="(max-width: 520px) 50vw, 40vw" /><figcaption className="gallery-caption">Freshen up inside</figcaption></figure>
              <figure className="gallery-photo"><Image src="/images/car-after.png" alt="A freshly washed charcoal SUV gleaming in daylight" fill sizes="(max-width: 520px) 50vw, 40vw" /><figcaption className="gallery-caption">Ready for the road</figcaption></figure>
            </div>
          </div>
        </section>

        <section className="section process" aria-labelledby="process-heading">
          <div className="container">
            <div className="process-head"><span className="eyebrow">Easy as that</span><h2 className="section-title" id="process-heading">Three steps. One clean car.</h2></div>
            <div className="process-grid">
              <article className="process-step"><span className="step-mark"><Check size={20} /></span><h3>Book your wash</h3><p>Send us a WhatsApp message. Let us know your car and what it needs.</p></article>
              <article className="process-step"><span className="step-mark"><MapPin size={20} /></span><h3>Drop by</h3><p>We&apos;ll confirm the details and share our location with you.</p></article>
              <article className="process-step"><span className="step-mark"><ArrowRight size={20} /></span><h3>Drive off clean</h3><p>Pick up your car fresh, tidy and ready for wherever you&apos;re headed.</p></article>
            </div>
          </div>
        </section>

        <section className="section booking-section" id="booking" aria-labelledby="booking-heading">
          <div className="container booking-layout">
            <div><span className="eyebrow">Let&apos;s get you sorted</span><h2 className="section-title" id="booking-heading">Book your wash.</h2><p className="section-copy">Share a few details and we&apos;ll open a WhatsApp message ready to send. We&apos;ll confirm your booking and the price with you.</p><p className="booking-aside"><Clock3 size={16} /> {site.hours}</p></div>
            <BookingForm />
          </div>
        </section>

        <section className="section" id="contact" aria-labelledby="contact-heading">
          <div className="container contact">
            <div><span className="eyebrow">Find your way to us</span><h2 className="section-title" id="contact-heading">See you<br />at the wash.</h2><p className="section-copy">Give us a call or send a WhatsApp. We&apos;ll help you find us.</p></div>
            <div className="contact-details">
              <div className="contact-item"><span className="contact-label">Call us</span><a href={`tel:${site.phone}`}>{site.phoneDisplay}</a></div>
              <div className="contact-item"><span className="contact-label">WhatsApp</span><a href={site.whatsapp} target="_blank" rel="noreferrer">Chat with us <ArrowUpRight size={14} /></a></div>
              <div className="contact-item"><span className="contact-label">Email</span><a href={`mailto:${site.email}`}>{site.email}</a></div>
              <div className="contact-item"><span className="contact-label">Location</span><p>{site.address}<br />{site.location}</p></div>
              <div className="contact-item"><span className="contact-label">Opening hours</span><p className="contact-hours">{site.hours}</p></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="#top"><span className="brand-mark">D</span><span>Dilla&apos;s Wash</span></a><span>Good wash, good people. {site.location}.</span><div className="footer-links"><a href={`tel:${site.phone}`}>Call</a><a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a><a href={`mailto:${site.email}`}>Email</a></div></div></footer>
      <FloatingWhatsApp />
    </>
  );
}
