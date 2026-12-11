// Praktijkgegevens: één plek om telefoon, adres enz. aan te passen.
export const site = {
  // Zet op false bij livegang: dan verdwijnt de voorstel-balk en mag Google indexeren.
  preview: false,
  name: 'Cocoun',
  tagline: 'Psychotherapie & coaching in Tongeren',
  owner: 'Anne-Lize Stassen',
  phone: '0473 77 87 93',
  phoneHref: 'tel:+32473778793',
  email: 'info@cocoun.be',
  street: 'Herenweg 32',
  city: '3700 Tongeren',
  vat: 'BE 0778.822.797',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Herenweg+32+3700+Tongeren',
  social: {
    instagram: 'https://www.instagram.com/cocoun_consulting/',
    linkedin: 'https://www.linkedin.com/in/annelizestassen/',
    facebook: 'https://www.facebook.com/CoCounCounseling/',
  },
  podcast: 'https://open.spotify.com/episode/0oitiIrT9JgvGNQCU7Dl5q',
  img: (p: string) => `https://cocoun.be/${p}`,
};

export const nav = [
  { href: '/over-mij/', label: 'Over mij' },
  { href: '/aanbod/', label: 'Aanbod' },
  { href: '/therapie/', label: 'Therapie' },
  { href: '/lezingen-en-workshops/', label: 'Lezingen & workshops' },
  { href: '/samenwerkingen/', label: 'Samenwerkingen' },
  { href: '/blog/', label: 'Blog' },
];
