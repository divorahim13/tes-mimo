const steps = [
  {
    step: "01",
    title: "Daftar Akun Gratis",
    description:
      "Klik tombol Mulai Gratis, isi data singkat Anda, dan akun bisnis langsung aktif. Tidak perlu kartu kredit.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    ),
  },
  {
    step: "02",
    title: "Atur Bisnis Anda",
    description:
      "Tambahkan produk, atur harga, dan hubungkan toko online Anda. Tim kami siap membantu setup dalam 10 menit.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
      </svg>
    ),
  },
  {
    step: "03",
    title: "Pantau & Kembangkan",
    description:
      "Gunakan dashboard analitik untuk memantau penjualan, kelola pelanggan, dan kembangkan strategi bisnis Anda.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-4">
            Cara Kerja
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-dark sm:text-4xl text-balance">
            Mulai dalam 3 Langkah{" "}
            <span className="text-primary">Sederhana</span>
          </h2>
          <p className="mt-4 text-lg text-muted text-balance">
            Tidak perlu waktu lama untuk memulai. Dalam hitungan menit, bisnis Anda sudah siap digital.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/25">
                {step.icon}
              </div>
              <div className="mt-4 text-xs font-bold uppercase tracking-widest text-primary">
                Langkah {step.step}
              </div>
              <h3 className="mt-2 text-xl font-bold text-dark">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted max-w-xs mx-auto">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+3rem)] w-[calc(100%-6rem)] h-0.5 bg-gradient-to-r from-primary/20 to-primary/40" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
