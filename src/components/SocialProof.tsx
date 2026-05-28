const testimonials = [
  {
    name: "Siti Rahayu",
    role: "Pemilik Toko Fashion Muslim",
    content:
      "Sejak pakai SolusiBisnis, saya tidak lagi pusing menghitung stok dan laporan keuangan. Waktu yang tadinya habis untuk administrasi kini bisa saya pakai untuk mengurus pelanggan. Omzet naik 40% dalam 3 bulan!",
    avatar: "SR",
    rating: 5,
  },
  {
    name: "Budi Santoso",
    role: "Owner Warung Kopi Premium",
    content:
      "Fitur CRM-nya luar biasa. Saya bisa kirim promosi ke pelanggan yang sudah lama tidak datang. Repeat order naik drastis. Investasi terbaik untuk bisnis F&B.",
    avatar: "BS",
    rating: 5,
  },
  {
    name: "Rina Wijaya",
    role: "Founder Skincare Lokal",
    content:
      "Dashboard analitiknya membantu saya tahu produk mana yang paling laris dan kapan waktu terbaik untuk restok. Tidak ada lagi tebakan dalam mengambil keputusan bisnis.",
    avatar: "RW",
    rating: 5,
  },
];

const partners = [
  "Tokopedia",
  "Shopee",
  "GoPay",
  "OVO",
  "DANA",
  "Midtrans",
];

export default function SocialProof() {
  return (
    <section className="py-20 sm:py-28 bg-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent mb-4">
            Testimoni
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-dark sm:text-4xl text-balance">
            Dipercaya oleh Ribuan{" "}
            <span className="text-accent">Pelaku Bisnis</span>
          </h2>
          <p className="mt-4 text-lg text-muted text-balance">
            Lihat apa kata mereka yang sudah merasakan perubahan setelah menggunakan SolusiBisnis.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative rounded-2xl border border-border bg-white p-6 shadow-sm transition-all hover:shadow-lg"
            >
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="h-5 w-5 text-accent"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-dark/80">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-dark">{testimonial.name}</div>
                  <div className="text-xs text-muted">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <p className="text-center text-xs uppercase tracking-wider text-muted/60 mb-6">
            Terintegrasi dengan platform populer
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {partners.map((partner) => (
              <span
                key={partner}
                className="text-base font-semibold text-dark/30 hover:text-dark/60 transition-colors"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
