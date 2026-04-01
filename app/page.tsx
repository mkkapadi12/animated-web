"use client";

import MouseScroll from "./MouseScroll";

export default function Home() {
  const navItems = ["Collections", "Craftsmanship", "Bespoke", "Atelier"];

  const specs = [
    { label: "Gold Purity", value: "22K", unit: "Hallmarked" },
    { label: "Tassel Threads", value: "4,800", unit: "Silk Strands" },
    { label: "Gemstones", value: "112", unit: "Kundan Set" },
    { label: "Karigar Hours", value: "320+", unit: "Handcrafted" },
    { label: "Gold Weight", value: "85", unit: "Grams" },
    { label: "Finish", value: "Enamel", unit: "Meenakari" },
    { label: "Chain Length", value: "18", unit: "Inches" },
    { label: "Warranty", value: "Lifetime", unit: "Polish" },
  ];

  const features = [
    {
      icon: "✦",
      title: "Generational Karigari",
      desc: "Our master artisans in Jaipur have practiced the art of gold thread-work and tassel-making for over five generations.",
    },
    {
      icon: "◈",
      title: "Kundan & Meenakari",
      desc: "Each stone is set by hand using ancient kundan technique, finished with meenakari enamel on pure 22K gold.",
    },
    {
      icon: "◎",
      title: "Bespoke Tailoring",
      desc: "Every Rajwada set is crafted to order. No two sets are identical — tailored to your vision.",
    },
  ];

  const footerLinks = ["Privacy", "Terms", "Contact"];

  return (
    <main className="relative! min-h-screen! bg-[#050505]! text-white!">
      {/* Noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* ================= NAVBAR ================= */}
      <nav className="fixed! top-0! left-0! right-0! z-50! flex! items-center! justify-between! px-8! md:px-16! py-6! pointer-events-none!">
        {/* Logo */}
        <div className="pointer-events-auto!">
          <div className="flex! flex-col! leading-none!">
            <span className="text-sm! font-semibold! tracking-[0.3em]! text-white/80! uppercase!">
              Bajrang
            </span>
            <span className="text-[9px]! tracking-[1.25em]! text-white/30! uppercase! mt-0.5!">
              Latkan
            </span>
          </div>
        </div>

        {/* Menu */}
        <ul className="hidden! md:flex! items-center! gap-10! pointer-events-auto!">
          {navItems.map((item) => (
            <li key={item}>
              <a
                href="#"
                className="text-xs! tracking-widest! uppercase! transition-colors! duration-300!"
                style={{ color: "rgba(255,255,255,0.4)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "rgba(255,255,255,0.85)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color =
                    "rgba(255,255,255,0.4)")
                }
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ================= SCROLL SECTION ================= */}
      <MouseScroll />

      {/* ================= DETAILS SECTION ================= */}
      <section className="px-6! sm:px-10! md:px-16! lg:px-24! py-20! md:py-28!">
        <div className="max-w-6xl! mx-auto!">
          {/* Header */}
          <div className="mb-16! text-center!">
            <p className="text-[10px]! sm:text-xs! tracking-[0.4em]! text-white/30! uppercase! mb-4!">
              The Rajwada Set
            </p>

            <h2 className="font-bold! tracking-tight! text-white/90! text-2xl! sm:text-3xl! md:text-4xl! lg:text-5xl!">
              Every detail, deliberate.
            </h2>
          </div>

          {/* Grid */}
          <div className="grid! grid-cols-2 sm:grid-cols-2! md:grid-cols-4! gap-px! bg-white/10 rounded-xl overflow-hidden!">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="bg-[#050505] p-6! sm:p-8! flex! flex-col! justify-between! transition-all! duration-500! hover:bg-white/4! hover:scale-[1.02]!"
              >
                <p className="text-[10px]! sm:text-xs! tracking-[0.25em]! text-white/30! uppercase! mb-4!">
                  {spec.label}
                </p>

                <div>
                  <span className="block! font-bold! tracking-tight! text-white/90! text-xl! sm:text-2xl! md:text-3xl!">
                    {spec.value}
                  </span>

                  <span className="text-[11px]! sm:text-xs! text-white/40! tracking-wide!">
                    {spec.unit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CRAFT SECTION ================= */}
      <section className="px-6! sm:px-10! md:px-16! lg:px-24! py-20! md:py-28! border-t! border-white/10!">
        <div className="max-w-6xl! mx-auto! grid sm:grid-cols-2! md:grid-cols-3! gap-10! md:gap-12!">
          {features.map((feat) => (
            <div
              key={feat.title}
              className="group! transition-all! duration-300!"
            >
              <div className="w-10! h-10! flex! items-center! justify-center! mb-5! rounded-xl! border! border-white/10! bg-[#D4AF37]/5! text-[#D4AF37]! group-hover:bg-[#D4AF37]/20! transition!">
                {feat.icon}
              </div>

              <h3 className="text-sm! sm:text-base! font-semibold! text-white/90! mb-2!">
                {feat.title}
              </h3>

              <p className="text-xs! sm:text-sm! text-white/50! leading-relaxed!">
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="relative! px-6! sm:px-10! md:px-16! py-24! md:py-32! text-center! border-t! border-white/10! overflow-hidden!">
        <div className="absolute! inset-0! bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(212,175,55,0.08),transparent_70%)]! pointer-events-none!" />

        <div className="relative! max-w-2xl! mx-auto!">
          <p className="text-[10px]! sm:text-xs! tracking-[0.5em]! text-white/30! uppercase! mb-5!">
            Bespoke Orders Open
          </p>

          <h2 className="font-bold! tracking-tight! text-white/90! mb-6! text-3xl! sm:text-4xl! md:text-5xl! lg:text-6xl! leading-tight!">
            Your wedding.
            <br />
            <span className="text-white/40! text-3xl! sm:text-4xl! md:text-5xl! lg:text-6xl!">
              Your legacy. Our craft.
            </span>
          </h2>

          <p className="text-xs! sm:text-sm! text-white/50! mb-10! leading-relaxed!">
            Starting at ₹1,85,000. Ships pan-India & internationally. 30-day fit
            guarantee.
          </p>

          <div className="flex! flex-col! sm:flex-row! gap-4! items-center! justify-center!">
            <button className="px-8! sm:px-10! py-3! sm:py-4! rounded-full! text-[10px]! sm:text-xs! uppercase! tracking-[0.25em]! font-medium! bg-[#D4AF37]! text-black! transition-all! duration-300! hover:scale-105! hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]!">
              Book a Consultation
            </button>

            <button className="px-8! sm:px-10! py-3! sm:py-4! rounded-full! text-[10px]! sm:text-xs! uppercase! tracking-[0.25em]! border! border-white/20! text-white/60! transition-all! duration-300! hover:border-white/50! hover:text-white! hover:bg-white/5!">
              View Full Collection
            </button>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="px-8! md:px-16! py-10! border-t! border-white/10!">
        <div className="flex! flex-col! md:flex-row! items-center! justify-between! gap-4!">
          <div className="flex! flex-col! leading-none! text-center! md:text-left!">
            <span className="text-xs! tracking-[0.3em]! text-white/30! uppercase! font-medium!">
              Rajwada Heritage Jewels
            </span>
            <span className="text-[10px]! text-white/15! mt-1! tracking-widest!">
              Jaipur · Mumbai · Dubai
            </span>
          </div>

          <p className="text-xs! text-white/20!">
            © 2026 Rajwada Heritage Jewels. All rights reserved.
          </p>

          <div className="flex! gap-8!">
            {footerLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-xs! text-white/25! hover:text-white/55! transition-colors! duration-200! tracking-wide!"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
