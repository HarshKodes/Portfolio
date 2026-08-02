"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Bio() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h1 = headingRef.current;
    const root = sectionRef.current;
    if (!h1 || !root) return;

    // Typewriter effect for the heading
    const text = h1.innerText;
    h1.innerText = "";
    h1.classList.remove("opacity-0");

    let i = 0;
    let timeoutId: ReturnType<typeof setTimeout>;
    const typeWriter = () => {
      if (i < text.length) {
        h1.innerText += text.charAt(i);
        i++;
        timeoutId = setTimeout(typeWriter, 35);
      }
    };
    typeWriter();

    // Parallax-ish glass effect for cards, scoped to this section
    const panels = root.querySelectorAll<HTMLElement>(".frosted-glass");
    const handleMouseMove = (e: MouseEvent, panel: HTMLElement) => {
      const rect = panel.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      panel.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255, 255, 255, 0.08), rgba(24, 24, 27, 0.4))`;
    };
    const handleMouseLeave = (panel: HTMLElement) => {
      panel.style.background = `rgba(24, 24, 27, 0.4)`;
    };

    const moveListeners: Array<(e: MouseEvent) => void> = [];
    const leaveListeners: Array<() => void> = [];

    panels.forEach((panel) => {
      const onMove = (e: MouseEvent) => handleMouseMove(e, panel);
      const onLeave = () => handleMouseLeave(panel);
      panel.addEventListener("mousemove", onMove);
      panel.addEventListener("mouseleave", onLeave);
      moveListeners.push(onMove);
      leaveListeners.push(onLeave);
    });

    return () => {
      clearTimeout(timeoutId);
      panels.forEach((panel, idx) => {
        panel.removeEventListener("mousemove", moveListeners[idx]);
        panel.removeEventListener("mouseleave", leaveListeners[idx]);
      });
    };
  }, []);

  return (
    <section
      id="bios"
      ref={sectionRef}
      className="bio-bg scroll-mt-24 flex-grow pt-32 pb-20 px-gutter w-[90%] max-w-[1600px] mx-auto rounded-[32px] overflow-hidden"
    >
      {/* Personnel File Header */}
      <div className="mb-12 flex flex-col md:flex-row gap-10 items-end">
        {/* <div className="relative group">
          <div className="relative w-48 h-64 rounded-2xl overflow-hidden frosted-glass p-1">
            <Image
              alt="Subject Architect Portrait"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuALIf0jDosq6Wgcyfjro7W35vPqcqMEdRsiwr410rzTGiAaDUAAA4Nw73uq4uWAmwSt7vkPX7GPKNOcK5OZLEHlKJCGRfW0ONQqkeyrDuzYbrHHTnTnoExmxZj9xyGcwFXFjlMdkPM5sweYZQ0OmR-xHNGAiqWpIPTiz7_lXvBQARGJ5KJcHsNg6ziuuonx0fnuVf8yzZaoo7rhnA_8FPPsjIr9hykgImXfC6DjGFD7wuxggyvAa7C8m3QWiXpSFy1FLG6TPho_wqc"
              fill
              sizes="192px"
              className="w-full h-full object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute bottom-2 left-2 right-2 bg-black/60 backdrop-blur-md py-2 rounded-[0.75rem] text-center font-label-sm text-primary-fixed text-[10px] uppercase tracking-widest">
              Subject: Architect
            </div>
          </div>
        </div> */}
        <div className="flex-grow mb-2">
          <h1
            ref={headingRef}
            id="main-heading"
            className="font-display-lg text-display-lg text-[#f4f4f5] tracking-tight mb-4 opacity-0 transition-opacity duration-1000"
          >
            BIO_DATA_ENTRY: 0x8F2
          </h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 font-label-sm uppercase">
            <div className="space-y-1">
              <p className="text-[#a1a1aa] text-[11px] font-medium tracking-wider">
                Status
              </p>
              <p className="text-[#f4f4f5] flex items-center gap-2 text-sm font-semibold">
                <span className="w-2 h-2 rounded-full bg-primary-fixed status-dot shadow-[0_0_8px_rgba(173,198,255,0.4)]"></span>{" "}
                Active_Idle
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[#a1a1aa] text-[11px] font-medium tracking-wider">
                Clearance
              </p>
              <p className="text-[#f4f4f5] text-sm font-semibold">
                Level_Max
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[#a1a1aa] text-[11px] font-medium tracking-wider">
                Specialization
              </p>
              <p className="text-[#f4f4f5] text-sm font-semibold text-primary-fixed">
                Neural_UI
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[#a1a1aa] text-[11px] font-medium tracking-wider">
                Last Sync
              </p>
              <p className="text-[#f4f4f5] text-sm font-semibold">
                12.04.24
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: The Origin */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <section className="frosted-glass p-10 rounded-xl relative group transition-all duration-300">
            <div className="absolute top-6 right-8 font-label-sm text-[#a1a1aa]/20">
              FILE_01
            </div>
            <h2 className="font-headline-md text-[#f4f4f5] mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-primary-fixed">
                history_edu
              </span>
              The Origin
            </h2>
            <div className="font-body-lg text-[#a1a1aa] space-y-6 leading-relaxed">
              <p>
                In the digital cradle of the late 20th-century simulations,
                the Architect was forged from a collision of aesthetic
                idealism and binary precision. Born from the glow of CRT
                monitors and the static hum of early local area networks, the
                goal was simple: bridge the gap between human intuition and
                machine coldness.
              </p>
              <p>
                Decades of iteration in the void led to a unique
                philosophy—designing not just for utility, but for the
                visceral connection between soul and silicon. Every line of
                code is a synapse; every pixel a memory.
              </p>
            </div>
          </section>
          <section className="frosted-glass p-10 rounded-xl relative group transition-all duration-300">
            <div className="absolute top-6 right-8 font-label-sm text-[#a1a1aa]/20">
              FILE_02
            </div>
            <h2 className="font-headline-md text-[#f4f4f5] mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary">
                target
              </span>
              The Mission
            </h2>
            <div className="font-body-lg text-[#a1a1aa]">
              <p className="mb-8 leading-relaxed">
                To construct environments where the boundary between user and
                interface dissolves entirely. We do not build websites; we
                architect cognitive extensions. Our mission is the
                preservation of the &quot;high-touch&quot; human experience
                within the &quot;high-tech&quot; landscape of the coming
                singularity.
              </p>
              <div className="bg-white/5 border border-white/10 rounded-[0.75rem] p-6 flex items-center gap-6">
                <div className="bg-secondary/20 p-3 rounded-full">
                  <span className="material-symbols-outlined text-secondary">
                    info
                  </span>
                </div>
                <p className="font-body-md text-secondary/90 font-medium">
                  Core directive: prioritize legibility through
                  luminescence.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Pillars */}
        <div className="lg:col-span-4 flex flex-col gap-8">
          <section className="frosted-glass p-8 rounded-xl">
            <h3 className="font-body-md font-semibold text-[#f4f4f5] tracking-tight mb-8 flex items-center gap-3">
              <span className="material-symbols-outlined text-primary/70">
                cognition
              </span>
              Philosophical Pillars
            </h3>
            <ul className="space-y-8">
              <li className="group">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-label-sm text-[10px] uppercase tracking-widest text-[#a1a1aa]">
                    01 // Visual Tension
                  </span>
                  <span className="text-primary-fixed font-label-sm">
                    88%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-[88%] h-full bg-primary-fixed rounded-full shadow-[0_0_8px_rgba(173,198,255,0.4)]"></div>
                </div>
                <p className="text-[13px] text-[#a1a1aa] mt-3 leading-snug">
                  Finding beauty in the friction between organic curves and
                  rigid grids.
                </p>
              </li>
              <li className="group">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-label-sm text-[10px] uppercase tracking-widest text-[#a1a1aa]">
                    02 // Chrono Glow
                  </span>
                  <span className="text-primary-fixed font-label-sm">
                    94%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-[94%] h-full bg-primary-fixed rounded-full shadow-[0_0_8px_rgba(173,198,255,0.4)]"></div>
                </div>
                <p className="text-[13px] text-[#a1a1aa] mt-3 leading-snug">
                  Utilizing light as a structural element, signifying life
                  within the interface.
                </p>
              </li>
              <li className="group">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-label-sm text-[10px] uppercase tracking-widest text-[#a1a1aa]">
                    03 // Raw Integrity
                  </span>
                  <span className="text-primary-fixed font-label-sm">
                    76%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="w-[76%] h-full bg-primary-fixed rounded-full shadow-[0_0_8px_rgba(173,198,255,0.4)]"></div>
                </div>
                <p className="text-[13px] text-[#a1a1aa] mt-3 leading-snug">
                  Exposing the mechanical underpinnings to build trust with
                  the operative.
                </p>
              </li>
            </ul>
          </section>
          <div className="flex-grow frosted-glass p-8 rounded-xl flex flex-col justify-center items-center text-center">
            <div className="mb-6 relative">
              <span
                className="material-symbols-outlined text-5xl text-primary/10 animate-spin"
                style={{ animationDuration: "20s" }}
              >
                settings_backup_restore
              </span>
              <span className="material-symbols-outlined absolute inset-0 text-2xl text-primary/40 flex items-center justify-center">
                bolt
              </span>
            </div>
            <p className="font-label-sm text-primary/70 uppercase tracking-[0.3em] text-[10px]">
              Stability Optimal
            </p>
            <div className="mt-6 flex gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-primary-fixed shadow-[0_0_4px_rgba(173,198,255,0.5)]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-primary/40"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-primary/10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}