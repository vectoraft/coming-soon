"use client"

import { motion, cubicBezier } from "framer-motion"
import { Pacifico, Montserrat, Montserrat_Alternates } from "next/font/google"
import { useRef, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

const pacifico = Pacifico({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pacifico",
})

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
})

const montserratAlternates = Montserrat_Alternates({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat-alternates",
})

function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  gradient = "from-white/[0.08]",
  parallax = { x: 0, y: 0 },
  parallaxStrength = 1,
}: {
  className?: string
  delay?: number
  width?: number
  height?: number
  rotate?: number
  gradient?: string
  parallax?: { x: number; y: number }
  parallaxStrength?: number
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -150,
        rotate: rotate - 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: rotate,
      }}
      transition={{
        duration: 2.4,
        delay,
        ease: cubicBezier(0.23, 0.86, 0.39, 0.96),
        opacity: { duration: 1.2 },
      }}
      className={cn("absolute", className)}
      style={{
        transform: `translate3d(${parallax.x * parallaxStrength}px, ${parallax.y * parallaxStrength}px, 0)`
      }}
    >
      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
        style={{
          width,
          height,
        }}
        className="relative"
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full",
            "bg-gradient-to-r to-transparent",
            gradient,
            "backdrop-blur-[2px] border-2 border-white/[0.15]",
            "shadow-[0_8px_32px_0_rgba(255,255,255,0.1)]",
            "after:absolute after:inset-0 after:rounded-full",
            "after:bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2),transparent_70%)]",
          )}
        />
      </motion.div>
    </motion.div>
  )
}

export default function HeroGeometric({
  badge = "Vectoraft",
  title1 = "Vectoraft",
  title2 = "Feel the brand. Breathe the vision",
}: {
  badge?: string
  title1?: string
  title2?: string
}) {
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        delay: 0.5 + i * 0.2,
        ease: cubicBezier(0.25, 0.4, 0.25, 1),
      },
    }),
  }

  // Parallax state
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2 // -1 to 1
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2 // -1 to 1
      setParallax({ x, y })
    }
    const refCurrent = containerRef.current
    if (refCurrent) {
      refCurrent.addEventListener("mousemove", handleMouseMove)
    }
    return () => {
      if (refCurrent) {
        refCurrent.removeEventListener("mousemove", handleMouseMove)
      }
    }
  }, [])

  // Parallax strengths for each shape (tweak as desired)
  const strengths = [40, 30, 20, 25, 15]

  // Popup state
  const [showPopup, setShowPopup] = useState(false);

  // Smart email opener function with auto-detection for Gmail, Outlook, and Yahoo
  const handleOpenMail = () => {
    const email = 'vectoraft@gmail.com';
    const subject = 'Hi there, we need...';
    const body = '';
    
    // Build URLs for different email providers
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${email}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const yahooUrl = `https://compose.mail.yahoo.com/?to=${email}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Try to detect user's preferred email by attempting to open each
    // Strategy: Try Gmail first, then Outlook, then Yahoo, finally fallback to mailto
    const tryEmailClient = (url: string, fallbackFn?: () => void) => {
      const emailWindow = window.open(url, '_blank');
      
      // Check if window opened successfully
      setTimeout(() => {
        if (!emailWindow || emailWindow.closed || typeof emailWindow.closed === 'undefined') {
          // This provider didn't work, try fallback
          if (fallbackFn) fallbackFn();
        }
      }, 500);
    };
    
    // Try Gmail first
    tryEmailClient(gmailUrl, () => {
      // Gmail failed, try Outlook
      tryEmailClient(outlookUrl, () => {
        // Outlook failed, try Yahoo
        tryEmailClient(yahooUrl, () => {
          // All web clients failed, use system default mail client
          window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        });
      });
    });
  };

  return (
    <section ref={containerRef} className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#030303]" aria-label="Hero section">
      <div className="absolute inset-0 bg-gradient-to-br from-[#C10801]/[0.06] via-transparent to-[#F16001]/[0.06] blur-3xl" aria-hidden="true" />

      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* ...existing code... */}
        <ElegantShape delay={0.3} width={600} height={140} rotate={12} gradient="from-[#E85002]/[0.18]" className="left-[-10%] md:left-[-5%] top-[15%] md:top-[20%]" parallax={{ x: parallax.x, y: parallax.y }} parallaxStrength={strengths[0]} />
        <ElegantShape delay={0.5} width={500} height={120} rotate={-15} gradient="from-[#C10801]/[0.18]" className="right-[-5%] md:right-[0%] top-[70%] md:top-[75%]" parallax={{ x: parallax.x, y: parallax.y }} parallaxStrength={strengths[1]} />
        <ElegantShape delay={0.4} width={300} height={80} rotate={-8} gradient="from-[#F16001]/[0.16]" className="left-[5%] md:left-[10%] bottom-[5%] md:bottom-[10%]" parallax={{ x: parallax.x, y: parallax.y }} parallaxStrength={strengths[2]} />
        <ElegantShape delay={0.6} width={200} height={60} rotate={20} gradient="from-[#E85002]/[0.14]" className="right-[15%] md:right-[20%] top-[10%] md:top-[15%]" parallax={{ x: parallax.x, y: parallax.y }} parallaxStrength={strengths[3]} />
        <ElegantShape delay={0.7} width={150} height={40} rotate={-25} gradient="from-[#C10801]/[0.14]" className="left-[20%] md:left-[25%] top-[5%] md:top-[10%]" parallax={{ x: parallax.x, y: parallax.y }} parallaxStrength={strengths[4]} />
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div custom={1} variants={fadeUpVariants} initial="hidden" animate="visible">
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold mb-6 md:mb-8 tracking-tight">
              <span className={cn("bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80", montserratAlternates.className)}>{title1}</span>
              <br />
              <span className={cn("bg-clip-text text-transparent bg-gradient-to-r from-[#F16001] via-white/90 to-[#E85002]", pacifico.className)}>
                {title2}
              </span>
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Contact Popup Trigger */}
      <button
        className="fixed bottom-6 right-6 z-50 bg-black hover:bg-neutral-800 text-white rounded-full shadow-lg p-4 flex items-center justify-center transition-colors border border-[#F16001]"
        onClick={() => setShowPopup(true)}
        aria-label="Contact via Email"
      >
        {/* Email Icon SVG */}
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="#F16001" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-.879 1.797l-7.5 5.625a2.25 2.25 0 01-2.642 0l-7.5-5.625A2.25 2.25 0 012.25 6.993V6.75" />
        </svg>
      </button>

      {/* Popup Modal - Centered with starry background */}
      {showPopup && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            onClick={() => setShowPopup(false)}
          />
          
          {/* Modal */}
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[101] w-[90%] max-w-[500px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative rounded-3xl border border-white/20 overflow-hidden shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, #1a2332 0%, #0f1828 100%)',
              }}
            >
              {/* Enhanced starry galaxy background with multiple layers */}
              <div className="absolute inset-0">
                {/* Main galaxy glow */}
                <div className="absolute inset-0 bg-gradient-radial from-blue-500/10 via-transparent to-transparent opacity-50" />
                
                {/* Large stars layer 1 */}
                <div 
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `
                      radial-gradient(circle, white 1px, transparent 1px),
                      radial-gradient(circle, white 1px, transparent 1px),
                      radial-gradient(circle, white 0.5px, transparent 0.5px)
                    `,
                    backgroundSize: '50px 50px, 80px 80px, 100px 100px',
                    backgroundPosition: '0 0, 40px 60px, 130px 270px',
                    animation: 'twinkle1 4s ease-in-out infinite',
                  }}
                />
                
                {/* Medium stars layer 2 */}
                <div 
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `
                      radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px),
                      radial-gradient(circle, rgba(255,255,255,0.6) 0.5px, transparent 0.5px)
                    `,
                    backgroundSize: '60px 60px, 90px 90px',
                    backgroundPosition: '25px 25px, 75px 75px',
                    animation: 'twinkle2 3s ease-in-out infinite 0.5s',
                  }}
                />
                
                {/* Small stars layer 3 */}
                <div 
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `
                      radial-gradient(circle, rgba(255,255,255,0.4) 0.5px, transparent 0.5px),
                      radial-gradient(circle, rgba(255,255,255,0.3) 0.5px, transparent 0.5px)
                    `,
                    backgroundSize: '40px 40px, 70px 70px',
                    backgroundPosition: '10px 10px, 50px 50px',
                    animation: 'twinkle3 5s ease-in-out infinite 1s',
                  }}
                />
                
                {/* Shooting star effect occasionally */}
                <div 
                  className="absolute top-1/4 right-0 w-20 h-[1px] bg-gradient-to-l from-white to-transparent"
                  style={{
                    animation: 'shooting-star 6s ease-in-out infinite',
                    opacity: 0,
                  }}
                />
              </div>
              
              <style jsx>{`
                @keyframes twinkle1 {
                  0%, 100% { opacity: 0.3; }
                  50% { opacity: 0.8; }
                }
                @keyframes twinkle2 {
                  0%, 100% { opacity: 0.4; }
                  50% { opacity: 1; }
                }
                @keyframes twinkle3 {
                  0%, 100% { opacity: 0.2; }
                  50% { opacity: 0.6; }
                }
                @keyframes shooting-star {
                  0% { opacity: 0; transform: translateX(0) translateY(0); }
                  5% { opacity: 1; }
                  10% { opacity: 0; transform: translateX(-300px) translateY(100px); }
                  100% { opacity: 0; transform: translateX(-300px) translateY(100px); }
                }
              `}</style>
              
              <div className={cn("relative z-10 px-8 py-12 flex flex-col items-center text-center", montserrat.className)}>
                {/* Cute Ghost/Cloud Icon */}
                <div className="mb-6">
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M40 10C26.7452 10 16 20.7452 16 34C16 40.5 18 46 22 50C22 55 22 60 22 65C22 67.7614 24.2386 70 27 70C29.7614 70 32 67.7614 32 65V60C32 62.7614 34.2386 65 37 65C39.7614 65 42 62.7614 42 60C42 62.7614 44.2386 65 47 65C49.7614 65 52 62.7614 52 60V65C52 67.7614 54.2386 70 57 70C59.7614 70 62 67.7614 62 65C62 60 62 55 62 50C66 46 68 40.5 68 34C68 20.7452 57.2548 10 44 10H40Z" fill="#E0F2FE"/>
                    <ellipse cx="32" cy="36" rx="4" ry="6" fill="#1E293B"/>
                    <ellipse cx="52" cy="36" rx="4" ry="6" fill="#1E293B"/>
                  </svg>
                </div>

                {/* Title */}
                <h2 className="text-3xl font-bold text-white mb-4">Contact Us</h2>
                
                {/* Description */}
                <p className="text-gray-300 mb-8">
                  You can contact us through connecting mail.{' '}
                  <button onClick={handleOpenMail} className="text-gray-400 hover:text-white transition-colors cursor-pointer">
                    Open Mail ›
                  </button>
                </p>

                {/* Buttons */}
                <div className="flex gap-4 w-full max-w-md">
                  <button
                    onClick={() => setShowPopup(false)}
                    className="flex-1 py-3 px-6 rounded-full bg-[#2a3f5f] hover:bg-[#344a6a] text-white font-medium transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={handleOpenMail}
                    className="flex-1 py-3 px-6 rounded-full bg-white hover:bg-gray-100 text-gray-900 font-medium transition-colors text-center"
                  >
                    Open Mail
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-[#030303]/80 pointer-events-none" />
    </section>
  )
}
