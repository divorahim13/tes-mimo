import { siteConfig } from "@/config/site";

const plans = [
  {
    name: "Starter",
    price: "Gratis",
    period: "selamanya",
    description: "Cocok untuk bisnis yang baru memulai",
    features: [
      "1 toko online",
      "50 produk",
      "Laporan penjualan dasar",
      "200 data pelanggan",
      "WhatsApp integration",
    ],
    cta: "Mulai Gratis",
    popular: false,
    link: siteConfig.brand.whatsapp,
  },
  {
    name: "Pro",
    price: "Rp 99.000",
    period: "/bulan",
    description: "Untuk bisnis yang ingin berkembang pesat",
    features: [
      "5 toko online",
      "Unlimited produk",
      "Analitik lanjutan",
      "Unlimited pelanggan",
      "CRM & promosi otomatis",
      "Multi-channel selling",
      "Laporan keuangan lengkap",
      "Prioritas support",
    ],
    cta: "Pilih Paket Pro",
    popular: true,
    link: siteConfig.brand.whatsapp,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Solusi lengkap untuk bisnis skala besar",
    features: [
      "Unlimited toko",
      "Custom integrasi",
      "Dedicated account manager",
      "API access",
      "White label option",
      "SLA 99.9%",
    ],
    cta: "Hubungi Sales",
    popular: false,
    link: siteConfig.brand.whatsapp,
  },
];

export default function Pricing() {
  return (
    <section id="harga" className="py-20 sm:py-28 bg-light">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-secondary/10 px-4 py-1.5 text-sm font-semibold text-secondary mb-4">
            Harga
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-dark sm:text-4xl text-balance">
            Investasi Kecil untuk{" "}
            <span className="text-secondary">Hasil Besar</span>
          </h2>
          <p className="mt-4 text-lg text-muted text-balance">
            Mulai gratis, upgrade saat bisnis Anda berkembang. Tanpa biaya tersembunyi.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3 max-w-5xl mx-auto items-start">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl border bg-white p-8 shadow-sm transition-all hover:shadow-lg ${
                plan.popular
                  ? "border-primary shadow-lg shadow-primary/10 ring-2 ring-primary scale-[1.02]"
                  : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-white uppercase tracking-wider">
                  Paling Populer
                </div>
              )}

              <div>
                <h3 className="text-lg font-semibold text-dark">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted">{plan.description}</p>
              </div>

              <div className="mt-6">
                <span className="text-4xl font-extrabold text-dark">{plan.price}</span>
                {plan.period && (
                  <span className="text-sm text-muted ml-1">{plan.period}</span>
                )}
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        plan.popular ? "text-primary" : "text-secondary"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.5 12.75l6 6 9-13.5"
                      />
                    </svg>
                    <span className="text-sm text-dark/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <a
                  href={plan.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full rounded-full py-3 text-center text-sm font-semibold transition-all active:scale-[0.98] ${
                    plan.popular
                      ? "bg-primary text-white shadow-lg shadow-primary/25 hover:bg-primary-dark hover:shadow-xl"
                      : "border border-border bg-white text-dark hover:bg-gray-50 hover:shadow-md"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Butuh solusi khusus?{" "}
          <a
            href={siteConfig.brand.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            Hubungi kami
          </a>{" "}
          untuk konsultasi gratis.
        </p>
      </div>
    </section>
  );
}
