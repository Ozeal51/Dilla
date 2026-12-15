export const site = {
  name: "Dilla's Wash",
  location: "Abuja, Nigeria",
  phoneDisplay: "07064948901",
  phone: "+2347064948901",
  whatsapp: "https://wa.me/2347064948901",
  email: "Sirozeal51@gmail.com",
  address: "Address coming soon",
  hours: "Opening hours coming soon",
} as const;

export const services = [
  { name: "Exterior wash", note: "A proper hand wash for the outside.", price: "Price on request", mark: "01" },
  { name: "Interior cleaning", note: "Freshen up the cabin, seats and surfaces.", price: "Price on request", mark: "02" },
  { name: "Full wash & vacuum", note: "Inside and out, with a thorough vacuum.", price: "Price on request", mark: "03" },
  { name: "Engine wash", note: "Careful cleaning for your engine bay.", price: "Price on request", mark: "04" },
  { name: "Polishing & waxing", note: "Give your paintwork a little extra shine.", price: "Price on request", mark: "05" },
] as const;

export const navigation = [
  { label: "Services", href: "#services" },
  { label: "Our wash bay", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;
