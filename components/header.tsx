"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone, Mail } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleGetQuote = () => {
    const message = "Hi! Can I get a quote for a swimming pool project?"
    const whatsappUrl = `https://wa.me/919895706799?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Services", href: "#services" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-40 p-4">
      <div
        className={`container mx-auto transition-all duration-300 rounded-2xl ${
          isScrolled
            ? "bg-slate-900/95 backdrop-blur-md shadow-xl border border-green-700/20"
            : "bg-slate-800/90 backdrop-blur-sm shadow-lg border border-green-700/10"
        }`}
        style={{
          backgroundColor: isScrolled ? "rgba(15, 23, 42, 0.95)" : "rgba(30, 41, 59, 0.90)",
        }}
      >
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <Link href="#home" className="flex-shrink-0">
            <Image
              src="/images/logo.png"
              alt="Poolscapes India"
              width={200}
              height={50}
              className="h-8 w-auto"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="font-medium transition-colors duration-300"
                style={{ color: "#ffffff" }}
                onMouseEnter={(e) => (e.target.style.color = "#84cc16")}
                onMouseLeave={(e) => (e.target.style.color = "#ffffff")}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm" style={{ color: "rgba(255, 255, 255, 0.8)" }}>
              <Phone className="h-4 w-4" />
              <span>+91 9895 706 799</span>
            </div>
            <Button
              onClick={handleGetQuote}
              className="hover:scale-105 transition-all duration-300 shadow-lg"
              style={{
                backgroundColor: "#15803d",
                color: "#ffffff",
                border: "none",
              }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#166534")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#15803d")}
            >
              Get Quote
            </Button>
          </div>

          <button
            className="md:hidden p-2"
            style={{ color: "#ffffff" }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-green-700/20 mt-2">
            <nav className="flex flex-col space-y-4 p-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="font-medium py-2 transition-colors duration-300"
                  style={{ color: "#ffffff" }}
                  onMouseEnter={(e) => (e.target.style.color = "#84cc16")}
                  onMouseLeave={(e) => (e.target.style.color = "#ffffff")}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-green-700/20">
                <div className="flex items-center space-x-2 text-sm" style={{ color: "rgba(255, 255, 255, 0.8)" }}>
                  <Phone className="h-4 w-4" />
                  <span>+91 9895 706 799</span>
                </div>
                <div className="flex items-center space-x-2 text-sm" style={{ color: "rgba(255, 255, 255, 0.8)" }}>
                  <Mail className="h-4 w-4" />
                  <span>poolscapesindia@gmail.com</span>
                </div>
                <Button
                  onClick={handleGetQuote}
                  className="mt-2"
                  style={{
                    backgroundColor: "#15803d",
                    color: "#ffffff",
                    border: "none",
                  }}
                >
                  Get Quote
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
