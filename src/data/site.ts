export const site = {
  name: 'Vandiza Tech',
  tagline: 'Website, produk SaaS, dan jaringan untuk UMKM dan ISP mikro',
  description:
    'Vandiza Tech membantu UMKM dan operator RT/RW Net membangun website dan aplikasi, menjalankan billing dan monitoring lewat produk SaaS sendiri, dan merapikan jaringan. Berbasis di Bekasi, melayani Jabodetabek dan remote seluruh Indonesia.',
  geo: 'Berbasis di Bekasi, melayani Jabodetabek dan remote seluruh Indonesia',
  contact: {
    wa: '6287758611756',
    email: 'support@vandiza.com',
  },
  nav: [
    { label: 'Produk', href: '/produk' },
    { label: 'Layanan', href: '/layanan' },
    { label: 'Blog', href: '/blog' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Kontak', href: '/kontak' },
  ],
};

export const waLink = (text: string) =>
  `https://wa.me/${site.contact.wa}?text=${encodeURIComponent(text)}`;
