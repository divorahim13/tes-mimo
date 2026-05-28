"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Apakah SolusiBisnis bisa digunakan untuk bisnis kecil?",
    answer:
      "Tentu! SolusiBisnis dirancang khusus untuk UMKM dari semua skala. Bahkan paket Gratis sudah cukup untuk bisnis yang baru mulai. Anda bisa upgrade kapan saja seiring pertumbuhan bisnis.",
  },
  {
    question: "Berapa biaya bulanan SolusiBisnis?",
    answer:
      "Kami menyediakan paket Gratis selamanya untuk memulai. Paket Pro hanya Rp 99.000/bulan dengan fitur lengkap. Tidak ada biaya tersembunyi dan Anda bisa batalkan kapan saja.",
  },
  {
    question: "Apakah saya perlu keahlian teknis untuk menggunakannya?",
    answer:
      "Tidak sama sekali. SolusiBisnis dirancang dengan antarmuka yang intuitif dan mudah dipahami. Tim support kami juga siap membantu setup dan memberikan panduan penggunaan.",
  },
  {
    question: "Bisakah terhubung dengan toko online saya?",
    answer:
      "Ya! SolusiBisnis terintegrasi dengan Tokopedia, Shopee, WhatsApp Business, dan Instagram Shopping. Semua penjualan dari berbagai channel terhubung dalam satu dashboard.",
  },
  {
    question: "Apakah data bisnis saya aman?",
    answer:
      "Keamanan data adalah prioritas kami. Semua data dienkripsi menggunakan teknologi enkripsi 256-bit, tersimpan di cloud enterprise-grade, dan di-backup otomatis setiap hari.",
  },
  {
    question: "Bagaimana cara memulai?",
    answer:
      "Cukup klik tombol Mulai Gratis, isi data singkat Anda, dan akun langsung aktif. Anda bisa langsung mulai menambahkan produk dan mengelola bisnis dalam hitungan menit.",
  },
  {
    question: "Apakah ada masa uji coba?",
    answer:
      "Paket Pro kami memiliki masa uji coba gratis selama 14 hari. Anda bisa mencoba semua fitur premium tanpa kartu kredit. Jika cocok, tinggal lanjutkan ke paket berbayar.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary mb-4">
            FAQ
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-dark sm:text-4xl text-balance">
            Pertanyaan yang{" "}
            <span className="text-primary">Sering Ditanyakan</span>
          </h2>
          <p className="mt-4 text-lg text-muted text-balance">
            Belum menemukan jawaban? Hubungi kami dan tim kami dengan senang hati akan membantu.
          </p>
        </div>

        <div className="mt-16 max-w-3xl mx-auto divide-y divide-border rounded-2xl border border-border bg-white">
          {faqs.map((faq, index) => (
            <div key={index}>
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-gray-50"
                aria-expanded={openIndex === index}
              >
                <span className="text-sm font-semibold text-dark pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m19.5 8.25-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-sm leading-relaxed text-muted">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
