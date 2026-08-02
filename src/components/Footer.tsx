export default function Footer() {
  return (
    <footer className="relative z-10 w-full py-8 mt-auto border-t border-white/10 glass-header">
      <div className="flex flex-col md:flex-row justify-between items-center px-gutter max-w-container-max mx-auto gap-6">
        <div className="font-label-sm text-label-sm text-on-surface-variant tracking-[0.2em] uppercase">
          © 2024 NEURAL_ARCHITECT // SYSTEM_STABLE
        </div>
        <div className="flex gap-10">
          <span className="font-label-sm text-label-sm text-primary font-bold">
            STATUS: OPTIMAL
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            LATENCY: 12ms
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">
            ENCRYPTION: AES-256
          </span>
        </div>
      </div>
    </footer>
  );
}
