import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const LogoSVG = ({ size = 64 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd" clipRule="evenodd"
      d="M60 120C26.8629 120 0 93.1371 0 60V0C22.5654 0 42.2213 12.4569 52.4662 30.8691C38.4788 34.2089 28.0787 46.7902 28.0787 61.8006V63.1443C28.0787 79.9648 41.7146 93.6006 58.5353 93.6006H59.8789L59.8785 61.8006C59.8785 79.3633 74.1159 93.6006 91.6787 93.6006L91.6787 61.8006C91.6787 44.2783 77.5071 30.0661 60 30.0008L60 0H62.5352C94.2722 0 120 25.7279 120 57.4648V60C120 93.1371 93.1371 120 60 120Z"
      fill="white"
    />
  </svg>
);

const CLOUD_URL = "https://res.cloudinary.com/daklr2whx/image/upload/v1778597725/cloude_ws7l3z.png";

export default function Index() {
  const scrollRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll({ container: scrollRef });

  const heroImageY       = useTransform(scrollY, [0, 900], [0, -55]);
  const heroImageScale   = useTransform(scrollY, [0, 900], [1.06, 1.02]);
  const heroImageOpacity = useTransform(scrollY, [0, 900], [1, 0.75]);

  const heroTitleY = useTransform(scrollY, [0, 900], [0, -35]);
  const heroTextY  = useTransform(scrollY, [0, 900], [0, -20]);

  const cloudY = useTransform(scrollY, [0, 500], [0, -45]);

  const redImageY       = useTransform(scrollY, [800, 1600], [50, -35]);
  const redImageScale   = useTransform(scrollY, [800, 1600], [1.06, 1.02]);
  const redImageOpacity = useTransform(scrollY, [700, 1100], [0, 1]);

  const redContentY       = useTransform(scrollY, [600, 1300], [45, 0]);
  const redContentOpacity = useTransform(scrollY, [600, 950], [0, 1]);

  const smoothHeroImageY = useSpring(heroImageY, { stiffness: 45, damping: 28, mass: 1.2 });
  const smoothHeroTitleY = useSpring(heroTitleY, { stiffness: 45, damping: 30, mass: 1.2 });
  const smoothHeroTextY  = useSpring(heroTextY,  { stiffness: 45, damping: 30, mass: 1.2 });
  const smoothCloudY     = useSpring(cloudY,     { stiffness: 40, damping: 30, mass: 1.4 });
  const smoothRedImageY  = useSpring(redImageY,  { stiffness: 45, damping: 30, mass: 1.2 });

  return (
    <main
      ref={scrollRef}
      className="h-screen overflow-y-auto overflow-x-hidden bg-black"
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >

      {/* ══════════════════════════════════════
          SCREEN 1 — HERO
      ══════════════════════════════════════ */}
      <section className="relative h-screen w-full flex-shrink-0" style={{ zIndex: 10 }}>

        {/* Animated Hero Video */}
        <motion.div
          style={{ y: smoothHeroImageY, scale: heroImageScale, opacity: heroImageOpacity }}
          className="absolute inset-0 z-10 h-full w-full overflow-hidden"
        >
          <video
            src="/images/stv-renaissance-hero.mp4"
            autoPlay loop muted playsInline
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Cinematic Overlay */}
        <div className="pointer-events-none absolute inset-0 z-20 bg-black/30" />
        {/* Left Text Readability Gradient */}
        <div className="pointer-events-none absolute inset-0 z-[21] bg-gradient-to-r from-black/85 via-black/30 to-transparent" />
        {/* Bottom Depth Gradient — only bottom 30% so copy is never covered */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[22] h-[30%] bg-gradient-to-t from-black/70 to-transparent" />

        {/* Cloud transition — bottom 15% only, bleeds into red section */}
        <motion.div
          style={{ y: smoothCloudY }}
          className="pointer-events-none absolute bottom-0 left-0 w-full z-[200]"
        >
          <div style={{ transform: "translateY(60%)" }}>
            <img src={CLOUD_URL} alt="" className="block h-auto w-full" />
          </div>
        </motion.div>

        {/* Top-left: Logo + Tagline */}
        <div className="absolute z-[300] flex flex-row items-center gap-[24px]" style={{ top: 64, left: 64 }}>
          <img
            src="/images/stv-logo.jpg"
            alt="Serving The Vibe"
            style={{ width: 120, height: "auto", mixBlendMode: "screen" }}
          />
          <p className="text-white font-semibold" style={{ fontSize: 16, lineHeight: 1.2, letterSpacing: "0.02em" }}>
            Serving The Vibe<br />
            Cinematic Content.<br />
            Luxury Websites.<br />
            AI Systems.<br />
            Built To Move Brands.
          </p>
        </div>

        {/* Left: Body paragraphs */}
        <motion.div style={{ y: smoothHeroTextY }} className="absolute z-[300]">
          <div style={{ position: "absolute", top: 464, left: 64, width: 320 }} className="flex flex-col gap-[24px]">
            <p className="text-white" style={{ fontSize: 14, lineHeight: 1.625, fontWeight: 400 }}>
              Serving The Vibe creates cinematic brand worlds for businesses, creators, and visionaries who refuse to look ordinary. We turn ideas into scroll-stopping content, immersive websites, bold visuals, and digital experiences that make people stop, feel, click, and remember.
            </p>
            <p className="text-white" style={{ fontSize: 14, lineHeight: 1.625, fontWeight: 400 }}>
              Delegate micromanagement to artificial intelligence and reliable
              cloud solutions to enjoy absolute peace of mind. We created a
              perfect ecosystem that automates marketing, finance, and
              communications, allowing you to scale your company without any stress.
            </p>
          </div>
        </motion.div>

        {/* Top-right: Cloud CTA Button */}
        <div
          className="absolute z-[300]"
          style={{ top: 64, right: 64 }}
        >
          <button
            className="relative flex items-center justify-center transition-opacity duration-300 hover:opacity-80"
            style={{ background: "none", border: "none", padding: 0, cursor: "pointer", width: 220 }}
          >
            <img src={CLOUD_URL} alt="" className="block w-full h-auto" style={{ filter: "brightness(1.1)" }} />
            <span
              className="absolute inset-0 flex items-center justify-center uppercase"
              style={{
                fontFamily: "'Italiana', serif",
                fontSize: 20,
                fontWeight: 900,
                letterSpacing: "0.1em",
                paddingBottom: "12%",
                background: "linear-gradient(135deg, #7B2FBE 0%, #4B0082 40%, #00CED1 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                filter: "drop-shadow(0 1px 6px rgba(123,47,190,0.4))",
              }}
            >
              Build My Brand
            </span>
          </button>
        </div>

        {/* Bottom-right: Main headline */}
        <motion.div style={{ y: smoothHeroTitleY }} className="absolute z-[300]">
          <div style={{ position: "absolute", bottom: 64, right: 64, maxWidth: 1200 }}>
            <h1 style={{ fontFamily: "'Italiana', serif", fontSize: 96, lineHeight: "88px", color: "white", margin: 0, textAlign: "right" }}>
              We Build The Vibe.<br />
              You Own The Attention.<br />
              Content, Websites, AI.<br />
              Serving The Vibe.
            </h1>
          </div>
        </motion.div>

      </section>


      {/* ══════════════════════════════════════
          SCREEN 2 — RED SECTION
      ══════════════════════════════════════ */}
      <section className="relative min-h-screen w-full flex flex-col" style={{ backgroundColor: "#FF0000", zIndex: 9 }}>

        {/* Cloud top of red section */}
        <motion.div
          style={{ y: smoothCloudY }}
          className="pointer-events-none absolute top-0 left-0 w-full z-[150] -translate-y-1/2"
        >
          <img src={CLOUD_URL} alt="" className="block h-auto w-full" />
        </motion.div>

        {/* Animated content block — enough top padding to clear cloud */}
        <div className="flex-1 flex flex-col items-center w-full pt-[420px]">
          <motion.div
            style={{ y: redContentY, opacity: redContentOpacity }}
            className="relative z-20 mx-auto flex w-full max-w-[900px] flex-col items-center px-8 text-center pb-24"
          >
            <div className="mb-12">
              <LogoSVG size={80} />
            </div>

            <p
              className="text-white uppercase tracking-wider mb-[40px] w-full max-w-[400px] mx-auto"
              style={{ fontSize: 16, lineHeight: 1.6 }}
            >
              We create cinematic digital experiences for brands that want to look premium, move smarter, and own attention.
            </p>

            <p className="text-white leading-none mb-[32px]" style={{ fontSize: 120, fontFamily: "'Marck Script', cursive" }}>
              S.T.V
            </p>

            <div className="text-white flex flex-col items-center font-light" style={{ lineHeight: 1.6 }}>
              <p className="mb-[24px] text-center" style={{ fontSize: 16, width: 400, maxWidth: "100%" }}>
                Most brands are not invisible because they lack talent. They are invisible because their visuals, website, message, and systems do not match the level of the vision. Serving The Vibe was built to close that gap.
              </p>
              <p className="text-center" style={{ fontSize: 16, width: 400, maxWidth: "100%" }}>
                Your Business Should Serve Your Life, Not Consume It. Let Our
                Algorithms Handle The Heavy Lifting, So You Can Focus On The Vision.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Cinematic Video */}
        <div className="relative w-full shrink-0 overflow-hidden">
          <div className="pointer-events-none absolute top-0 left-0 z-20 h-[140px] w-full bg-gradient-to-b from-[#FF0000] to-transparent" />
          <motion.div
            style={{ y: smoothRedImageY, scale: redImageScale, opacity: redImageOpacity }}
            className="relative z-10 h-[720px] w-full"
          >
            <video
              src="/images/stv-renaissance-red-section.mp4"
              autoPlay loop muted playsInline
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

      </section>
    </main>
  );
}
