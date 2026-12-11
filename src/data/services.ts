export interface Service {
  slug: string;
  title: string;
  desc: string;
  icon: 'connect' | 'build' | 'secure' | 'satellite' | 'signal' | 'game' | 'whatsapp' | 'mail' | 'check';
  points: string[];
}

export const services: Service[] = [
  {
    slug: 'saas',
    title: 'Connect: SaaS Infrastruktur',
    desc: 'Platform otomatisasi billing, monitoring, dan isolir untuk operator RT/RW Net & ISP mikro. Kelola ratusan pelanggan dari satu dashboard.',
    icon: 'connect',
    points: [
      'Velonix: billing dan manajemen pelanggan otomatis',
      'Netsight: monitoring jaringan dan OLT real time',
      'Sync otomatis ke Mikrotik & perangkat jaringan',
      'Berjalan di cloud, akses dari mana saja',
    ],
  },
  {
    slug: 'jasa-web',
    title: 'Build: Web dan App Custom',
    desc: 'Jasa pembuatan website & digitalisasi UMKM. Dari landing page, toko online, sistem booking, hingga dashboard internal. Dibuat custom, cepat, dan terintegrasi pembayaran.',
    icon: 'build',
    points: [
      'Landing page & company profile profesional',
      'Toko online dengan pembayaran QRIS / transfer',
      'Sistem booking & order online (F&B, jasa)',
      'Dashboard internal & automasi bisnis',
    ],
  },
  {
    slug: 'keamanan',
    title: 'Secure: Audit dan Hardening',
    desc: 'Layanan audit keamanan siber dasar untuk infrastruktur jaringan dan aplikasi, ditangani langsung oleh founder.',
    icon: 'secure',
    points: [
      'Penetration test web & jaringan',
      'Hardening server & firewall MikroTik',
      'Audit kepatuhan keamanan (basic)',
      'Rekomendasi perbaikan & pendampingan',
    ],
  },
];
