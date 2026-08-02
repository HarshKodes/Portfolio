"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [time, setTime] = useState("3:40 PM");
  const laptopRef = useRef<HTMLDivElement>(null);

  // Live clock in the macOS menu bar
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      hours = hours ? hours : 12;
      const minutesStr = minutes < 10 ? `0${minutes}` : `${minutes}`;
      setTime(`${hours}:${minutesStr} ${ampm}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Mouse parallax for the MacBook assembly
  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const laptop = laptopRef.current;
      if (!laptop) return;
      const { clientX, clientY } = e;
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const moveX = (clientX - centerX) / 150;
      const moveY = (clientY - centerY) / 150;

      laptop.style.setProperty("--mouse-x", `${moveX}deg`);
      laptop.style.setProperty("--mouse-y", `${-moveY}deg`);
      laptop.style.transform = `perspective(2000px) rotateY(${moveX}deg) rotateX(${-moveY}deg)`;
    };
    document.addEventListener("mousemove", onMouseMove);
    return () => document.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <main className="relative flex-grow flex items-center justify-center pt-24 pb-12 px-6 mt-5">
      {/* MacBook Container: 85% width, 16:10 aspect ratio */}
      <div
        ref={laptopRef}
        className="relative z-10 w-[85%] max-w-[1600px] float-animation"
        style={{
          ["--mouse-x" as string]: "0.78deg",
          ["--mouse-y" as string]: "-2.9833333333333334deg",
          transform:
            "perspective(2000px) rotateY(0.78deg) rotateX(-2.98333deg)",
        }}
      >
        <div className="relative aspect-[16/10.5] w-full flex flex-col items-center">
          {/* Screen Assembly */}
          <div
            className="relative w-full h-full macbook-chassis p-[0.6%] rounded-[2.5rem] overflow-hidden screen-glow-ambient"
            style={{
              background:
                "linear-gradient(135deg, rgb(229, 229, 229) 0%, rgb(176, 176, 176) 100%)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              boxShadow: "rgba(0, 0, 0, 0.5) 0px 50px 100px -20px",
            }}
          >
            {/* Inner Screen */}
            <div className="relative w-full h-full rounded-[2rem] overflow-hidden bg-[#050505] flex flex-col items-center justify-center">
              {/* Wallpaper: High tech blurred circuitry */}
              <div className="absolute inset-0 z-0">
                <Image
                  alt="Wallpaper"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3POAEphpylGKPwD3PeEzibUcKZ0Vw83PwyxSqPbV9sss8JHolbCQRWjAcf9eTHo1i7-cJJbWcVpQ0OmDQKqjL5LJME3SV7yBXJ2fc4P90E-mCj5Q9ydaQVl542tyR0eT1aanJwEu4iK6L6Ha8DxEqCpBQCLzaWqhI3OYGUN3ls70ggrrh0dtr7FjWjKNRXTgGeBZFpZS2FCZAIkClSXsw34vhvvV8WaEZp91QpbBDfE8-oF3MXZroOGqj3ZZl6muRqg"
                  fill
                  sizes="85vw"
                  className="w-full h-full object-cover opacity-60"
                />
              </div>

              {/* macOS Menu Bar UI */}
              <div className="absolute top-0 left-0 w-full h-10 flex items-center px-10 justify-between z-20">
                <div className="flex items-center gap-8">
                  <span className="material-symbols-outlined text-[18px] text-white/40">
                    apps
                  </span>
                  <div className="flex gap-6">
                    <span className="text-[12px] font-medium text-white/60">
                      File
                    </span>
                    <span className="text-[12px] font-medium text-white/60">
                      Edit
                    </span>
                    <span className="text-[12px] font-medium text-white/60">
                      View
                    </span>
                    <span className="text-[12px] font-medium text-white/60">
                      Go
                    </span>
                    <span className="text-[12px] font-medium text-white/60">
                      Window
                    </span>
                    <span className="text-[12px] font-medium text-white/60">
                      Help
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <span className="material-symbols-outlined text-[16px] text-white/40">
                    wifi
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-white/40">
                    battery_full
                  </span>
                  <span className="text-[12px] font-medium text-white/60">
                    {time}
                  </span>
                </div>
              </div>

              {/* Central Screen Content */}
              <div className="relative z-10 flex flex-col items-center text-center max-w-3xl px-12">
                {/* Window Controls */}
                <div className="flex gap-2 mb-10">
                  <div className="w-3.5 h-3.5 rounded-full bg-white/10"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-white/10"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-white/10"></div>
                </div>
                <h1 className="font-display-lg text-[clamp(48px,5vw,80px)] mb-8 leading-[1] tracking-tighter text-white">
                  Harsh Pratap Yadav
                </h1>
                <div className="h-px w-32 bg-white/20 mb-10 mx-auto"></div>
                <p className="font-body-lg text-[clamp(16px,1.5vw,20px)] text-on-surface-variant leading-relaxed mb-12 max-w-xl mx-auto font-light">
                  Using my passion as fuel to build and break stuff <br />
                  <span
                    className="italic text-primary font-medium mt-2 inline-block"
                    style={{ color: "rgb(229, 229, 229)" }}
                  >
                    &quot;Anything that doesn&apos;t kill you, makes you
                    stranger.&quot;
                  </span>
                </p>
                <div className="flex flex-wrap justify-center gap-6">
                  <button
                    className="px-10 py-4 bg-white text-black font-semibold rounded-full hover:bg-white/90 active:scale-95 transition-all duration-300"
                    style={{
                      backgroundColor: "rgb(229, 229, 229)",
                      color: "rgb(19, 19, 19)",
                    }}
                  >
                    Initiate Protocol
                  </button>
                  <button className="px-10 py-4 glass-panel text-white font-medium rounded-full hover:bg-white/10 active:scale-95 transition-all duration-300">
                    Browse Archives
                  </button>
                </div>
              </div>

              {/* Custom Effects: Glass Shine & Screen Reflection */}
              <div className="absolute inset-0 pointer-events-none z-30 glass-shine opacity-40"></div>
              <div className="absolute inset-0 pointer-events-none z-30 bg-gradient-to-tr from-white/[0.02] via-transparent to-transparent"></div>

              {/* Camera Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-8 bg-black rounded-b-2xl z-40 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#111] border border-white/5"></div>
              </div>
            </div>
          </div>

          {/* MacBook Bottom/Base (Sleek minimalist representation) */}
          <div
            className="w-[102%] h-4 bg-[#222] rounded-t-[0.75rem] mt-[-2px] relative z-20 border-t border-white/10"
            style={{
              backgroundColor: "rgb(204, 204, 204)",
              borderTop: "1px solid rgb(229, 229, 229)",
            }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-1 bg-black/60 rounded-full mt-0.5"></div>
          </div>

          {/* Desk Reflection Shadow */}
          <div className="absolute -bottom-16 w-full h-32 bg-primary/5 blur-[80px] rounded-full scale-x-90 pointer-events-none"></div>
        </div>
      </div>
    </main>
  );
}