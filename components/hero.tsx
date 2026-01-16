"use client"

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen pt-20 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden particle-bg particle-pattern flex items-center justify-center"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-60">
          <svg
            className="w-full h-full"
            viewBox="0 0 1200 800"
            preserveAspectRatio="none"
            style={{ filter: "drop-shadow(0 0 40px rgba(255, 255, 255, 0.08))" }}
          >
            <defs>
              <pattern id="dots" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
                <circle cx="40" cy="40" r="0.8" fill="rgba(255, 255, 255, 0.25)" />
                <circle cx="40" cy="40" r="2" fill="rgba(255, 255, 255, 0.1)" />
              </pattern>
              <filter id="glow">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <rect width="1200" height="800" fill="url(#dots)" opacity="0.35" />

            <g opacity="0.3">
              <path
                d="M-100,150 Q300,50 600,150 T1300,150"
                stroke="rgba(255, 255, 255, 0.5)"
                strokeWidth="3"
                fill="none"
                filter="url(#glow)"
                style={{ animation: "wavesFlow1 9s ease-in-out infinite" }}
              />
              <path
                d="M-100,350 Q300,250 600,350 T1300,350"
                stroke="rgba(255, 255, 255, 0.35)"
                strokeWidth="2.5"
                fill="none"
                filter="url(#glow)"
                style={{ animation: "wavesFlow2 10s ease-in-out infinite 1s" }}
              />
              <path
                d="M-100,550 Q300,450 600,550 T1300,550"
                stroke="rgba(255, 255, 255, 0.25)"
                strokeWidth="2"
                fill="none"
                filter="url(#glow)"
                style={{ animation: "wavesFlow3 11s ease-in-out infinite 2s" }}
              />
              <path
                d="M-100,700 Q300,600 600,700 T1300,700"
                stroke="rgba(255, 255, 255, 0.15)"
                strokeWidth="1.5"
                fill="none"
                filter="url(#glow)"
                style={{ animation: "wavesFlow1 12s ease-in-out infinite 3s" }}
              />
            </g>
          </svg>
        </div>
      </div>

      <style>{`
        @keyframes wavesFlow1 {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-25px);
          }
        }
        @keyframes wavesFlow2 {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(18px);
          }
        }
        @keyframes wavesFlow3 {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-18px);
          }
        }
      `}</style>

      <div className="relative max-w-4xl mx-auto z-10 text-center">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-block px-4 py-1.5 bg-primary/10 rounded-full border border-primary/30 backdrop-blur-sm">
            <span className="text-primary font-semibold text-[10px] uppercase tracking-widest">⚡ BETA RELEASE</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-normal text-foreground text-balance leading-[1.1] tracking-tight">
            Unlock your
            <span className="italic font-serif block pt-2">future</span>
            <span className="block">growth</span>
          </h1>

          <p className="text-sm sm:text-base text-foreground/50 max-w-xl mx-auto text-balance leading-relaxed font-light tracking-wide">
            Through perpetual investment
            <br />
            strategies that outperform the market
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-md font-bold text-sm uppercase tracking-wider hover:bg-primary/90 transition-all duration-300 btn-glow">
              [CONTACT US]
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
