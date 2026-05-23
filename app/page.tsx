export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(0,255,255,0.15),transparent_40%),radial-gradient(circle_at_bottom_left,_rgba(0,100,255,0.25),transparent_40%)] animate-pulse" />

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center px-6 md:px-10 py-6 border-b border-white/10 backdrop-blur-md">

        <div>
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            NV Tech Express
          </h1>
          <p className="text-zinc-400 text-sm">
            IT Tech Specialist
          </p>
        </div>

        <a
          href="tel:7255776779"
          className="bg-cyan-400 text-black font-semibold px-5 py-3 rounded-2xl hover:scale-105 transition"
        >
          Call Now
        </a>

      </header>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6 md:px-10 py-16 items-center">

        {/* Left */}
        <div>

          <div className="inline-block px-4 py-2 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-sm mb-6">
            ⚡ Fast IT Support in Las Vegas
          </div>

          <h2 className="text-4xl md:text-6xl font-black leading-tight">
            Reliable Tech Support <span className="text-cyan-400">When You Need It</span>
          </h2>

          <p className="text-zinc-400 mt-6 text-lg leading-relaxed">
            Virus removal, Wi-Fi troubleshooting, printer setup,
            software deployment, and full home & business IT support.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="tel:7255776779"
              className="bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold px-6 py-4 rounded-2xl hover:scale-105 transition"
            >
              📞 Call 725.577.6779
            </a>

            <a
              href="mailto:dvelasco@nvtechexpress.com"
              className="border border-cyan-400 text-cyan-300 px-6 py-4 rounded-2xl hover:bg-cyan-400/10 transition"
            >
              ✉️ Email
            </a>
            <a
              href="/nvtech.vcf"
              className="border border-green-400 text-green-300 px-6 py-4 rounded-2xl hover:bg-green-400/10 transition"
            >
              💾 Save Contact
            </a>

          </div>

        </div>

        {/* Right Card */}
        <div className="flex justify-center">

          <div className="bg-zinc-900/60 border border-cyan-400/20 backdrop-blur-xl rounded-3xl p-8 w-full max-w-md shadow-2xl hover:scale-[1.02] transition">

            <div className="text-center">

              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-3xl font-black mb-6">
                NV
              </div>

              <h3 className="text-2xl font-bold">
                NV Tech Express
              </h3>

              <p className="text-cyan-300 text-sm mt-1">
                IT Tech Specialist
              </p>

              {/* QR */}
              <div className="mt-6 bg-white p-3 rounded-2xl">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=https://www.nvtechexpress.com"
                  alt="QR Code"
                  className="rounded-xl"
                />
              </div>

              <p className="text-zinc-250 text-xs mt-3">
                Scan to visit website
              </p>

              {/* Info */}
              <div className="mt-6 text-left text-sm text-zinc-300 space-y-2">

                <p>📞 725.577.6779</p>
                <p>📍 Las Vegas, NV</p>
                <p>📧 dvelasco@nvtechexpress.com</p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Services */}
      <section className="relative z-10 px-6 md:px-10 py-16 max-w-6xl mx-auto">

        <h3 className="text-3xl font-bold text-center mb-10">
          Services
        </h3>

        <div className="grid md:grid-cols-3 gap-6">

          {[
            "Virus & Malware Removal",
            "Slow Computer Optimization",
            "Wi-Fi Troubleshooting",
            "Printer Setup",
            "Software Deployment",
            "Business IT Support"
          ].map((item, i) => (
            <div
              key={i}
              className="bg-zinc-900/60 border border-white/10 rounded-3xl p-6 hover:border-cyan-400/40 hover:-translate-y-2 transition"
            >
              <p className="text-lg font-semibold">{item}</p>
              <p className="text-zinc-400 text-sm mt-2">
                Fast and reliable IT solutions.
              </p>
            </div>
          ))}

        </div>

      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center text-zinc-500 text-sm py-10 border-t border-white/10">
        © 2026 NV Tech Express — All Rights Reserved
      </footer>

    </main>
  );
}