"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { id: "home", label: "HOME", href: "#" },
  { id: "bios", label: "BIOS", href: "#bios" },
  { id: "intel", label: "INTEL", href: "#intel" },
  { id: "logs", label: "LOGS", href: "#logs" },
  { id: "link", label: "LINK", href: "#link" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState({
    left: 0,
    width: 0,
  });

  const navRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Prevent scroll-spy fighting with click navigation
  const isProgrammaticScroll = useRef(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  // -------------------------
  // Floating compression
  // -------------------------

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      if (isProgrammaticScroll.current) {
        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);

        scrollTimeout.current = setTimeout(() => {
          isProgrammaticScroll.current = false;
        }, 140);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (scrollTimeout.current)
        clearTimeout(scrollTimeout.current);
    };
  }, []);

  // -------------------------
  // Scroll Spy
  // -------------------------

  useEffect(() => {
    const ids = ["bios", "intel", "logs", "link"];

    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((v): v is HTMLElement => !!v);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) return;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    const topWatcher = () => {
      if (
        !isProgrammaticScroll.current &&
        window.scrollY < 200
      ) {
        setActiveId("home");
      }
    };

    window.addEventListener("scroll", topWatcher, {
      passive: true,
    });

    topWatcher();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", topWatcher);
    };
  }, []);

  // -------------------------
  // Active pill measurement
  // -------------------------

  useEffect(() => {
    const measure = () => {
      const container = navRef.current;
      const active = linkRefs.current[activeId];

      if (!container || !active) return;

      const containerRect =
        container.getBoundingClientRect();

      const activeRect =
        active.getBoundingClientRect();

      setPillStyle({
        left: activeRect.left - containerRect.left,
        width: activeRect.width,
      });
    };

    measure();

    window.addEventListener("resize", measure);

    return () =>
      window.removeEventListener("resize", measure);
  }, [activeId, scrolled]);

  // -------------------------
  // Close mobile menu
  // -------------------------

  useEffect(() => {
    const outsideClick = (e: MouseEvent) => {
      if (
        mobileOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(
          e.target as Node
        ) &&
        !mobileTriggerRef.current?.contains(
          e.target as Node
        )
      ) {
        setMobileOpen(false);
      }
    };

    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      outsideClick
    );

    document.addEventListener("keydown", esc);

    return () => {
      document.removeEventListener(
        "mousedown",
        outsideClick
      );

      document.removeEventListener(
        "keydown",
        esc
      );
    };
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    isProgrammaticScroll.current = true;
    setActiveId(id);
  };

  // ----------
  // RENDER
  // ----------

  return (
  <header
    className={`fixed top-0 inset-x-0 z-50 flex justify-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      scrolled ? "pt-3" : "pt-6"
    }`}
  >
    <div className="relative w-full px-4 flex justify-center">
      {/* Ambient Glow */}
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 rounded-full blur-[90px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
        ${
          scrolled
            ? "w-[92%] h-16 bg-white/[0.05]"
            : "w-[84%] h-20 bg-white/[0.035]"
        }`}
      />

      {/* Navbar */}
      <div
        ref={navRef}
        className={`relative flex items-center gap-2 rounded-full border border-white/[0.08]
        backdrop-blur-[30px] backdrop-saturate-[180%]
        transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
        before:absolute before:inset-0 before:rounded-full before:bg-white/[0.015]
        before:pointer-events-none
        ${
          scrolled
            ? "px-2 py-2 bg-black/40 shadow-[0_12px_45px_rgba(0,0,0,.45)]"
            : "px-3 py-2.5 bg-black/30 shadow-[0_8px_30px_rgba(0,0,0,.35)]"
        }`}
      >
        {/* Glass Reflection */}
        <div className="pointer-events-none absolute inset-x-6 top-px h-px rounded-full bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        {/* Desktop */}
        <nav className="relative hidden md:flex items-center gap-1">
          {/* Active Pill */}
          <span
            className="absolute top-0 h-full rounded-full border border-white/[0.08] bg-white/[0.09]
            shadow-[inset_0_1px_0_rgba(255,255,255,.15)]
            transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              left: pillStyle.left,
              width: pillStyle.width,
            }}
          />

          {NAV_LINKS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              ref={(el) => {
                linkRefs.current[item.id] = el;
              }}
              onClick={() => handleNavClick(item.id)}
              className={`relative z-10 inline-flex h-10 items-center justify-center rounded-full px-5 leading-none uppercase tracking-[0.18em] text-label-sm transition-all duration-300
              ${
                activeId === item.id
                  ? "text-white"
                  : "text-on-surface-variant hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Terminal */}
        <button
          className="relative hidden md:inline-flex h-10 items-center justify-center rounded-full border border-white/[0.08]
          bg-white/[0.04] px-5 uppercase tracking-[0.18em] text-label-sm text-primary
          transition-all duration-300 hover:bg-primary/10 hover:border-primary/20 active:scale-95"
        >
          Terminal
        </button>

        {/* Mobile Toggle */}
        <button
          ref={mobileTriggerRef}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.08] bg-black/30 md:hidden"
        >
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 h-px w-full bg-white transition-all duration-300 ${
                mobileOpen ? "top-1/2 rotate-45" : "top-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 h-px w-full bg-white transition-opacity duration-200 ${
                mobileOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 h-px w-full bg-white transition-all duration-300 ${
                mobileOpen ? "top-1/2 -rotate-45" : "top-full"
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        className={`absolute top-full mt-3 w-[calc(100%-2rem)] max-w-xs rounded-3xl border border-white/[0.08]
        bg-black/40 backdrop-blur-[30px] backdrop-saturate-[180%]
        shadow-[0_16px_48px_rgba(0,0,0,.45)]
        p-2 origin-top transition-all duration-500
        ${
          mobileOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-2 scale-95 opacity-0"
        }
        md:hidden`}
      >
        <div className="pointer-events-none absolute inset-x-6 top-px h-px rounded-full bg-gradient-to-r from-transparent via-white/40 to-transparent" />

        <nav className="flex flex-col gap-1">
          {NAV_LINKS.map((item, i) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => {
                handleNavClick(item.id);
                setMobileOpen(false);
              }}
              style={{
                transitionDelay: mobileOpen ? `${i * 40}ms` : "0ms",
              }}
              className={`rounded-2xl px-4 py-3 uppercase tracking-[0.18em] text-label-sm transition-all duration-300
              ${
                activeId === item.id
                  ? "border border-white/[0.08] bg-white/[0.08] text-white"
                  : "text-on-surface-variant hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <button
            className="mt-1 rounded-2xl border border-white/[0.08] bg-white/[0.04]
            px-4 py-3 uppercase tracking-[0.18em] text-label-sm text-primary
            transition-all duration-300 hover:bg-primary/10 active:scale-95"
          >
            Terminal
          </button>
        </nav>
      </div>
    </div>
  </header>
);
}