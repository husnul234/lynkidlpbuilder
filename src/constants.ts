export const apiKey = ""; // API Key disuntikkan secara otomatis

export const CATEGORIES = [
  { id: "digital",  label: "Digital / Tools / SaaS",       font: "Plus Jakarta Sans", primary: "#2563eb", accent: "#3b82f6" },
  { id: "edukasi",  label: "Edukasi / Coaching / Kursus",   font: "Lora",              primary: "#7c3aed", accent: "#8b5cf6" },
  { id: "health",   label: "Kesehatan / Wellness",          font: "Playfair Display",  primary: "#059669", accent: "#10b981" },
  { id: "creative", label: "Kreatif / Fashion / Lifestyle",  font: "Space Grotesk",     primary: "#f43f5e", accent: "#fb7185" },
  { id: "bisnis",   label: "Bisnis / B2B / Profesional",     font: "Inter",             primary: "#1e293b", accent: "#475569" },
];

export const QUICK_COLORS = [
  { name: "Emerald", primary: "#059669", accent: "#10b981" },
  { name: "Ocean",   primary: "#2563eb", accent: "#3b82f6" },
  { name: "Violet",  primary: "#7c3aed", accent: "#8b5cf6" },
  { name: "Coral",   primary: "#f43f5e", accent: "#fb7185" },
  { name: "Sunset",  primary: "#ea580c", accent: "#f97316" },
  { name: "Slate",   primary: "#1e293b", accent: "#475569" },
];

export const FIELD_LABELS: Record<string, string> = {
  headline: 'Judul Utama', subheadline: 'Sub Judul', badge: 'Teks Lencana (Badge)',
  title: 'Judul Blok', text: 'Konten Teks', intro: 'Teks Pengantar', desc: 'Deskripsi',
  price: 'Harga', urgency: 'Teks Urgensi / Promo', cta: 'Teks Tombol (CTA)',
  url: 'Link Target (URL)', ytId: 'YouTube Video ID (11 Karakter)',
  left: 'Teks Kolom Kiri', right: 'Teks Kolom Kanan',
  normal: 'Harga Normal (Coret)', promo: 'Harga Promo',
  name: 'Nama Reviewer', role: 'Peran / Profesi', quote: 'Isi Testimoni',
  email: 'Email Tujuan', html: 'Custom HTML', emoji: 'Emoji / Icon',
  q: 'Pertanyaan', a: 'Jawaban'
};
