"use client";

import { useState } from "react";

export default function LinkSection() {
  const [identifierFocused, setIdentifierFocused] = useState(false);
  const [originFocused, setOriginFocused] = useState(false);
  const [payloadFocused, setPayloadFocused] = useState(false);

  const labelClass = (focused: boolean) =>
    `block text-label-sm font-medium ml-1 ${
      focused ? "text-primary" : "text-on-surface-variant"
    }`;

  return (
    <section
      id="link"
      className="pixel-grid scroll-mt-24 pt-32 pb-24 px-gutter w-[90%] max-w-[1600px] mx-auto relative"
    >
      {/* Interests Section: Mac Refinement */}
      <section className="mb-32">
        <div className="flex items-center gap-4 mb-10">
          <h2 className="font-display-lg text-headline-md text-on-surface tracking-tight uppercase">
            Subject_Interests
          </h2>
          <div className="flex-grow h-[1px] bg-outline-variant/20"></div>
          <div className="font-label-sm text-secondary bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
            LIVE_STREAM
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Large Feature Card */}
          <div className="md:col-span-8 link-mac-glass overflow-hidden relative group h-[480px]">
            <div
              className="absolute inset-0 z-0 opacity-60 transition-transform duration-1000 group-hover:scale-105"
              style={{
                backgroundImage:
                  "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCOoIK1SHNyeesE3UpiyOusggrRFcmkuPbwzg26U0zqV0WtMsGgq-OEyQ7vUJ7eCXnQBhYqW0B85ACX38GbeQVwIFWmknTwwHD4dPWWJpv8WxjPf8yiZxV28a9pppuFpIiglbzOw6QigxmVYxykJnTwXRhSAwS1T0dhIKhG1sYPaFEwsQF6aRA2_uA5GxwKUPjm2LhzkGwHQqhi_mGDg1LjurAIf8vKTx0yWURvZ4c-7ZjvvtbApUJu1xYKpf3IdJ-CuayUFg0y9bY')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent z-1"></div>
            <div className="relative z-10 h-full flex flex-col justify-end p-10">
              <span className="font-label-sm text-primary mb-2 block tracking-widest uppercase opacity-80">
                Protocol: AESTHETICS
              </span>
              <h3 className="font-headline-md text-display-lg text-on-surface mb-4 leading-tight">
                NEO-NOIR_ARCHITECTURE
              </h3>
              <p className="font-body-md text-on-surface-variant max-w-xl">
                Exploring the intersection of high-density verticality and
                light-driven storytelling in synthetic environments.
              </p>
            </div>
          </div>
          {/* Secondary Cards Stack */}
          <div className="md:col-span-4 grid grid-rows-2 gap-6">
            <div className="link-mac-glass p-8 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="font-label-sm text-secondary">
                  01 // AUDITORY
                </span>
                <span className="material-symbols-outlined text-primary">
                  graphic_eq
                </span>
              </div>
              <div>
                <h4 className="font-headline-md text-on-surface mb-4">
                  SYNTH_WAVE_STRUCT
                </h4>
                <div className="flex gap-2 h-10 items-end">
                  <div className="flex-grow bg-primary/20 rounded-full h-1/2"></div>
                  <div className="flex-grow bg-primary/40 rounded-full h-3/4"></div>
                  <div className="flex-grow bg-primary rounded-full h-full"></div>
                  <div className="flex-grow bg-primary/60 rounded-full h-2/3"></div>
                  <div className="flex-grow bg-primary/30 rounded-full h-1/3"></div>
                </div>
              </div>
            </div>
            <div className="link-mac-glass p-0 relative overflow-hidden group">
              <div
                className="absolute inset-0 z-0 opacity-40 group-hover:scale-110 transition-transform duration-700"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBXUDsmTHUl4jFeS8DUWHLtlbNFfddE7ZG7ER0Y5br-geBGRa8ADz_6x7OtF8gwaav7zcBYuiosoo-22s8Xuk2rZdzoTM9LgJyfGjBq1sZwFE-A4pKsHCN26edh_Ccv45ITKbCX5dk-TDDMuMDX8Y2vsjrIy6YcuYEWe1pnjnvHMpcCchfS_qYalRhNWaF3GldXgDUjo0fNHCX0W4uuJR8qJDqeygm_oOFsL7S_YoZYSrpnJINU57dv_07p5deIDPRBXApsqcgYSNc')",
                  backgroundSize: "cover",
                }}
              ></div>
              <div className="relative z-10 p-8 h-full flex flex-col justify-center text-center">
                <span className="font-label-sm text-primary mb-2 uppercase tracking-widest">
                  Internal_Drive
                </span>
                <h4 className="font-headline-md text-primary">
                  HARDWARE_MODDING
                </h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Uplink & Connect Section: Modern Mac Theme */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Glassmorphic Form */}
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <h2 className="font-headline-md text-on-surface tracking-tight uppercase">
              Uplink_Channel
            </h2>
          </div>
          <div className="link-mac-glass p-1">
            <div className="flex gap-2 p-4 border-b border-white/5">
              <div className="traffic-light bg-[#ff5f57]"></div>
              <div className="traffic-light bg-[#febc2e]"></div>
              <div className="traffic-light bg-[#28c840]"></div>
              <span className="ml-4 font-label-sm text-on-surface-variant/40">
                NODE_77-B — CONTACT
              </span>
            </div>
            <form className="p-8 space-y-6">
                <div className="space-y-2">
                  <label className={labelClass(identifierFocused)}>
                    IDENTIFIER
                  </label>
                  <input
                    className="w-full mac-input rounded-lg py-3 px-4 text-on-surface placeholder:text-on-surface-variant/30"
                    placeholder="Your name or alias"
                    type="text"
                    onFocus={() => setIdentifierFocused(true)}
                    onBlur={() => setIdentifierFocused(false)}
                  />
                </div>
                <div className="space-y-2">
                  <label className={labelClass(originFocused)}>
                    ORIGIN CHANNEL
                  </label>
                  <input
                    className="w-full mac-input rounded-lg py-3 px-4 text-on-surface placeholder:text-on-surface-variant/30"
                    placeholder="email@example.com"
                    type="email"
                    onFocus={() => setOriginFocused(true)}
                    onBlur={() => setOriginFocused(false)}
                  />
                </div>
                <div className="space-y-2">
                  <label className={labelClass(payloadFocused)}>
                    PAYLOAD MESSAGE
                  </label>
                  <textarea
                    className="w-full mac-input rounded-lg py-3 px-4 text-on-surface placeholder:text-on-surface-variant/30 resize-none h-32"
                    placeholder="Transmitting data packet..."
                    onFocus={() => setPayloadFocused(true)}
                    onBlur={() => setPayloadFocused(false)}
                  ></textarea>
                </div>
                <div className="pt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                    <span className="text-label-sm text-on-surface-variant">
                      System Ready
                    </span>
                  </div>
                  <button
                    className="mac-button px-8 py-3 rounded-lg text-white font-semibold text-sm tracking-wide"
                    type="button"
                  >
                    Initiate Connection
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Network Nodes: Minimal & Professional */}
          <div className="space-y-8 h-full flex flex-col">
            <div className="flex items-center gap-4">
              <h2 className="font-headline-md text-on-surface tracking-tight uppercase">
                Network_Nodes
              </h2>
            </div>
            <div className="flex-grow link-mac-glass p-8 flex flex-col justify-center">
              <div className="space-y-2">
    <a
      className="flex items-center p-4 rounded-[0.75rem] hover:bg-white/5 transition-all group"
      href="#"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-surface-container-high border border-white/5 text-primary group-hover:scale-110 transition-transform">
        <span className="material-symbols-outlined">share</span>
      </div>
      <div className="ml-4 flex-grow">
        <div className="font-label-sm text-on-surface-variant uppercase tracking-tighter text-[10px]">
          GitHub Repository
        </div>
        <div className="font-body-lg text-on-surface font-medium">
          @neural_architect
        </div>
      </div>
      <span className="material-symbols-outlined text-on-surface-variant/40 group-hover:translate-x-1 transition-transform">
        chevron_right
      </span>
    </a>

    <a
      className="flex items-center p-4 rounded-[0.75rem] hover:bg-white/5 transition-all group"
      href="#"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-surface-container-high border border-white/5 text-secondary group-hover:scale-110 transition-transform">
        <span className="material-symbols-outlined">
          alternate_email
        </span>
      </div>
      <div className="ml-4 flex-grow">
        <div className="font-label-sm text-on-surface-variant uppercase tracking-tighter text-[10px]">
          X Data Stream
        </div>
        <div className="font-body-lg text-on-surface font-medium">
          @neuro_uplink
        </div>
      </div>
      <span className="material-symbols-outlined text-on-surface-variant/40 group-hover:translate-x-1 transition-transform">
        chevron_right
      </span>
    </a>

    <a
      className="flex items-center p-4 rounded-[0.75rem] hover:bg-white/5 transition-all group"
      href="#"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-surface-container-high border border-white/5 text-primary-container group-hover:scale-110 transition-transform">
        <span className="material-symbols-outlined">work</span>
      </div>
      <div className="ml-4 flex-grow">
        <div className="font-label-sm text-on-surface-variant uppercase tracking-tighter text-[10px]">
          Professional Nodes
        </div>
        <div className="font-body-lg text-on-surface font-medium">
          ARCHITECT_OS
        </div>
      </div>
      <span className="material-symbols-outlined text-on-surface-variant/40 group-hover:translate-x-1 transition-transform">
        chevron_right
      </span>
    </a>
  </div>
            <div className="mt-12 p-6 rounded-[0.75rem] bg-white/[0.02] border border-white/5">
              <div className="flex items-center gap-2 mb-3">
                <span className="material-symbols-outlined text-xs text-primary">
                  info
                </span>
                <div className="font-label-sm text-on-surface font-semibold tracking-wide">
                  SYSTEM DIAGNOSTICS
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[10px] text-on-surface-variant uppercase font-medium">
                    Packet Loss
                  </p>
                  <p className="text-sm font-mono text-primary">0.0001%</p>
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant uppercase font-medium">
                    Uptime
                  </p>
                  <p className="text-sm font-mono text-primary">99.98%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}