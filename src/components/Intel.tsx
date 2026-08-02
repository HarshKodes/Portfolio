"use client";

import { useEffect, useRef, useState } from "react";

const LOG_MESSAGES = [
  "THROTTLING CORES TO 98%",
  "REDUNDANT ARCHIVE DEPLOYED",
  "RE-ROUTING NEURAL FLOW",
  "DECRYPTING SECTOR 7G",
  "SYSTEM TEMPERATURE STABILIZED",
  "FETCHING UPDATES FROM CORE",
  "CACHE CLEARED SUCCESSFULLY",
];

type LogEntry = {
  id: string;
  node: React.ReactNode;
};

const INITIAL_LOGS: LogEntry[] = [
  { id: "seed-1", node: "[04:20:11] INITIALIZING DIAGNOSTIC_SEQUENCE..." },
  { id: "seed-2", node: "[04:20:12] HANDSHAKE ESTABLISHED WITH REMOTE_NODE_ALPHA" },
  {
    id: "seed-3",
    node: (
      <>
        [04:20:13] SCANNING MEMORY SECTORS... <span className="text-primary">OK</span>
      </>
    ),
  },
  {
    id: "seed-4",
    node: (
      <>
        [04:20:14] BUFFERING QUANTUM STATES... <span className="text-secondary">DONE</span>
      </>
    ),
  },
  {
    id: "seed-5",
    node: <span className="text-primary/80">&gt; STANDBY: AWAITING USER INPUT</span>,
  },
];

export default function Intel() {
  const [unixTs, setUnixTs] = useState<number>(1715892000);
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const logIdRef = useRef(0);

  useEffect(() => {
    const tsInterval = setInterval(() => {
      setUnixTs(Math.floor(Date.now() / 1000));
    }, 1000);

    const logInterval = setInterval(() => {
      const msg = LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)];
      const time = new Date().toLocaleTimeString("en-US", { hour12: false });
      logIdRef.current += 1;
      const entry: LogEntry = {
        id: `log-${logIdRef.current}`,
        node: `[${time}] ${msg}`,
      };
      setLogs((prev) => {
        const next = prev.length > 6 ? prev.slice(1) : prev;
        return [...next, entry];
      });
    }, 5000);

    return () => {
      clearInterval(tsInterval);
      clearInterval(logInterval);
    };
  }, []);

  return (
    <section
      id="intel"
      className="text-[#f4f4f5] selection:bg-primary/30 selection:text-white scroll-mt-24 pt-32 pb-24 px-gutter w-[90%] max-w-[1600px] mx-auto relative rounded-[32px] overflow-hidden"
    >
      {/* Header Section */}
      <header className="mb-14">
        <div className="inline-flex items-center gap-3 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-primary-fixed shadow-[0_0_8px_rgba(173,198,255,0.4)]"></span>
          <span className="font-label-sm text-primary-fixed uppercase tracking-widest text-[10px]">
            System Diagnostics // Node_01_Intel
          </span>
        </div>
        <h1 className="font-display-lg text-headline-lg lg:text-display-lg text-[#f4f4f5] tracking-tight">
          Attribute Metrics
        </h1>
        <p className="text-[#a1a1aa] max-w-2xl font-body-lg text-body-md mt-4 border-l border-white/10 pl-6 leading-relaxed">
          Current performance metrics retrieved from the core consciousness
          substrate. All sub-routines are operating within optimal latency
          parameters.
        </p>
      </header>

      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Global Load */}
        <div className="glass-panel p-8 rounded-xl relative overflow-hidden group">
          <div className="flex justify-between items-start mb-10">
            <span className="font-label-sm text-secondary uppercase text-[10px] tracking-widest">
              Memory Allocation
            </span>
            <span className="material-symbols-outlined text-secondary/60 text-xl">
              memory
            </span>
          </div>
          <div className="flex items-baseline gap-2 mb-6">
            <span className="font-display-lg text-4xl text-[#f4f4f5]">64</span>
            <span className="font-label-sm text-[#a1a1aa]">TB / 128TB</span>
          </div>
          <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
            <div className="bg-secondary h-full rounded-full" style={{ width: "50%" }}></div>
          </div>
          <div className="mt-4 flex justify-between font-label-sm text-[10px] text-[#a1a1aa] uppercase tracking-tighter">
            <span>Sector A: 24%</span>
            <span>Sector B: 76%</span>
          </div>
        </div>

        {/* Active Processes */}
        <div className="glass-panel p-8 rounded-xl md:col-span-2 relative overflow-hidden group">
          <div className="flex justify-between items-start mb-8">
            <span className="font-label-sm text-primary uppercase text-[10px] tracking-widest">
              Active Processes
            </span>
            <span className="material-symbols-outlined text-primary/60 text-xl">
              analytics
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="border-r border-white/5">
              <div className="font-display-lg text-2xl text-[#f4f4f5]">1,024</div>
              <div className="font-label-sm text-[10px] text-[#a1a1aa] uppercase mt-1 tracking-widest">
                Threads
              </div>
            </div>
            <div className="border-r border-white/5 md:pl-4">
              <div className="font-display-lg text-2xl text-[#f4f4f5]">12ms</div>
              <div className="font-label-sm text-[10px] text-[#a1a1aa] uppercase mt-1 tracking-widest">
                Latency
              </div>
            </div>
            <div className="border-r border-white/5 md:pl-4">
              <div className="font-display-lg text-2xl text-[#f4f4f5]">99.9%</div>
              <div className="font-label-sm text-[10px] text-[#a1a1aa] uppercase mt-1 tracking-widest">
                Stability
              </div>
            </div>
            <div className="md:pl-4">
              <div className="font-display-lg text-2xl text-[#f4f4f5]">4.2GHz</div>
              <div className="font-label-sm text-[10px] text-[#a1a1aa] uppercase mt-1 tracking-widest">
                Clock
              </div>
            </div>
          </div>
          {/* Mini Visualization */}
          <div className="mt-10 flex items-end gap-1.5 h-10">
            <div className="bg-primary/10 hover:bg-primary/40 w-full h-1/2 rounded-sm transition-all"></div>
            <div className="bg-primary/10 hover:bg-primary/40 w-full h-3/4 rounded-sm transition-all"></div>
            <div className="bg-primary/10 hover:bg-primary/40 w-full h-2/3 rounded-sm transition-all"></div>
            <div className="bg-primary/10 hover:bg-primary/40 w-full h-full rounded-sm transition-all"></div>
            <div className="bg-primary/10 hover:bg-primary/40 w-full h-1/4 rounded-sm transition-all"></div>
            <div className="bg-primary/10 hover:bg-primary/40 w-full h-2/3 rounded-sm transition-all"></div>
            <div className="bg-primary/10 hover:bg-primary/40 w-full h-3/4 rounded-sm transition-all"></div>
            <div className="bg-primary/10 hover:bg-primary/40 w-full h-1/2 rounded-sm transition-all"></div>
          </div>
        </div>
      </div>

      {/* Skills Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Core Protocols */}
        <div className="glass-panel p-8 rounded-xl">
          <h2 className="font-headline-md text-xl text-[#f4f4f5] mb-10 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary/80">
              terminal
            </span>
            Core Protocols
          </h2>
          <div className="space-y-10">
            {/* Skill Item */}
            <div className="space-y-3">
              <div className="flex justify-between items-center font-label-sm">
                <span className="text-[#a1a1aa] uppercase text-[10px] tracking-widest">
                  Substrate Development
                </span>
                <span className="text-primary text-[10px]">92%</span>
              </div>
              <div className="h-2 flex segmented-bar">
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-white/5"></div>
              </div>
            </div>
            {/* Skill Item */}
            <div className="space-y-3">
              <div className="flex justify-between items-center font-label-sm">
                <span className="text-[#a1a1aa] uppercase text-[10px] tracking-widest">
                  Neural Architectures
                </span>
                <span className="text-primary text-[10px]">85%</span>
              </div>
              <div className="h-2 flex segmented-bar">
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-white/5"></div>
                <div className="bg-white/5"></div>
              </div>
            </div>
            {/* Skill Item */}
            <div className="space-y-3">
              <div className="flex justify-between items-center font-label-sm">
                <span className="text-[#a1a1aa] uppercase text-[10px] tracking-widest">
                  Interface Synthesis
                </span>
                <span className="text-secondary text-[10px]">78%</span>
              </div>
              <div className="h-2 flex segmented-bar">
                <div className="bg-secondary/80"></div>
                <div className="bg-secondary/80"></div>
                <div className="bg-secondary/80"></div>
                <div className="bg-secondary/80"></div>
                <div className="bg-secondary/80"></div>
                <div className="bg-secondary/80"></div>
                <div className="bg-secondary/80"></div>
                <div className="bg-white/5"></div>
                <div className="bg-white/5"></div>
                <div className="bg-white/5"></div>
              </div>
            </div>
            {/* Skill Item */}
            <div className="space-y-3">
              <div className="flex justify-between items-center font-label-sm">
                <span className="text-[#a1a1aa] uppercase text-[10px] tracking-widest">
                  Quantum Cryptography
                </span>
                <span className="text-primary text-[10px]">64%</span>
              </div>
              <div className="h-2 flex segmented-bar">
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-primary/80"></div>
                <div className="bg-white/5"></div>
                <div className="bg-white/5"></div>
                <div className="bg-white/5"></div>
                <div className="bg-white/5"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Cognitive Mapping */}
        <div className="glass-panel p-8 rounded-xl flex flex-col items-center relative overflow-hidden">
          <h2 className="font-headline-md text-xl text-[#f4f4f5] mb-8 self-start flex items-center gap-3">
            <span className="material-symbols-outlined text-primary/80">
              radar
            </span>
            Cognitive Mapping
          </h2>
          {/* Simulated Radar Chart */}
          <div className="relative w-56 h-56 flex items-center justify-center">
            {/* Concentric Rings */}
            <div className="absolute inset-0 rounded-full border border-white/5"></div>
            <div className="absolute inset-8 rounded-full border border-white/5"></div>
            <div className="absolute inset-16 rounded-full border border-white/5"></div>
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Hexagonal grid */}
              <polygon
                fill="none"
                points="50,10 84.6,30 84.6,70 50,90 15.4,70 15.4,30"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="0.5"
              ></polygon>
              {/* Data Area */}
              <polygon
                fill="rgba(173,198,255,0.15)"
                points="50,25 75,35 80,65 50,80 25,65 20,40"
                stroke="rgba(173,198,255,0.5)"
                strokeWidth="1"
              ></polygon>
            </svg>
            {/* Labels */}
            <div className="absolute -top-6 font-label-sm text-[9px] text-[#a1a1aa] uppercase tracking-widest">
              Logic
            </div>
            <div className="absolute -bottom-6 font-label-sm text-[9px] text-[#a1a1aa] uppercase tracking-widest">
              Intuition
            </div>
            <div className="absolute top-1/4 -right-12 font-label-sm text-[9px] text-secondary/80 uppercase tracking-widest">
              Speed
            </div>
            <div className="absolute bottom-1/4 -right-12 font-label-sm text-[9px] text-[#a1a1aa] uppercase tracking-widest">
              Focus
            </div>
            <div className="absolute top-1/4 -left-12 font-label-sm text-[9px] text-[#a1a1aa] uppercase tracking-widest">
              Recall
            </div>
            <div className="absolute bottom-1/4 -left-12 font-label-sm text-[9px] text-secondary/80 uppercase tracking-widest">
              Creativity
            </div>
          </div>
          <div className="mt-14 w-full grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-[0.75rem] border border-white/5">
              <div className="font-label-sm text-[9px] text-[#a1a1aa] uppercase tracking-widest mb-1">
                Neural Sync
              </div>
              <div className="font-label-sm text-primary">OPTIMAL</div>
            </div>
            <div className="p-4 bg-white/5 rounded-[0.75rem] border border-white/5">
              <div className="font-label-sm text-[9px] text-[#a1a1aa] uppercase tracking-widest mb-1">
                Ego Buffer
              </div>
              <div className="font-label-sm text-secondary">98.2%</div>
            </div>
          </div>
        </div>
      </div>

      {/* System Log */}
      <div className="mt-12 glass-panel p-6 rounded-xl font-label-sm text-[11px] border border-white/5">
        <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-4">
          <span className="text-[#f4f4f5] uppercase tracking-[0.2em]">
            LIVE_SYSTEM_LOG
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-error/60"></span>
          <span className="text-[#a1a1aa] ml-auto font-mono">
            UNIX: <span>{unixTs}</span>
          </span>
        </div>
        <div className="space-y-2 opacity-60 font-mono leading-relaxed">
          {logs.map((entry) => (
            <div key={entry.id}>{entry.node}</div>
          ))}
        </div>
      </div>
    </section>
  );
}