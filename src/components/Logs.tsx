"use client";

import Image from "next/image";

const PRESS_HANDLERS = {
  onMouseDown: (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "scale(0.97)";
  },
  onMouseUp: (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "scale(1)";
  },
};

export default function Logs() {
  return (
    <section
      id="logs"
      className="bio-bg rounded-[32px] overflow-hidden scroll-mt-24 flex-grow pt-32 pb-20 px-gutter w-[90%] max-w-[1600px] mx-auto"
    >
      {/* Hero Section */}
      <section className="mb-16">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-primary status-pulse"></span>
          <span className="font-label-sm text-xs text-primary uppercase tracking-wider">
            System Status: Active
          </span>
        </div>
        <h1 className="font-headline-md text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          PROJECT_REPOSITORY_V4.0
        </h1>
        <p className="text-lg text-on-surface-variant max-w-3xl leading-relaxed">
          Accessing decentralized intelligence modules. decrypting encrypted
          archives of architectural structures and neural interfaces
          designed for the year 2088.
        </p>
      </section>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Project 1: Featured Card */}
        <div className="md:col-span-8 mac-card overflow-hidden flex flex-col">
          <div className="relative aspect-video overflow-hidden">
            <Image
              alt="A sprawling futuristic megacity at twilight, glowing with vibrant cyan and magenta neon lights. Massive architectural structures rise into a smoggy atmosphere, with flying vehicles creating streaks of light."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuMP8DFxKKoJZ5kHaDr1qixHrOIVhfYF1opwFENPQEeocJMmUUslfmErKDeBDW4zTBkuWKs6ysr-Po0BckL7tlE9ylOX_WeefAx08UG59oVqlOdfY0GPFkwHqSiMSG7nynzlryrT5Em7XoLmOeu784U3pjZYgoQy6K6jKZom0WKdKaLDp8JG7Dama00ZoEqr2PMJwLIPXX88Du_OaMrg443NPzSWOmQPZdlOm6wNFIcpfo7V0bc3AuB51txewEfyN4aL9YZWUY7OM"
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-black/40 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded border border-white/10 tracking-widest uppercase">
                Module_01
              </span>
            </div>
          </div>
          <div className="p-8 flex-grow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-headline-md text-3xl font-semibold text-white">
                AETHER_CITY_CORE
              </h3>
              <div className="flex gap-4">
                <div className="text-right">
                  <div className="text-[10px] font-bold text-secondary uppercase tracking-tighter">
                    Latency
                  </div>
                  <div className="font-label-sm text-sm text-primary">
                    0.04ms
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-secondary uppercase tracking-tighter">
                    Stability
                  </div>
                  <div className="font-label-sm text-sm text-primary">
                    99.9%
                  </div>
                </div>
              </div>
            </div>
            <p className="text-on-surface-variant mb-8 line-clamp-2 leading-relaxed">
              A holistic urban neural network integrating 14 million
              consciousness streams into a single architectural entity.
              Optimized for low-latency existence.
            </p>
            <div className="flex justify-end">
              <button
                className="mac-btn-primary px-10 py-2.5 flex items-center gap-2"
                {...PRESS_HANDLERS}
              >
                Decrypt{" "}
                <span className="material-symbols-outlined text-[18px]">
                  key
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Project 2: Sidebar Card */}
        <div className="md:col-span-4 mac-card p-6 flex flex-col">
          <div className="relative mb-6 aspect-square rounded-lg overflow-hidden border border-white/5">
            <Image
              alt="A macro shot of a complex neural interface processor."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjL-JTWz1kU34PYM4xnnsbKVigjZ0lQ2xIKlzeDZ4Db1tXWSBBDAMcK-8RGIOSed0kn6YK3ailj4SN6az1JNZPTDvfDM3oa6p6oC6h7ziGhjt5dHtvuY2Q2_xBNUqa7T-Sb458uxwpR9cjeWW2rQUbGZe0G6fuzKGvbfsXWdyMUT_Vba8p8lbcwkBU3nx9nyqpsEQdAbG4HGDC807c2FdYBcP3l1jfc7SY2GP_4GakycZ4Hip9mZE5Zj4xqJ7adDVMEr7PWeTeZ9o"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="font-label-sm text-[10px] font-bold text-secondary mb-2 tracking-widest uppercase">
            Archive_442
          </div>
          <h3 className="font-headline-md text-xl font-semibold text-white mb-3">
            SYNTH_SOUL_CHIP
          </h3>
          <p className="text-sm text-on-surface-variant mb-8 flex-grow leading-relaxed">
            Bio-digital storage module capable of preserving emotive memory
            signatures for over a century.
          </p>
          <button
            className="mac-btn-secondary w-full py-2 text-sm font-medium"
            {...PRESS_HANDLERS}
          >
            Decrypt
          </button>
        </div>

        {/* Project 3: Half Card */}
        <div className="md:col-span-6 mac-card p-6">
          <div className="flex flex-col md:flex-row gap-6 h-full">
            <div className="relative w-full md:w-1/2 aspect-video md:aspect-auto rounded-lg overflow-hidden border border-white/5">
              <Image
                alt="An abstract visualization of a high-speed data stream."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBoXREV19dFB0jSbBgvbNHduY2XcLhJriHHLQmd4W4tU67oYwSoDSzFYG0vR6PhMxPCCvirEKBkj0PdwV7YfHTtIwRoodF3Gy2xv3vhjGpJulZKrjzm_wyMiWJGIxLcGR51fM99UPPZaJtHPJBPEarguDecHlmFqZXga1YV81VwO4QXXfW6FtBXIpy-czMxihkbdJoemery1QrZVmLOiSoFI-IdO2s-26X4s_fcMtMW0Ebor1THMsfU1AovobEyMsmQ-e88SOb6L-w"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="w-full h-full object-cover grayscale opacity-80"
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col">
              <div className="font-label-sm text-[10px] font-bold text-secondary mb-2 tracking-widest uppercase">
                Log_771
              </div>
              <h3 className="font-headline-md text-xl font-semibold text-white mb-2">
                WARP_PROTOCOL
              </h3>
              <p className="text-sm text-on-surface-variant mb-6 flex-grow leading-relaxed">
                Sub-space communication lattice designed for orbital
                stations.
              </p>
              <button
                className="mac-btn-primary w-full py-2 text-sm"
                {...PRESS_HANDLERS}
              >
                Decrypt
              </button>
            </div>
          </div>
        </div>

        {/* Project 4: Half Card */}
        <div className="md:col-span-6 mac-card p-6">
          <div className="flex flex-col md:flex-row gap-6 h-full">
            <div className="relative w-full md:w-1/2 aspect-video md:aspect-auto rounded-lg overflow-hidden border border-white/5">
              <Image
                alt="A minimalist digital installation art piece."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrBmD1WkoxCrLnoq7SQ1bl_lcaw3IMEs5dQae0nmXEj8B42B4AZ_Ue2f43m95-njZ1JDW-z33tVkFy1pI5zaw-mx17WCiJ4XLc3eqtdHrNWciRFV7c2LNCUnPpg3EPT65WzvDl9YFC_73y9s8jRLNvJ1PB1wFgBjEuY-ZZQbAUnZ6k4W9YPdbhWt8LeUWt-ojLTxlm6lUVe2TtsEGmiZ_KbWQ7B9fqSdfvxlDHVVFWnFmsCQrU3PX2f2UA6HmYuVUnsJDnU6DJzyc"
                fill
                sizes="(max-width: 768px) 100vw, 25vw"
                className="w-full h-full object-cover opacity-90"
              />
            </div>
            <div className="w-full md:w-1/2 flex flex-col">
              <div className="font-label-sm text-[10px] font-bold text-secondary mb-2 tracking-widest uppercase">
                Intel_009
              </div>
              <h3 className="font-headline-md text-xl font-semibold text-white mb-2">
                NULL_SPACE_UI
              </h3>
              <p className="text-sm text-on-surface-variant mb-6 flex-grow leading-relaxed">
                Minimalist interface for void-navigation systems. Zero
                latency, infinite depth.
              </p>
              <button
                className="mac-btn-primary w-full py-2 text-sm"
                {...PRESS_HANDLERS}
              >
                Decrypt
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}