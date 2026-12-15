"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MessageCircle, MoveHorizontal } from "lucide-react";
import { site } from "@/lib/site";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(51);

  return (
    <div className="comparison" style={{ "--split": `${position}%` } as React.CSSProperties}>
      <Image className="comparison-image" src="/images/car-after.png" alt="A freshly washed charcoal SUV at a roadside wash bay" fill sizes="(max-width: 768px) 100vw, 70vw" />
      <div className="comparison-before">
        <Image className="comparison-image" src="/images/car-before.png" alt="The same charcoal SUV before washing, with dust across the bodywork" fill sizes="(max-width: 768px) 100vw, 70vw" />
      </div>
      <span className="comparison-label comparison-label-before">Before</span>
      <span className="comparison-label comparison-label-after">After</span>
      <div className="comparison-handle" aria-hidden="true"><MoveHorizontal size={20} /></div>
      <label className="sr-only" htmlFor="comparison-slider">Reveal the clean car by moving the before and after slider</label>
      <input id="comparison-slider" className="comparison-range" type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} aria-valuetext={`${position}% before image visible`} />
    </div>
  );
}

export function BookingForm() {
  const [name, setName] = useState("");
  const [car, setCar] = useState("");
  const [service, setService] = useState("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");

  function book(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = [
      `Hello ${site.name}, I would like to book a wash.`,
      `Name: ${name}`,
      `Car type: ${car}`,
      `Service: ${service}`,
      `Preferred day: ${day}`,
      `Preferred time: ${time}`,
    ].join("\n");
    window.open(`${site.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="booking-form" onSubmit={book}>
      <label>Your name<input required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="What should we call you?" /></label>
      <label>Car type<input required value={car} onChange={(event) => setCar(event.target.value)} placeholder="For example, Toyota Corolla" /></label>
      <label>Service<select required value={service} onChange={(event) => setService(event.target.value)}><option value="" disabled>Choose a wash</option><option>Exterior wash</option><option>Interior cleaning</option><option>Full wash & vacuum</option><option>Engine wash</option><option>Polishing & waxing</option></select></label>
      <label>Preferred day<input required type="date" value={day} onChange={(event) => setDay(event.target.value)} /></label>
      <label>Preferred time<input required type="time" value={time} onChange={(event) => setTime(event.target.value)} /></label>
      <button className="button button-yellow booking-submit" type="submit">Send booking on WhatsApp <ArrowUpRight size={18} /></button>
      <p className="form-note">We&apos;ll confirm your booking and the price on WhatsApp.</p>
    </form>
  );
}

export function FloatingWhatsApp() {
  return <a className="floating-whatsapp" href={site.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Dilla's Wash on WhatsApp"><MessageCircle size={21} /><span>Chat with us</span></a>;
}
