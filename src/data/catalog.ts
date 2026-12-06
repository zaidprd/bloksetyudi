const matrixFloor = { name: 'Floor-standing', image: '/img/matrix-floor-standing-simetri.png', alt: 'Kabinet Matrix floor-standing Simetri' };
const matrixWall = { name: 'Wall-mounted', image: '/img/matrix-wall-mounted.webp', alt: 'Kabinet Matrix wall-mounted Simetri' };

export const matrixImages = [matrixFloor, matrixWall];

export const products = [
  { id: 'lvmdp', name: 'Panel LVMDP', photo: matrixFloor, text: 'Distribusi utama tegangan rendah.' },
  { id: 'distribusi', name: 'Panel Distribusi', photo: matrixWall, text: 'Distribusi dan proteksi untuk beban dan subpanel.' },
  { id: 'genset-pkg', name: 'Panel Genset PKG', photo: matrixFloor, text: 'Kendali dan sinkronisasi genset.' },
  { id: 'kapasitor-bank', name: 'Kapasitor Bank', photo: matrixFloor, text: 'Kompensasi daya reaktif dan perbaikan faktor daya.' },
];

export const bloksetImage = '/img/blokset-konstruksi.webp';
export const schneiderLink = 'https://www.se.com/id/id/product-range/820-blokset/';

export function whatsapp(product?: string) {
  const topic = product ? `panel ${product.replace(/^Panel /, '')}` : 'kebutuhan panel listrik';
  return `https://wa.me/6281213351911?text=${encodeURIComponent(`Halo Pak Yudhi, saya ingin konsultasi tentang ${topic} untuk proyek saya.`)}`;
}

export const bloksetTypes = [
  { code: 'D', name: 'Distribusi daya', original: 'Power distribution', text: 'Menerima dan membagi daya melalui incoming dan feeder menuju panel atau beban berikutnya.' },
  { code: 'Dc', name: 'Kapasitor bank', original: 'Capacitor bank', text: 'Menempatkan rangkaian kapasitor untuk kompensasi daya reaktif dalam instalasi tegangan rendah.' },
  { code: 'Mf', name: 'Kendali motor tetap', original: 'Fixed MCC', text: 'Mengelompokkan rangkaian kendali motor dalam unit yang terpasang tetap di kabinet.' },
  { code: 'Mw', name: 'Kendali motor tarik', original: 'Withdrawable MCC', text: 'Menggunakan unit kendali motor yang dapat ditarik dari kompartemennya untuk kebutuhan pemeliharaan.' },
  { code: 'Ms', name: 'Kendali kecepatan motor', original: 'Variable speed MCC', text: 'Mengakomodasi penggerak kecepatan variabel untuk aplikasi yang memerlukan pengaturan putaran motor.' },
];
export const typeImage = (code: string) => code.toLowerCase() === 'd' ? '/img/blokset-d-simetri.webp' : `/img/blokset-${code.toLowerCase()}.webp`;
