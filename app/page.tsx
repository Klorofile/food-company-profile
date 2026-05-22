import Image from "next/image";

const navItems = ["Beranda", "Tentang Kami", "Produk", "Keunggulan", "Berita", "Kontak"];

const stats = [
  { value: "2018", label: "Tahun Berdiri", icon: "calendar" },
  { value: "100+", label: "Produk", icon: "jar" },
  { value: "50+", label: "Mitra & Partner", icon: "network" },
  { value: "100%", label: "Kepuasan Pelanggan", icon: "heart" },
];

const commitments = [
  "Bahan baku pilihan dan berkualitas",
  "Proses produksi higienis dan modern",
  "Inovasi produk mengikuti kebutuhan pasar",
  "Distribusi luas dan tepat waktu",
];

const products = [
  {
    title: "Frozen Food",
    description: "Aneka frozen food praktis dan higienis",
    image:
      "https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Snack",
    description: "Camilan lezat dengan rasa berkualitas",
    image:
      "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Minuman",
    description: "Minuman segar dengan bahan terbaik",
    image:
      "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=700&q=80",
  },
  {
    title: "Catering",
    description: "Layanan catering untuk berbagai acara",
    image:
      "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=700&q=80",
  },
];

const advantages = [
  {
    title: "Bahan Berkualitas",
    text: "Kami hanya menggunakan bahan baku terbaik.",
    icon: "leaf",
  },
  {
    title: "Proses Higienis",
    text: "Diproduksi dengan standar kebersihan tinggi.",
    icon: "flower",
  },
  {
    title: "Sertifikasi Lengkap",
    text: "Produk kami telah tersertifikasi dan terjamin aman.",
    icon: "badge",
  },
  {
    title: "Pengiriman Cepat",
    text: "Distribusi luas dengan pengiriman tepat waktu.",
    icon: "truck",
  },
];

const partners = ["Alfamart", "Indomaret", "HERO", "LOTTE Mart", "GrabFood", "gofood"];

function Icon({ name, className = "" }: { name: string; className?: string }) {
  const iconClass = `h-6 w-6 ${className}`;

  if (name === "calendar") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 3v4M17 3v4M4.5 9.5h15M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M8 13h3v3H8z" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  }

  if (name === "jar") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M9 3h6l-.8 3H9.8L9 3ZM8.5 6h7l1.7 3.5v7.7a3.8 3.8 0 0 1-3.8 3.8h-2.8a3.8 3.8 0 0 1-3.8-3.8V9.5L8.5 6Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M9.2 12.5c1.8 1.2 3.8 1.2 5.6 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "network") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="5" cy="6" r="2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="19" cy="6" r="2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="5" cy="18" r="2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="19" cy="18" r="2" stroke="currentColor" strokeWidth="1.7" />
        <path d="m7 7.5 2.7 2.2M17 7.5l-2.7 2.2M7 16.5l2.7-2.2M17 16.5l-2.7-2.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (name === "heart") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "truck") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 7h11v9H3V7ZM14 10h3.7l3.3 3.4V16h-7v-6Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="7" cy="18" r="2" stroke="currentColor" strokeWidth="1.7" />
        <circle cx="18" cy="18" r="2" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  }

  if (name === "badge") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M7 4h10v16l-5-3-5 3V4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="m9.5 11 1.6 1.6L15 8.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (name === "flower") {
    return (
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M12 3c2 2.1 2 4 0 6-2-2-2-3.9 0-6ZM12 15c2 2.1 2 3.9 0 6-2-2.1-2-3.9 0-6ZM3 12c2.1-2 4-2 6 0-2 2-3.9 2-6 0ZM15 12c2.1-2 3.9-2 6 0-2.1 2-3.9 2-6 0Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19c8.5-.2 13.2-5.5 14-14-8.5.8-13.8 5.5-14 14Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 19c3.7-4.5 7.2-7.2 12-9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function Logo() {
  return (
    <a href="#" className="inline-flex items-center gap-3 text-[#1b2114]">
      <span className="grid h-10 w-10 place-items-center rounded-full border border-[#d7c7aa] bg-white">
        <Icon name="leaf" className="h-5 w-5 text-[#2f4a18]" />
      </span>
      <span className="leading-none">
        <span className="block text-lg font-black tracking-normal">NUTRIMA</span>
        <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-[#6f735e]">
          Food Solutions
        </span>
      </span>
    </a>
  );
}

function ArrowLink({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-sm font-bold ${
        dark ? "text-white" : "text-[#2f4a18]"
      }`}
    >
      {children}
      <span aria-hidden="true">-&gt;</span>
    </span>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4efe6] text-[#171914]">
      <div className="mx-auto max-w-[1500px] bg-[#fffdf8] shadow-[0_24px_80px_rgba(31,28,20,0.10)] lg:my-4 lg:rounded-xl">
        <section className="relative isolate overflow-hidden px-5 pb-12 pt-24 sm:px-8 lg:px-16 lg:pb-20 lg:pt-28">
          <div className="absolute right-[-8rem] top-28 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#eef0e6]" />
          <div className="absolute bottom-16 right-[16%] -z-10 h-56 w-56 rounded-full bg-[#2f4a18]" />
          <div className="absolute left-[38%] top-44 -z-10 hidden h-40 w-40 rounded-full bg-[#f4efe6] lg:block" />

          <header className="fixed left-0 right-0 top-0 z-50 border-b border-[#efe6d8]/80 bg-[#fffdf8]/95 shadow-sm backdrop-blur">
            <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-16">
            <Logo />
            <nav className="hidden items-center gap-9 text-sm font-bold text-[#1f2418] lg:flex">
              {navItems.map((item, index) => (
                <a
                  key={item}
                  href={index === 0 ? "#" : `#${item.toLowerCase().replaceAll(" ", "-")}`}
                  className={index === 0 ? "border-b-2 border-[#b89d66] pb-2" : "transition hover:text-[#496326]"}
                >
                  {item}
                </a>
              ))}
            </nav>
            <a
              href="#kontak"
              className="hidden rounded-full bg-[#2f4a18] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#2f4a18]/15 transition hover:bg-[#223712] sm:inline-flex"
            >
              <ArrowLink dark>Hubungi Kami</ArrowLink>
            </a>
            <button
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-[#e3d8c6] lg:hidden"
              aria-label="Buka menu"
            >
              <span className="h-0.5 w-5 rounded-full bg-[#171914]" />
              <span className="h-0.5 w-5 rounded-full bg-[#171914]" />
              <span className="h-0.5 w-5 rounded-full bg-[#171914]" />
            </button>
            </div>
          </header>

          <div className="grid items-center gap-10 pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:pt-28">
            <div className="max-w-xl">
              <p className="inline-flex rounded-full border border-[#d7c7aa] bg-[#fdf8ee] px-4 py-2 text-xs font-bold uppercase tracking-normal text-[#a06c2b]">
                Nutrima Food Solutions
              </p>
              <h1 className="mt-7 text-5xl font-black leading-[1.02] tracking-normal text-[#121411] sm:text-6xl lg:text-7xl">
                Good Food
                <span className="block text-[#3f5c23]">for Better Life</span>
              </h1>
              <p className="mt-6 max-w-md text-base leading-8 text-[#4e5246]">
                Kami menghadirkan makanan berkualitas tinggi dengan bahan terbaik
                untuk kehidupan yang lebih baik.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#produk"
                  className="rounded-md bg-[#2f4a18] px-7 py-4 text-center text-sm font-bold text-white transition hover:bg-[#223712]"
                >
                  <ArrowLink dark>Lihat Produk</ArrowLink>
                </a>
                <a
                  href="#tentang-kami"
                  className="rounded-md border border-[#cbbda5] bg-white px-7 py-4 text-center text-sm font-bold text-[#2f4a18] transition hover:bg-[#f7f1e6]"
                >
                  Tentang Kami
                </a>
              </div>
              <a href="#tentang-kami" className="mt-10 inline-flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-[#d7c7aa] bg-white text-[#2f4a18]">
                  Play
                </span>
                <span className="text-sm font-bold">
                  Tonton Video
                  <span className="block text-xs font-medium text-[#6f735e]">
                    Tentang Kami
                  </span>
                </span>
              </a>
            </div>

            <div className="relative min-h-[360px] sm:min-h-[500px] lg:min-h-[610px]">
              <span className="absolute left-5 top-16 h-24 w-12 rotate-12 rounded-[100%_0_100%_0] bg-[#3f5c23]" />
              <span className="absolute bottom-28 left-[-1rem] h-20 w-11 rotate-[-64deg] rounded-[100%_0_100%_0] bg-[#3f5c23]" />
              <div className="absolute right-[-3rem] top-4 h-[29rem] w-[29rem] overflow-hidden rounded-full shadow-2xl shadow-[#171914]/20 sm:h-[36rem] sm:w-[36rem] lg:right-0">
                <Image
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85"
                  alt="Bowl makanan sehat dengan ayam, nasi, dan sayuran"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 620px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-8 grid overflow-hidden rounded-lg bg-white/90 shadow-[0_18px_60px_rgba(31,28,20,0.10)] backdrop-blur sm:grid-cols-2 lg:-mt-14 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-5 border-b border-[#efe6d8] p-7 sm:border-r lg:border-b-0"
              >
                <Icon name={stat.icon} className="text-[#bd8548]" />
                <div>
                  <p className="text-3xl font-black">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-[#6f735e]">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          id="tentang-kami"
          className="grid scroll-mt-24 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:px-16 lg:py-20"
        >
          <div className="grid grid-cols-2 gap-5">
            <div className="relative col-span-2 h-56 overflow-hidden rounded-lg shadow-lg shadow-[#171914]/10 sm:col-span-1 sm:h-80">
              <Image
                src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=800&q=80"
                alt="Tim produksi makanan di fasilitas modern"
                fill
                sizes="(max-width: 1024px) 50vw, 360px"
                className="object-cover"
              />
            </div>
            <div className="relative h-56 overflow-hidden rounded-lg shadow-lg shadow-[#171914]/10 sm:h-80">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80"
                alt="Gedung perusahaan makanan"
                fill
                sizes="(max-width: 1024px) 50vw, 360px"
                className="object-cover"
              />
            </div>
            <div className="relative col-span-2 h-56 overflow-hidden rounded-lg shadow-lg shadow-[#171914]/10 sm:col-span-1">
              <Image
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80"
                alt="Diskusi tim bisnis makanan"
                fill
                sizes="(max-width: 1024px) 50vw, 360px"
                className="object-cover"
              />
            </div>
            <div className="hidden items-center justify-center rounded-full border border-[#d7c7aa] bg-[#fffdf8] p-8 text-center shadow-xl shadow-[#171914]/10 sm:flex">
              <div>
                <Icon name="leaf" className="mx-auto text-[#2f4a18]" />
                <p className="mt-3 text-xs font-medium text-[#a06c2b]">
                  Komitmen kami
                </p>
                <p className="mt-1 text-lg font-black text-[#2f4a18]">
                  Kualitas Tanpa Kompromi
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold text-[#b17436]">Tentang Kami</p>
            <h2 className="mt-4 max-w-xl text-4xl font-black leading-tight tracking-normal sm:text-5xl">
              Menyediakan Makanan Berkualitas untuk Semua Kebutuhan
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-[#55594c]">
              Nutrima Food Solutions berkomitmen menghadirkan produk makanan
              berkualitas tinggi dengan standar keamanan dan kehigienisan terbaik.
            </p>
            <ul className="mt-7 space-y-4">
              {commitments.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#39402f]">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#2f4a18] text-[10px] text-white">
                    ok
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#kontak"
              className="mt-9 w-fit rounded-md bg-[#2f4a18] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#223712]"
            >
              <ArrowLink dark>Selengkapnya</ArrowLink>
            </a>
          </div>
        </section>

        <section id="produk" className="scroll-mt-24 px-5 py-12 sm:px-8 lg:px-16">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-4xl font-black tracking-normal">Produk Unggulan</h2>
              <p className="mt-3 text-sm text-[#6f735e]">
                Berbagai pilihan produk berkualitas tinggi dari kami
              </p>
            </div>
            <a href="#kontak" className="text-sm font-bold text-[#2f4a18]">
              Lihat Semua Produk -&gt;
            </a>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.title}
                className="overflow-hidden rounded-lg bg-white shadow-[0_14px_45px_rgba(31,28,20,0.08)]"
              >
                <div className="relative h-52">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width: 1024px) 50vw, 320px"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-black">{product.title}</h3>
                  <p className="mt-3 min-h-10 text-sm leading-6 text-[#55594c]">
                    {product.description}
                  </p>
                  <a href="#kontak" className="mt-5 block">
                    <ArrowLink>Selengkapnya</ArrowLink>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="keunggulan" className="scroll-mt-24 px-5 py-12 sm:px-8 lg:px-16">
          <h2 className="text-4xl font-black tracking-normal">Kenapa Memilih Kami</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((advantage) => (
              <div key={advantage.title} className="flex items-start gap-5">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#d7c7aa] text-[#2f4a18]">
                  <Icon name={advantage.icon} />
                </span>
                <div>
                  <h3 className="font-black">{advantage.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#55594c]">
                    {advantage.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="kontak" className="scroll-mt-24 px-5 py-12 sm:px-8 lg:px-16">
          <div className="relative overflow-hidden rounded-lg bg-[#152013] p-7 text-white sm:p-10 lg:p-12">
            <Image
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=85"
              alt="Produk makanan segar"
              fill
              sizes="100vw"
              className="object-cover opacity-35"
            />
            <div className="relative max-w-lg">
              <h2 className="text-3xl font-black tracking-normal">
                Tertarik dengan produk kami?
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/80">
                Hubungi kami sekarang untuk informasi lebih lanjut atau pemesanan
                produk.
              </p>
              <a
                href="mailto:halo@nutrimafood.co.id"
                className="mt-7 inline-flex rounded-md bg-[#4d6828] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#5f7b34]"
              >
                <ArrowLink dark>Hubungi Kami</ArrowLink>
              </a>
            </div>
          </div>
        </section>

        <section className="px-5 py-12 sm:px-8 lg:px-16">
          <h2 className="text-4xl font-black tracking-normal">Mitra Kami</h2>
          <p className="mt-3 text-sm text-[#6f735e]">
            Kami dipercaya oleh berbagai partner terbaik
          </p>
          <div className="mt-10 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((partner) => (
              <div
                key={partner}
                className="rounded-md border border-[#efe6d8] bg-white px-4 py-5 text-center text-xl font-black text-[#2f4a18] shadow-sm"
              >
                <span
                  className={
                    partner === "Alfamart"
                      ? "text-[#164b9b]"
                      : partner === "Indomaret"
                        ? "text-[#e23a2f]"
                        : partner === "LOTTE Mart"
                          ? "text-[#c9232d]"
                          : ""
                  }
                >
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </section>

        <footer className="border-t border-[#efe6d8] px-5 py-10 sm:px-8 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr_0.7fr]">
            <div>
              <Logo />
              <p className="mt-5 max-w-xs text-sm leading-7 text-[#6f735e]">
                Menyediakan makanan berkualitas dengan bahan terbaik untuk
                kehidupan yang lebih baik.
              </p>
            </div>
            <div>
              <h3 className="font-black">Menu</h3>
              <div className="mt-4 grid gap-2 text-sm text-[#55594c]">
                {navItems.slice(0, 5).map((item) => (
                  <a key={item} href="#" className="hover:text-[#2f4a18]">
                    {item}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-black">Produk</h3>
              <div className="mt-4 grid gap-2 text-sm text-[#55594c]">
                {products.map((product) => (
                  <a key={product.title} href="#produk" className="hover:text-[#2f4a18]">
                    {product.title}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-black">Kontak</h3>
              <div className="mt-4 grid gap-3 text-sm leading-6 text-[#55594c]">
                <a href="tel:+622112345678">+62 21 3456 7890</a>
                <a href="mailto:info@nutrima.co.id">info@nutrima.co.id</a>
                <p>Jl. Sejahtera No. 123, Jakarta, Indonesia</p>
              </div>
            </div>
            <div>
              <h3 className="font-black">Ikuti Kami</h3>
              <div className="mt-4 flex gap-3 text-sm font-black text-[#2f4a18]">
                <a href="#" aria-label="Instagram">
                  IG
                </a>
                <a href="#" aria-label="Facebook">
                  FB
                </a>
                <a href="#" aria-label="YouTube">
                  YT
                </a>
                <a href="#" aria-label="LinkedIn">
                  IN
                </a>
              </div>
            </div>
          </div>
          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#efe6d8] pt-8 text-xs text-[#8a846f] sm:flex-row">
            <p>Copyright 2024 Nutrima Food Solutions. All Rights Reserved.</p>
            <div className="flex gap-8">
              <a href="#">Kebijakan Privasi</a>
              <a href="#">Syarat & Ketentuan</a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
