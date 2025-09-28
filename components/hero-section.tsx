"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Award, Shield, Star } from "lucide-react"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  return (
    <section id="home" className="min-h-screen relative overflow-hidden bg-background">
      {/* Background image with zoom animation */}
      <div
        className="absolute inset-0 z-0 animate-zoom bg-fixed"
        style={{
          backgroundImage: "url('/images/p1.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          filter: "brightness(1.1) contrast(1.05) saturate(1.1)",
        }}
      />

      <style jsx>{`
        @keyframes zoom {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }
        .animate-zoom {
          animation: zoom 25s ease-in-out infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 20s linear infinite;
        }
        .marquee-container:hover .marquee {
          animation-play-state: paused; /* pause on hover */
        }
      `}</style>

      {/* Overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-black/30 via-black/10 to-black/30" />

      {/* Centered content */}
      <div className="container mx-auto px-3 sm:px-4 md:px-6 relative z-20 min-h-screen flex flex-col items-center justify-start pt-24 sm:pt-32 md:pt-40">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            bg-white/90 backdrop-blur-md rounded-xl shadow-2xl 
            pt-8 sm:pt-10 md:pt-12 lg:pt-14
            mt-16 sm:mt-8 md:mt-10 lg:mt-12
            p-4 sm:p-6 md:p-10 lg:p-14
            text-center 
            max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl
          "
        >
          {/* Top badges */}
          <motion.div
            className="flex justify-center items-center gap-4 sm:gap-6 mb-6 sm:mb-8 flex-wrap"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 text-muted-foreground text-sm sm:text-base">
              <Award className="w-4 h-4 text-primary" />
              <span>15+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-sm sm:text-base">
              <Shield className="w-4 h-4 text-primary" />
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-sm sm:text-base">
              <Star className="w-4 h-4 text-primary" />
              <span>500+ Projects</span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1
            className="font-sans text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold leading-tight text-gray-900 mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Transform Your
            <span className="block text-luxury-gradient">Outdoor Oasis</span>
          </motion.h1>

          {/* Subtitle - hidden on mobile */}
          <motion.p
            className="hidden sm:block text-base sm:text-lg md:text-2xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            Expert craftsmanship in luxury pool design and construction. Creating bespoke aquatic masterpieces that
            elevate your lifestyle and property value.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                style={{ backgroundColor: "#15803d", color: "#ffffff" }}
                onClick={scrollToContact}
              >
                Get Your Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg rounded-full transition-all duration-300"
                style={{ backgroundColor: "transparent", color: "#15803d", borderColor: "#15803d", borderWidth: "2px" }}
                onClick={() => {
                  const portfolioSection = document.getElementById("portfolio")
                  if (portfolioSection) {
                    portfolioSection.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                }}
              >
                View Our Portfolio
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats - hidden on mobile */}
          <motion.div
            className="hidden sm:grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">500+</div>
              <div className="text-xs sm:text-sm text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">15+</div>
              <div className="text-xs sm:text-sm text-gray-600">Years Experience</div>
            </div>
            <div className="text-center col-span-2 sm:col-span-1">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">100%</div>
              <div className="text-xs sm:text-sm text-gray-600">Client Satisfaction</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Marquee at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-30 bg-white/80 backdrop-blur-md border-t border-primary/20 overflow-hidden">
        <div className="relative flex w-max animate-marquee py-3">
          {[
            "Luxury Pool Designs",
            "Custom Outdoor Living",
            "100% Client Satisfaction",
            "Elevate Your Lifestyle",
            "Award-Winning Craftsmanship",
          ].map((text, idx) => (
            <span
              key={idx}
              className="mx-3 px-5 py-1 bg-white rounded-full shadow-md text-primary font-medium whitespace-nowrap"
            >
              {text}
            </span>
          ))}

          {/* Duplicate for seamless loop */}
          {[
            "Luxury Pool Designs",
            "Custom Outdoor Living",
            "100% Client Satisfaction",
            "Elevate Your Lifestyle",
            "Award-Winning Craftsmanship",
          ].map((text, idx) => (
            <span
              key={`dup-${idx}`}
              className="mx-3 px-5 py-1 bg-white rounded-full shadow-md text-primary font-medium whitespace-nowrap"
            >
              {text}
            </span>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 25s linear infinite;
        }
      `}</style>



      {/* Decorative circles */}
      <div className="absolute inset-0 opacity-10 pointer-events-none z-10">
        <div className="absolute top-20 left-10 sm:left-20 w-20 sm:w-32 h-20 sm:h-32 border border-primary/30 rounded-full"></div>
        <div className="absolute bottom-16 right-10 sm:right-20 w-16 sm:w-24 h-16 sm:h-24 border border-primary/30 rounded-full"></div>
        <div className="absolute top-1/2 left-6 sm:left-10 w-12 sm:w-16 h-12 sm:h-16 border border-primary/20 rounded-full"></div>
      </div>
    </section>

  )
}
