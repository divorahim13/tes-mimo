import { siteConfig } from "@/config/site";

const stats = [
  { value: "2,500+", label: "Bisnis Aktif" },
  { value: "4.9/5", label: "Rating Pengguna" },
  { value: "98%", label: "Tingkat Kepuasan" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-light to-white pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-20 right-1/4 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            Sudah dipercaya 2,500+ bisnis di Indonesia
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-dark sm:text-5xl lg:text-6xl text-balance">
            Kelola Bisnis{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Lebih Mudah
            </span>
            , Raih Omzet{" "}
            <span className="bg-gradient-to-r from-accent to-orange-500 bg-clip-text text-transparent">
              3x Lipat
            </span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl text-balance">
            {siteConfig.description}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={siteConfig.brand.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
              {siteConfig.brand.cta}
            </a>
            <a
              href="#solusi"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-8 py-4 text-base font-semibold text-dark shadow-sm transition-all hover:bg-gray-50 hover:shadow-md active:scale-[0.98]"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
              </svg>
              {siteConfig.brand.ctaSecondary}
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-dark sm:text-3xl">{stat.value}</div>
              <div className="mt-1 text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-muted">
          <span className="text-xs uppercase tracking-wider text-muted/60">Didukung oleh:</span>
          {["Bank Mandiri", "Telkomsel", "GoTo", "BCA"].map((partner) => (
            <span key={partner} className="font-medium text-dark/40 text-base">
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
