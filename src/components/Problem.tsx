const problems = [
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
    title: "Waktu Terbuang untuk administrasi",
    description:
      "Banyak UMKM menghabiskan 3-4 jam sehari hanya untuk mengurus stok, catatan penjualan, dan laporan keuangan secara manual.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
    title: "Sulit Melihat Perkembangan Bisnis",
    description:
      "Tanpa data yang jelas, sulit untuk tahu produk mana yang laris, kapan harus restok, dan bagaimana tren penjualan Anda.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
    title: "Kehilangan Pelanggan Setia",
    description:
      "Tanpa sistem CRM, pelanggan lupa dengan bisnis Anda karena tidak ada promosi tepat waktu dan layanan yang personal.",
  },
  {
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
      </svg>
    ),
    title: "Pendapatan Tidak Stabil",
    description:
      "Tanpa strategi yang tepat, omzet naik turun tanpa kejelasan. Bisnis berjalan di tempat dan sulit berkembang ke level berikutnya.",
  },
];

export default function Problem() {
  return (
    <section id="masalah" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-red-50 px-4 py-1.5 text-sm font-semibold text-red-600 mb-4">
            Masalah Anda
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-dark sm:text-4xl text-balance">
            Masihkah Anda Mengalami{" "}
            <span className="text-red-500">Masalah Ini</span>?
          </h2>
          <p className="mt-4 text-lg text-muted text-balance">
            Sebagian besar pelaku UMKM di Indonesia menghadapi kendala yang sama setiap hari. Anda tidak sendirian.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 max-w-5xl mx-auto">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="group relative rounded-2xl border border-red-100 bg-red-50/30 p-6 transition-all hover:border-red-200 hover:bg-red-50/50 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-red-600 group-hover:bg-red-200 transition-colors">
                  {problem.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-dark">{problem.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {problem.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
