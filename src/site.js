// Site-wide settings. Change contact details here — they are used on every page.
export const site = {
  url: 'https://ukrainespa.ae',
  name: 'European Spa & Massage Dubai | Relaxation & Oil Massages',
  brand: 'Elixir SPA',
  legalName: 'Ukraine SPA',
  description:
    'Discover tranquility at our European spa in Dubai. As a premier European massage center, we offer exquisite relaxation massage and oil massage services.',
  phone: '+971522604981',
  phoneDisplay: '+971 52 260 4981',
  phone2: '+971526558013',
  phone2Display: '+971 52 655 8013',
  landline: '+97144373300',
  landlineDisplay: '+971 4 437 3300',
  contactPagePhone: '+971585167394',
  contactPagePhoneDisplay: '+971 58 516 7394',
  whatsapp: '971522604981',
  telegram: 'https://t.me/Elixirspadubai',
  facebook: 'https://www.facebook.com/ukrainespadubai',
  instagram: 'https://www.instagram.com/ukrainespadubai',
  email: 'info@ukrainespa.ae',
  address: 'Hilton Dubai Al Habtoor City Sheikh Zayed Road, Business Bay, Dubai, UAE',
  mapLink: 'https://maps.app.goo.gl/hX3ws1T6NtbyTij77',
  hours: '10:00 AM - 03:00 AM',
  uploads: '/wp-content/uploads/2025/08/',
  logo: '/wp-content/uploads/2025/08/elixirspa_logo_600.png',
  logoWeb: '/wp-content/uploads/2025/08/elixirspa_logo_360.webp',
  ogImage: '/wp-content/uploads/2025/08/elixirspa_logo_bg.png',
};

export const waLink = (text = 'Hello, I would like to make an Appointment') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const img = (file) => site.uploads + file;

// WordPress generated square crops for service photos: name-370x370.webp etc.
export const imgSize = (file, size) => site.uploads + file.replace(/\.webp$/, `-${size}x${size}.webp`);
